import { Card, CardContent, Skeleton } from "@mui/material";

export default function SpaceCardSkeleton() {
  return (
    <Card aria-hidden>
      <Skeleton variant="rectangular" sx={{ aspectRatio: "3 / 2", height: "auto" }} />
      <CardContent>
        <Skeleton width={100} height={19} />
        <Skeleton width={180} height={22} />
        <Skeleton width={220} height={21} />
        <Skeleton width={150} height={22} />
      </CardContent>
    </Card>
  );
}
