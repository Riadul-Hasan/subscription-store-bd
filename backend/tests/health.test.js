import test from "node:test";
import assert from "node:assert/strict";
import app from "../src/app.js";

test("API root and health routes respond", async () => {
  const port = 5500;
  const server = app.listen(port);

  await new Promise((resolve) => server.once("listening", resolve));

  const rootResponse = await fetch(`http://127.0.0.1:${port}/`);
  assert.equal(rootResponse.status, 200);
  const rootBody = await rootResponse.json();
  assert.equal(rootBody.name, "Subscription Store BD API");
  assert.equal(rootBody.health, "/api/v1/health");

  const response = await fetch(`http://127.0.0.1:${port}/api/v1/health`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.apiStatus, "ok");
  assert.equal(body.databaseStatus, "disconnected");

  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});
