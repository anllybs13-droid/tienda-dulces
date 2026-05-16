import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Proveedor = sequelize.define("Proveedor", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },

  telefono: {
    type: DataTypes.STRING
  }
});