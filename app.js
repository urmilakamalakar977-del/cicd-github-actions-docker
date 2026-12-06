const http = require("node:http");

function createApp() {
  return http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/health") {
      res.writeHead(200);
      res.end(JSON.stringify({ status: "healthy", service: "cicd-demo-app" }));
      return;
    }
    res.writeHead(200);
    res.end(
      JSON.stringify({
        message: "CI/CD Pipeline using GitHub Actions & Docker Hub",
        version: "1.0.0",
        timestamp: new Date().toISOString(),
      })
    );
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createApp().listen(port, () => console.log(`cicd-demo-app listening on :${port}`));
}

module.exports = { createApp };
