import { lazy, Suspense } from "react";
import { Link, Skeleton, Stack, Typography } from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import type { LocationDto } from "../services/coworkingEndpoints";
import { coordinatesOf, directionsUrl, fullAddress } from "../utils/location";

const LocationMap = lazy(() => import("./LocationMap"));

export default function SpaceLocation({ location }: { location: LocationDto }) {
  const coordinates = coordinatesOf(location);

  return (
    <Stack spacing={2}>
      <Typography variant="h3" component="h2">
        Ubicación
      </Typography>
      <Typography variant="body1">{fullAddress(location)}</Typography>

      {coordinates && (
        <>
          <Suspense fallback={<Skeleton variant="rectangular" sx={{ height: { xs: 260, md: 320 } }} />}>
            <LocationMap center={coordinates} />
          </Suspense>
          <Link
            href={directionsUrl(coordinates)}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, alignSelf: "flex-start", fontSize: 15, fontWeight: 600 }}
          >
            Cómo llegar
            <ArrowOutwardRounded sx={{ fontSize: 18 }} />
          </Link>
        </>
      )}
    </Stack>
  );
}
