import { useState } from "react";
import { Box, Button, ButtonBase, CardMedia, Grid, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import PhotoLibraryOutlined from "@mui/icons-material/PhotoLibraryOutlined";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { fonts } from "../theme/primitives";
import PhotoViewer from "./PhotoViewer";

const SIDE_THUMBS = 2;

export default function SpaceGallery({ space }: { space: CoworkingSpaceDto }) {
  const [viewer, setViewer] = useState<number | null>(null);
  const images = space.images;

  if (images.length === 0) {
    return (
      <Stack
        role="img"
        aria-label={`${space.name}, sin fotos`}
        sx={{ aspectRatio: "2 / 1", bgcolor: "divider", alignItems: "center", justifyContent: "center" }}
      >
        <Typography sx={{ fontFamily: fonts.display, fontSize: 40, lineHeight: "44px", color: "secondary.main" }}>
          {space.type}
        </Typography>
      </Stack>
    );
  }

  const thumbs = images.slice(1, 1 + SIDE_THUMBS);
  const hidden = images.length - 1 - thumbs.length;
  const single = images.length === 1;

  return (
    <>
      <Grid container spacing={1}>
        <Grid size={{ xs: 12, md: single ? 12 : 8 }}>
          <Box sx={{ position: "relative" }}>
            <ButtonBase component="div" onClick={() => setViewer(0)} aria-label={`Ver fotos de ${space.name}`} sx={{ display: "block" }}>
              <CardMedia
                component="img"
                image={images[0].url}
                alt={space.name}
                sx={{ aspectRatio: single ? "2 / 1" : "3 / 2" }}
              />
            </ButtonBase>
            {!single && (
              <Button
                variant="contained"
                size="small"
                startIcon={<PhotoLibraryOutlined />}
                onClick={() => setViewer(0)}
                sx={{ position: "absolute", right: 16, bottom: 16, bgcolor: "background.paper", color: "text.primary", "&:hover": { bgcolor: "background.default" } }}
              >
                Ver las {images.length} fotos
              </Button>
            )}
          </Box>
        </Grid>

        {!single && (
          <Grid size={{ md: 4 }} sx={{ display: { xs: "none", md: "block" } }}>
            <Stack spacing={1}>
              {thumbs.map((image, i) => {
                const index = i + 1;
                const isLast = i === thumbs.length - 1 && hidden > 0;
                return (
                  <ButtonBase
                    key={image.id}
                    component="div"
                    onClick={() => setViewer(index)}
                    aria-label={isLast ? `Ver ${hidden} fotos más` : `Ver foto ${index + 1}`}
                    sx={{ position: "relative", display: "block" }}
                  >
                    <CardMedia component="img" image={image.url} alt="" sx={{ aspectRatio: "3 / 2" }} />
                    {isLast && (
                      <Stack
                        sx={{ position: "absolute", inset: 0, bgcolor: (t) => alpha(t.palette.primary.main, 0.45), alignItems: "center", justifyContent: "center" }}
                      >
                        <Typography sx={{ color: "common.white", fontSize: 16, lineHeight: "22px", fontWeight: 600 }}>
                          +{hidden} {hidden === 1 ? "foto" : "fotos"}
                        </Typography>
                      </Stack>
                    )}
                  </ButtonBase>
                );
              })}
            </Stack>
          </Grid>
        )}
      </Grid>

      <PhotoViewer images={images} index={viewer} name={space.name} onChange={setViewer} onClose={() => setViewer(null)} />
    </>
  );
}
