import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Dulce = sequelize.define("Dulce", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },

  precio: {
    type: DataTypes.FLOAT,
    allowNull: false
  },

  stock: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});