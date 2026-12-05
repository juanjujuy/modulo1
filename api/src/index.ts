import "dotenv/config";
import express from "express";

const app = express();
const puerto = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    mensaje: "API de Feria Andina funcionando"
  });
});

app.listen(puerto, () => {
  console.log(`Servidor ejecutándose en puerto ${puerto}`);
});