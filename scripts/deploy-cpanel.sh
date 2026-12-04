#!/bin/bash
set -euo pipefail
umask 077

app_root="$HOME/felix-order-app"
deploy_root="$app_root/.cpanel-deploy"
startup="$app_root/server.js"
restart="$app_root/tmp/restart.txt"
node_bin=/opt/alt/alt-nodejs24/root/usr/bin
export PATH="$node_bin:$PATH"

test -x "$node_bin/node"
test -f "$startup"
test -r "$app_root/.env.production"
mkdir -p "$deploy_root" "$app_root/tmp"
exec 9>"$deploy_root/lock"
flock -n 9 || { echo "A Felix deployment is already running." >&2; exit 1; }

commit=$(git rev-parse HEAD)
previous=$(readlink "$deploy_root/current" || true)
release=$(mktemp -d "$deploy_root/release.XXXXXXXX")
deployment_id=${release##*/}
switched=false

cleanup() {
  local status=$?
  if (( status != 0 )); then
    if $switched; then
      echo "Deployment failed. Restoring the previous app." >&2
      if [[ -n "$previous" ]]; then
        ln -sfn "$previous" "$release/rollback"
        mv -Tf "$release/rollback" "$deploy_root/current" || return
      else
        cp -p "$deploy_root/legacy-server.js" "$release/rollback"
        mv -Tf "$release/rollback" "$startup" || return
        rm -f "$deploy_root/current"
      fi
      touch "$restart" || return
    fi
    rm -rf -- "$release"
  fi
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

echo "Building $commit for orders.felixbd.com"
git archive "$commit" app components lib public server.js next.config.ts \
  package.json package-lock.json postcss.config.mjs tsconfig.json | tar -xf - -C "$release"
ln -s "$app_root/.env.production" "$release/.env.production"
ln -s "$app_root/.local" "$release/.local"
printf '%s\n' "$deployment_id" > "$release/.deployment-id"

(
  cd "$release"
  npm ci --include=dev --no-audit --no-fund
  NEXT_TELEMETRY_DISABLED=1 npm run build
  test -s .next/BUILD_ID
)

# Switch releases by renaming symlinks on the same filesystem.
ln -s "$release" "$release/current"
if [[ -z "$previous" ]]; then
  cp -p "$startup" "$deploy_root/legacy-server.js"
  ln -s "$deploy_root/current/server.js" "$release/startup"
fi
switched=true
mv -Tf "$release/current" "$deploy_root/current"
if [[ -z "$previous" ]]; then
  mv -Tf "$release/startup" "$startup"
fi
touch "$restart"

for (( attempt = 0; attempt < 12; attempt++ )); do
  if curl --fail --silent --max-time 10 --output /dev/null \
    --dump-header "$release/health-headers" "https://orders.felixbd.com/?deploy=$deployment_id" &&
    tr -d '\r' < "$release/health-headers" | grep -Fxiq "x-felix-deployment: $deployment_id"; then
    echo "Deployed and verified $commit"
    # Retain the active and previous releases.
    for old_release in "$deploy_root"/release.*; do
      if [[ -d "$old_release" && "$old_release" != "$release" && "$old_release" != "$previous" ]]; then
        rm -rf -- "$old_release" || echo "Could not remove $old_release" >&2
      fi
    done
    exit 0
  fi
  sleep 3
done

echo "The new release did not pass the live HTTP check." >&2
exit 1
