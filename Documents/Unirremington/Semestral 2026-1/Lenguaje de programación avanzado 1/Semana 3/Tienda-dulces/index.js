import express from "express";
import dotenv from "dotenv";
import { sequelize } from "./src/config/database.js";
import "./src/models/index.js";

import categoriasRoutes from "./src/routes/categorias.js";
import proveedoresRoutes from "./src/routes/proveedores.js";
import dulcesRoutes from "./src/routes/dulces.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/categorias", categoriasRoutes);
app.use("/proveedores", proveedoresRoutes);
app.use("/dulces", dulcesRoutes);

sequelize.sync()
  .then(() => {
    console.log("Base de datos sincronizada");
  })
  .catch((error) => {
    console.log(error);
  });

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});