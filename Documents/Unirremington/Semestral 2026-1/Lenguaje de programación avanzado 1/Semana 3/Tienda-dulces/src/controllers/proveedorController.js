import { Proveedor } from "../models/Proveedor.js";


// OBTENER TODOS

export const getAll = async (req, res) => {
  try {

    const proveedores = await Proveedor.findAll();

    res.status(200).json(proveedores);

  } catch (error) {

    res.status(500).json(error);

  }
};


// OBTENER POR ID

export const getById = async (req, res) => {
  try {

    const proveedor = await Proveedor.findByPk(req.params.id);

    if (!proveedor) {
      return res.status(404).json({
        mensaje: "Proveedor no encontrado"
      });
    }

    res.status(200).json(proveedor);

  } catch (error) {

    res.status(500).json(error);

  }
};


// CREAR

export const create = async (req, res) => {
  try {

    const proveedor = await Proveedor.create(req.body);

    res.status(201).json(proveedor);

  } catch (error) {

    res.status(500).json(error);

  }
};


// ACTUALIZAR

export const update = async (req, res) => {
  try {

    const proveedor = await Proveedor.findByPk(req.params.id);

    if (!proveedor) {
      return res.status(404).json({
        mensaje: "Proveedor no encontrado"
      });
    }

    await proveedor.update(req.body);

    res.status(200).json(proveedor);

  } catch (error) {

    res.status(500).json(error);

  }
};


// ELIMINAR

export const remove = async (req, res) => {
  try {

    const proveedor = await Proveedor.findByPk(req.params.id);

    if (!proveedor) {
      return res.status(404).json({
        mensaje: "Proveedor no encontrado"
      });
    }

    await proveedor.destroy();

    res.status(200).json({
      mensaje: "Proveedor eliminado"
    });

  } catch (error) {

    res.status(500).json(error);

  }
};