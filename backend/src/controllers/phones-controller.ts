import { Request, Response } from "express";
import axios from "axios";

export const initialPage = 1;
export const limitItemsPerPage = 20;

export const getPhones = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || initialPage;
    const limit = Number(req.query.limit) || limitItemsPerPage;

    const urlResponse = await axios.get(
      `https://dadosabertosapi.ufca.edu.br/service/recurso/telefones.json`,
    );

    const phones = urlResponse.data;

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedData = phones.slice(start, end);

    return res.json({
      page,
      limit,
      total: phones.lenght,
      totalPages: Math.ceil(phones.length / limit),
      data: paginatedData,
    });
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar dados na API da UFCA" });
  }
};
