import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, "../../frontend/dist");

export const serveFrontend = (app) => {
  const indexFile = path.join(distPath, "index.html");

  if (!fs.existsSync(indexFile)) {
    console.log("Frontend build not found - serving API only.");
    return false;
  }

  // Unknown API paths must return JSON, not the React page.
  app.use("/api", (req, res) => {
    res.status(404).json({ success: false, message: "API route not found." });
  });

  app.use(express.static(distPath));

  // Client-side routes (/notices, /academics/...) -> index.html
  app.get("*", (req, res) => {
    res.sendFile(indexFile);
  });

  console.log("Serving built frontend from", distPath);
  return true;
};