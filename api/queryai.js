const app = require("../backend/server");

const routes = new Set(["ask", "schema", "predict", "inverse", "insights"]);

module.exports = (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const route = url.searchParams.get("queryaiRoute") || url.pathname.split("/").pop();
  if (!routes.has(route)) {
    return res.status(404).json({ error: "Unknown API route." });
  }
  req.url = "/api/" + route;
  return app(req, res);
};
