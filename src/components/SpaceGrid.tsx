import { Button, Grid, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import SpaceCard from "./SpaceCard";
import SpaceCardSkeleton from "./SpaceCardSkeleton";

interface SpaceGridProps {
  spaces: CoworkingSpaceDto[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  emptyState?: ReactNode;
  columns?: Record<string, number>;
}

const COLUMNS = { xs: 12, sm: 6, md: 4 };

export default function SpaceGrid({ spaces, loading, error, onRetry, emptyState, columns = COLUMNS }: SpaceGridProps) {
  if (error) {
    return (
      <Stack spacing={2} sx={{ alignItems: "flex-start", py: 6 }}>
        <Typography variant="h4" component="p">
          No se pudieron cargar los espacios.
        </Typography>
        <Button variant="outlined" onClick={onRetry}>
          Reintentar
        </Button>
      </Stack>
    );
  }

  if (loading) {
    return (
      <Grid container columnSpacing={3} rowSpacing={6}>
        {Array.from({ length: 6 }, (_, i) => (
          <Grid key={i} size={columns}>
            <SpaceCardSkeleton />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (spaces.length === 0) {
    if (emptyState) return emptyState;
    return (
      <Typography variant="h4" component="p" color="text.secondary" sx={{ py: 6 }}>
        Todavía no hay espacios publicados.
      </Typography>
    );
  }

  return (
    <Grid container columnSpacing={3} rowSpacing={6}>
      {spaces.map((space) => (
        <Grid key={space.id} size={columns}>
          <SpaceCard space={space} />
        </Grid>
      ))}
    </Grid>
  );
}
