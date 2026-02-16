import type { Phone } from "../types/phone-type";

export interface PhonesResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  data: Phone[];
}
