import { useEffect, useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import CloseRounded from "@mui/icons-material/CloseRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

const SEARCH_DELAY_MS = 300;

interface LocationSearchProps {
  value: string;
  onChange: (query: string) => void;
  floating?: boolean;
}

export default function LocationSearch({ value, onChange, floating = false }: LocationSearchProps) {
  const [text, setText] = useState(value);
  const [synced, setSynced] = useState(value);
  const settled = useDebouncedValue(text, SEARCH_DELAY_MS);

  if (value !== synced) {
    setSynced(value);
    if (value !== settled) setText(value);
  }

  useEffect(() => {
    if (settled === text && settled.trim() !== value) onChange(settled.trim());
  }, [settled, text, value, onChange]);

  const clear = () => {
    setText("");
    onChange("");
  };

  return (
    <TextField
      fullWidth
      placeholder="Buscá por barrio, ciudad o dirección"
      value={text}
      onChange={(e) => setText(e.target.value)}
      sx={floating ? { "& .MuiOutlinedInput-root": { boxShadow: "0 4px 16px rgba(36, 34, 31, 0.16)" } } : undefined}
      slotProps={{
        htmlInput: { "aria-label": "Buscar por ubicación", maxLength: 100 },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded sx={{ fontSize: 22, color: "text.secondary" }} />
            </InputAdornment>
          ),
          endAdornment: text !== "" && (
            <InputAdornment position="end">
              <IconButton size="small" edge="end" aria-label="Borrar búsqueda" onClick={clear}>
                <CloseRounded sx={{ fontSize: 18 }} />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
