import {
  Box,
  Container,
  TextField,
  Typography,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useGifContext } from "./context/GifContext.tsx";
import DrawerInfo from "./components/DrawerInfo.tsx";
import GifsList from "./components/GifsList.tsx";

const App = () => {
  const {
    inputValue,
    setInputValue,
    searchGifs,
    loading,
    listLimit,
    setListLimit,
  } = useGifContext();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography variant="h3" gutterBottom>
          GIF Search
        </Typography>

        <TextField
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          label="Search for GIFs"
          fullWidth
        />

        <FormControl sx={{ minWidth: 120, mt: 2 }}>
          <InputLabel id="limit-label">Limit</InputLabel>

          <Select
            labelId="limit-label"
            value={listLimit}
            label="Limit"
            onChange={(e) => setListLimit(Number(e.target.value))}
          >
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={25}>25</MenuItem>
            <MenuItem value={50}>50</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      <GifsList />

      <DrawerInfo />
    </Container>
  );
};

export default App;
