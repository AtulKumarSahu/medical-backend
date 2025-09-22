import express from "express";
import { connectDb } from "./src/config/database.js";
import authRouter from "./src/routes/appRoute.js";
const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use("/uploads", express.static("uploads"));

app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.send("welocome to medical phaema system");
});
// app.post("/register", registerUser);

connectDb();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
