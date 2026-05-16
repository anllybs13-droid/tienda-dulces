import { Categoria } from "./Categoria.js";
import { Proveedor } from "./Proveedor.js";
import { Dulce } from "./Dulce.js";

Proveedor.hasMany(Dulce, {
  foreignKey: "proveedor_id"
});

Dulce.belongsTo(Proveedor, {
  foreignKey: "proveedor_id"
});

Categoria.hasMany(Dulce, {
  foreignKey: "categoria_id"
});

Dulce.belongsTo(Categoria, {
  foreignKey: "categoria_id"
});

export {
  Categoria,
  Proveedor,
  Dulce
};