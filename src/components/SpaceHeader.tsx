import { Stack, Typography } from "@mui/material";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import BookingMode from "./BookingMode";
import SpaceFacts from "./SpaceFacts";

export default function SpaceHeader({ space }: { space: CoworkingSpaceDto }) {
  return (
    <Stack spacing={2}>
      <Typography variant="body1" color="text.secondary">
        {space.organizationName}
      </Typography>
      <Typography variant="pageTitle">{space.name}</Typography>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1.5, sm: 3 }}
        sx={{ alignItems: { sm: "center" }, pt: 1 }}
      >
        <SpaceFacts space={space} large />
        <BookingMode requiresApproval={space.requiresApproval} large />
      </Stack>
    </Stack>
  );
}
