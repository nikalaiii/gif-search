import { Card } from "@mui/material";
import { Gif, useGifContext } from "../context/GifContext.tsx";

const GifCard = ({ gif }: { gif: Gif }) => {
  const { setDrawerInfo } = useGifContext();
  return (
    <Card
      onClick={() => {
        console.log("Gif clicked:", gif.id);
        setDrawerInfo(gif);
      }}
      sx={{
        padding: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: 3,
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <img
        src={gif.images.original}
        alt={gif.title}
        style={{ width: "100%", height: "auto", objectFit: "cover" }}
      />
    </Card>
  );
};

export default GifCard;
