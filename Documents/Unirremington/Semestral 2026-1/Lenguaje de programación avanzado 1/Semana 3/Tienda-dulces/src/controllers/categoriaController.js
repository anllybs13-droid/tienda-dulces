import { Categoria } from "../models/Categoria.js";

export const getAll = async (req, res) => {
  try {
    const categorias = await Categoria.findAll();
    res.json(categorias);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const getById = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        mensaje: "Categoria no encontrada"
      });
    }

    res.json(categoria);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const create = async (req, res) => {
  try {
    const categoria = await Categoria.create(req.body);
    res.status(201).json(categoria);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const update = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        mensaje: "Categoria no encontrada"
      });
    }

    await categoria.update(req.body);

    res.json(categoria);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const remove = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        mensaje: "Categoria no encontrada"
      });
    }

    await categoria.destroy();

    res.json({
      mensaje: "Categoria eliminada"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};