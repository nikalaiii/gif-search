import {
  createContext,
  useContext,
  useState,
  useMemo,
  ReactNode,
  useEffect,
} from "react";
import { debounce } from "lodash";
import fetchGifs from "../api/fetchGifs.ts";

export interface Gif {
  id: string;
  title: string;
  rating: string;
  createdAt: string;
  trendingAt: string | null;
  giphyUrl: string;

  images: {
    preview: string;
    original: string;
    width: number;
    height: number;
  };

  author?: {
    username: string;
    displayName: string;
    avatarUrl: string;
    profileUrl: string;
    isVerified: boolean;
  };
}

interface GifContextType {
  inputValue: string;
  gifs: Gif[];
  loading: boolean;
  setInputValue: (value: string) => void;
  searchGifs: (query: string) => void;
  drawerInfo: Gif | null;
  setDrawerInfo: (open: Gif | null) => void;
  listLimit: number;
  setListLimit: (limit: number) => void;
}

const GifContext = createContext<GifContextType | null>(null);

export const GifProvider = ({ children }: { children: ReactNode }) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [drawerInfo, setDrawerInfo] = useState<Gif | null>(null);
  const [listLimit, setListLimit] = useState<number>(10);

  const debouncedSearch = useMemo(
    () =>
      debounce(async (query: string) => {
        if (!query) {
          setGifs([]);
          return;
        }

        setLoading(true);
        await fetchGifs(query, setGifs, listLimit);
        setLoading(false);
      }, 2000),
    [listLimit]
  );

  useEffect(() => {
    if (inputValue) {
      debouncedSearch(inputValue);
    }
  }, [inputValue, listLimit]);

  const value = useMemo(
    () => ({
      inputValue,
      gifs,
      loading,
      setInputValue,
      searchGifs: debouncedSearch,
      drawerInfo,
      setDrawerInfo,
      listLimit,
      setListLimit,
    }),
    [inputValue, gifs, loading, debouncedSearch, drawerInfo, listLimit]
  );

  return <GifContext.Provider value={value}>{children}</GifContext.Provider>;
};

export const useGifContext = () => {
  const context = useContext(GifContext);
  if (!context) {
    throw new Error("useGifContext must be used within GifProvider");
  }
  return context;
};
