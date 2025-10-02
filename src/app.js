import express from "express";
import dotenv from "dotenv";
import routes from "./routes.js";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());

// Allow all CORS
app.use(cors({
  origin: "*", // or ["https://your-frontend.com"]
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "x-api-key"]
}));

// API Key middleware
app.use("/api", (req, res, next) => {
  const key = req.headers["x-api-key"];
  if (!key || key !== process.env.API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
});

// Mount routes
app.use("/api", routes);

// Unprotected main page
app.get("/", (req, res) => res.send("✅ Traefik routing works!"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Server running on port ${PORT}`));
