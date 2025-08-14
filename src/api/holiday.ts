import axios from "axios";
import type { Holiday } from "../types";

const API_KEY = "OH+HEf/9IH2zuHR/cMO/8g==ldhBovC6Rpa1TIss";

export async function fetchHolidays(): Promise<Holiday[]> {
  const res = await axios.get<Holiday[]>(
    "https://api.api-ninjas.com/v1/holidays",
    {
      params: { country: "PL" },
      headers: { "X-Api-Key": API_KEY },
    }
  );

  return res.data;
}
