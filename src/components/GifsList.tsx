import { Grid } from "@mui/material";
import { useGifContext } from "../context/GifContext.tsx";
import GifCard from "./GifCard.tsx";

const GifsList = () => {
  const { gifs } = useGifContext();
  return (
    <Grid container spacing={2}>
      {gifs.map((gif) => (
        <Grid size={3} key={gif.id}>
          <GifCard gif={gif} />
        </Grid>
      ))}
    </Grid>
  );
};

export default GifsList;
