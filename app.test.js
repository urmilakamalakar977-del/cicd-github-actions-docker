const assert = require("node:assert/strict");
const { after, before, describe, it } = require("node:test");
const { createApp } = require("./app");

describe("cicd-demo-app", () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createApp();
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("returns 200 on / and /health", async () => {
    const root = await fetch(`${baseUrl}/`);
    assert.equal(root.status, 200);
    const rootJson = await root.json();
    assert.equal(rootJson.version, "1.0.0");

    const health = await fetch(`${baseUrl}/health`);
    assert.equal(health.status, 200);
    const healthJson = await health.json();
    assert.equal(healthJson.status, "healthy");
  });
});
