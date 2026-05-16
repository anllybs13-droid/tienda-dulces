import { Dulce } from "../models/Dulce.js";

export const getAll = async (req, res) => {
  try {
    const dulces = await Dulce.findAll();
    res.status(200).json(dulces);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getById = async (req, res) => {
  try {
    const dulce = await Dulce.findByPk(req.params.id);

    if (!dulce) {
      return res.status(404).json({
        mensaje: "Dulce no encontrado"
      });
    }

    res.status(200).json(dulce);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const create = async (req, res) => {
  try {
    const dulce = await Dulce.create(req.body);

    res.status(201).json(dulce);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const update = async (req, res) => {
  try {
    const dulce = await Dulce.findByPk(req.params.id);

    if (!dulce) {
      return res.status(404).json({
        mensaje: "Dulce no encontrado"
      });
    }

    await dulce.update(req.body);

    res.status(200).json(dulce);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const remove = async (req, res) => {
  try {
    const dulce = await Dulce.findByPk(req.params.id);

    if (!dulce) {
      return res.status(404).json({
        mensaje: "Dulce no encontrado"
      });
    }

    await dulce.destroy();

    res.status(200).json({
      mensaje: "Dulce eliminado"
    });
  } catch (error) {
    res.status(400).json(error);
  }
};