import { Stack, Typography } from "@mui/material";
import GroupsRounded from "@mui/icons-material/GroupsRounded";
import PersonRounded from "@mui/icons-material/PersonRounded";
import TvRounded from "@mui/icons-material/TvRounded";
import VolumeUpRounded from "@mui/icons-material/VolumeUpRounded";
import type { SvgIconComponent } from "@mui/icons-material";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { capacityText, isSinglePerson } from "../utils/format";

type Space = Pick<CoworkingSpaceDto, "type" | "capacity" | "hasProjector" | "hasSound">;

function Fact({ Icon, text, large }: { Icon: SvgIconComponent; text: string; large: boolean }) {
  return (
    <Stack direction="row" spacing={large ? 1 : 0.75} sx={{ alignItems: "center" }}>
      <Icon sx={{ fontSize: large ? 20 : 16 }} />
      <Typography variant={large ? "body1" : "body2"}>{text}</Typography>
    </Stack>
  );
}

export default function SpaceFacts({ space, large = false }: { space: Space; large?: boolean }) {
  return (
    <Stack
      direction="row"
      spacing={large ? 3 : 2}
      useFlexGap
      sx={{ flexWrap: "wrap", color: "text.secondary" }}
    >
      <Fact
        Icon={isSinglePerson(space.type, space.capacity) ? PersonRounded : GroupsRounded}
        text={capacityText(space.type, space.capacity)}
        large={large}
      />
      {space.hasProjector && <Fact Icon={TvRounded} text="Proyector" large={large} />}
      {space.hasSound && <Fact Icon={VolumeUpRounded} text="Sonido" large={large} />}
    </Stack>
  );
}
