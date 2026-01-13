import { Avatar, Box, Button, Drawer, Link, Typography } from "@mui/material";
import { useGifContext } from "../context/GifContext.tsx";

const DrawerInfo = () => {
  const handleCopy = async () => {
    if (!drawerInfo) return;

    try {
      await navigator.clipboard.writeText(drawerInfo.images.original);
      alert("GIF link copied!");
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleDownload = () => {
    if (!drawerInfo) return;

    const link = document.createElement("a");
    link.href = drawerInfo.images.original;
    link.download = `${drawerInfo.title || "gif"}.gif`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const { drawerInfo, setDrawerInfo } = useGifContext();

  return (
    <Drawer
      anchor="right"
      open={!!drawerInfo}
      onClose={() => setDrawerInfo(null)}
    >
      {drawerInfo && (
        <Box p={3} width={360}>
          <Typography variant="h5">{drawerInfo.title}</Typography>

          <img
            src={drawerInfo.images.original}
            alt={drawerInfo.title}
            style={{ width: "100%", marginTop: 12 }}
          />

          <Typography mt={2}>Rating: {drawerInfo.rating}</Typography>

          {drawerInfo.author && (
            <Box display="flex" alignItems="center" mt={2} gap={1}>
              <Avatar src={drawerInfo.author.avatarUrl} />
              <Box>
                <Typography>{drawerInfo.author.displayName}</Typography>
                <Typography variant="caption">
                  @{drawerInfo.author.username}
                </Typography>
              </Box>
            </Box>
          )}

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleCopy}
          >
            Copy GIF link
          </Button>

          <Button
            variant="outlined"
            fullWidth
            sx={{ mt: 1 }}
            onClick={handleDownload}
          >
            Download GIF
          </Button>

          <Link href={drawerInfo.giphyUrl} target="_blank">
            View on Giphy
          </Link>
        </Box>
      )}
    </Drawer>
  );
};

export default DrawerInfo;
