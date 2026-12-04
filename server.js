/* eslint-disable @typescript-eslint/no-require-imports */
const { existsSync, readFileSync } = require("node:fs");
const { createServer } = require("http");
const { join } = require("node:path");

const activeServer = join(__dirname, ".cpanel-deploy/current/server.js");
if (existsSync(activeServer)) {
  require(activeServer);
} else {
  const next = require("next");
  process.chdir(__dirname);
  const deploymentFile = join(__dirname, ".deployment-id");
  const deploymentId = existsSync(deploymentFile)
    ? readFileSync(deploymentFile, "utf8").trim()
    : undefined;
  const app = next({ dev: false });
  const handle = app.getRequestHandler();

  app
    .prepare()
    .then(() => {
      createServer((req, res) => {
        if (deploymentId) res.setHeader("X-Felix-Deployment", deploymentId);
        return handle(req, res);
      }).listen(process.env.PORT || 3000);
    })
    .catch((error) => {
      console.error("Failed to start the application:", error);
      process.exit(1);
    });
}
