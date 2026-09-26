import { Card, CardContent, Skeleton } from "@mui/material";

export default function SpaceCardSkeleton() {
  return (
    <Card aria-hidden>
      <CardContent>
        <Skeleton width={120} height={19} />
        <Skeleton width={180} height={22} />
      </CardContent>
      <Skeleton variant="rectangular" sx={{ aspectRatio: "3 / 2", height: "auto" }} />
      <CardContent>
        <Skeleton width={160} height={22} />
        <Skeleton width={140} height={21} />
      </CardContent>
    </Card>
  );
}
