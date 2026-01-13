import axios from "axios";
import { mapGifFromApi } from "./mapGifFromApi.ts";

const API_KEY = process.env.GIF_API_KEY || "WrpbGncCYDbGkJ9OaXVeKt9ljeQm4kWj";

const BASE_URL = `https://api.giphy.com/v1/gifs/search`;

const fetchGifs = async (
  query: string,
  setGifs: (gifs: any[]) => void,
  limit: number
) => {
  if (!query) return;

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        api_key: API_KEY,
        q: query,
        limit: limit,
        rating: "G",
      },
    });

    const mappedGifs = response.data.data.map(mapGifFromApi);

    setGifs(mappedGifs);
  } catch (error) {
    console.error("Error fetching gifs:", error);
  }
};

export default fetchGifs;
