import axios from "axios";
// import type { Phone } from "../types/phone-type";
import type { PhonesResponse } from "../types/phoneResponse-type";

const api = axios.create({
  url: "http://localhost:3333/api",
});

export async function getPhones(page = 1): Promise<PhonesResponse> {
  const response = await api.get(
    `http://localhost:3333/api/telefones?page=${page}`,
  );

  return response.data;
}
