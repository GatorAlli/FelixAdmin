#!/bin/bash
set -euo pipefail
umask 077

app_root="$HOME/felix-order-app"
deploy_root="$app_root/.cpanel-deploy"
release_root="$HOME/.felix-admin-release"
restart="$app_root/tmp/restart.txt"
node_bin=/opt/alt/alt-nodejs24/root/usr/bin
export PATH="$node_bin:$PATH"

test -x "$node_bin/node"
test -f "$app_root/server.js"
test -r "$app_root/.env.production"
if [[ ! -s "$release_root/recipient.key" || ! -s "$release_root/recipient.pem" ]]; then
  echo "The Namecheap release decryption files are missing." >&2
  exit 1
fi
mkdir -p "$deploy_root" "$app_root/tmp"
exec 9>"$deploy_root/lock"
flock -n 9 || { echo "A Felix deployment is already running." >&2; exit 1; }

commit=$(git rev-parse HEAD)
previous=$(readlink "$deploy_root/current" || true)
release=$(mktemp -d "$release_root/release.XXXXXXXX")
deployment_id=${release##*/}
switched=false

restart_app() {
  touch "$restart" || return

  # Namecheap's LiteSpeed worker can stay alive after the Passenger marker changes.
  local app_dir workers pid
  app_dir=$(realpath "$app_root") || return
  workers=$(ps -u "$(id -u)" -o pid=,args= | awk -v app="lsnode:$app_dir" \
    '$2 == app || $2 == app "/" { print $1 }') || return
  for pid in $workers; do
    if ! kill -TERM "$pid" 2>/dev/null && kill -0 "$pid" 2>/dev/null; then
      echo "Could not restart Felix Admin worker $pid." >&2
      return 1
    fi
  done
}

cleanup() {
  local status=$?
  if (( status != 0 )); then
    if $switched; then
      echo "Deployment failed. Restoring the previous app." >&2
      if [[ -n "$previous" ]]; then
        ln -sfn "$previous" "$release/rollback"
        mv -Tf "$release/rollback" "$deploy_root/current" || return
      else
        rm -f "$deploy_root/current"
      fi
      restart_app || return
    fi
    rm -rf -- "$release"
  fi
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

echo "Fetching the encrypted GitHub Actions build for $commit"
asset_name=felix-admin.tar.gz.cms
asset="https://github.com/GatorAlli/FelixAdmin/releases/download/cpanel-$commit/$asset_name"
encrypted_archive="$release/$asset_name"
for (( attempt = 0; attempt < 24; attempt++ )); do
  status=$(curl --silent --show-error --location --connect-timeout 8 --max-time 60 \
    --output "$encrypted_archive" --write-out '%{http_code}' "$asset")
  case "$status" in
    200) break ;;
    404) sleep 5 ;;
    *) echo "GitHub release download failed (HTTP $status)." >&2; exit 1 ;;
  esac
done
if [[ "$status" != 200 ]]; then
  echo "The build for $commit is unavailable. Check Build for cPanel in GitHub Actions." >&2
  exit 1
fi

digest=$(curl --fail --silent --show-error --max-time 20 \
  "https://api.github.com/repos/GatorAlli/FelixAdmin/releases/tags/cpanel-$commit" \
  | node -e '
    const { assets } = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
    const asset = assets.find(({ name }) => name === process.argv[1]);
    if (!/^sha256:[0-9a-f]{64}$/.test(asset?.digest)) {
      throw new Error("GitHub did not provide a SHA-256 digest for the build.");
    }
    process.stdout.write(asset.digest.slice(7));
  ' "$asset_name")
printf '%s  %s\n' "$digest" "$encrypted_archive" | sha256sum --check --status

git archive "$commit" public server.js next.config.ts package.json package-lock.json \
  | tar -xf - -C "$release"
openssl cms -decrypt -binary -inform DER -in "$encrypted_archive" \
  -inkey "$release_root/recipient.key" -recip "$release_root/recipient.pem" \
  -out "$release/felix-admin.tar.gz"
tar -xzf "$release/felix-admin.tar.gz" -C "$release" .next .deployment-commit
test "$(cat "$release/.deployment-commit")" = "$commit"
test -s "$release/.next/BUILD_ID"
rm -f "$encrypted_archive" "$release/felix-admin.tar.gz"

ln -s "$app_root/.env.production" "$release/.env.production"
ln -s "$app_root/.local" "$release/.local"
printf '%s\n' "$deployment_id" > "$release/.deployment-id"

(
  cd "$release"
  npm ci --omit=dev --prefer-offline --no-audit --no-fund
)

# Switch releases by renaming symlinks on the same filesystem.
ln -s "$release" "$release/current"
switched=true
mv -Tf "$release/current" "$deploy_root/current"
restart_app

for (( attempt = 0; attempt < 12; attempt++ )); do
  if curl --fail --silent --max-time 10 --output /dev/null \
    --dump-header "$release/health-headers" "https://orders.felixbd.com/?deploy=$deployment_id" &&
    tr -d '\r' < "$release/health-headers" | grep -Fxiq "x-felix-deployment: $deployment_id"; then
    echo "Deployed and verified $commit"
    # Retain the active and previous releases.
    for old_release in "$release_root"/release.*; do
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
