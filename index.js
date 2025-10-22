import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Contoh endpoint API
app.get("/", (req, res) => {
  res.json({ message: "Backend berhasil jalan 🚀" });
});

// Contoh endpoint data
app.get("/api/data", (req, res) => {
  res.json([
    { id: 1, nama: "Lumpia Ayam Suwir", harga: 15000 },
    { id: 2, nama: "Lumpia Pedas", harga: 16000 },
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
