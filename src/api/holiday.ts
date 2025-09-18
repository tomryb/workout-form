import axios from "axios";
import type { Holiday } from "../types";

export async function fetchHolidays(): Promise<Holiday[]> {
  const apiKey = import.meta.env.VITE_API_NINJAS_KEY;
  
  if (!apiKey) {
    throw new Error("API key not found. Please set VITE_API_NINJAS_KEY in your environment variables.");
  }

  try {
    const res = await axios.get<Holiday[]>(
      "https://api.api-ninjas.com/v1/holidays",
      {
        params: { country: "PL" },
        headers: { "X-Api-Key": apiKey },
        timeout: 10000, // 10 second timeout
      }
    );

    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error("Invalid API key. Please check your VITE_API_NINJAS_KEY environment variable.");
      } else if (error.response?.status === 429) {
        throw new Error("API rate limit exceeded. Please try again later.");
      } else if (error.code === 'ECONNABORTED') {
        throw new Error("Request timeout. Please check your internet connection and try again.");
      }
    }
    throw new Error("Failed to fetch holidays. Please try again later.");
  }
}
