import { useState } from "react";
import { Button, Drawer, GlobalStyles, IconButton, Paper, Stack, Typography } from "@mui/material";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { withReturnTo } from "../utils/returnTo";
import { useBookingSelection } from "../hooks/useBookingSelection";
import { useQuote } from "../hooks/useQuote";
import { formatDuration, formatPesos, priceLines } from "../utils/format";
import BookingForm from "./BookingForm";

const MOBILE_BAR = 80;
const BELOW_MD = "@media (max-width:899.95px)";

export default function BookingPanel({ space }: { space: CoworkingSpaceDto }) {
  const booking = useBookingSelection(space);
  const quote = useQuote(space.id, booking.selection);
  const price = priceLines(space);
  const [sheetOpen, setSheetOpen] = useState(false);
  const ready = booking.selection !== null && quote.quote !== null;
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const needsSignIn = !user;
  const reserve = needsSignIn ? () => navigate(withReturnTo("/login", pathname + search)) : null;

  const priceHeader = (
    <Stack spacing={0.5}>
      <Typography sx={{ fontSize: 22, lineHeight: "28px", fontWeight: 700 }}>{price.main}</Typography>
      {price.secondary && (
        <Typography variant="body2" color="text.secondary">
          {price.secondary}
        </Typography>
      )}
    </Stack>
  );

  return (
    <>
      <Paper
        component="aside"
        aria-label="Reservar"
        sx={{
          display: { xs: "none", md: "block" },
          position: "sticky",
          top: 88,
          p: 3,
          border: 1,
          borderColor: "divider",
          borderRadius: 4,
        }}
      >
        <Stack spacing={3}>
          {priceHeader}
          <BookingForm booking={booking} quote={quote} onReserve={reserve} needsSignIn={needsSignIn} />
        </Stack>
      </Paper>

      <GlobalStyles styles={{ [BELOW_MD]: { body: { paddingBottom: MOBILE_BAR } } }} />
      <Paper
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          height: MOBILE_BAR,
          zIndex: (t) => t.zIndex.appBar,
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          px: 2.5,
          borderTop: 1,
          borderColor: "divider",
          bgcolor: "background.default",
        }}
      >
        {ready && quote.quote ? (
          <Stack>
            <Typography sx={{ fontSize: 18, lineHeight: "24px", fontWeight: 700 }}>{formatPesos(quote.quote.total)}</Typography>
            <Typography variant="metaText">{formatDuration(quote.quote.minutes)}</Typography>
          </Stack>
        ) : (
          <Stack>
            <Typography sx={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>{price.main}</Typography>
            {price.secondary && <Typography variant="metaText">{price.secondary}</Typography>}
          </Stack>
        )}
        {ready && reserve ? (
          <Button variant="contained" onClick={reserve}>
            Reservar
          </Button>
        ) : (
          <Button variant="contained" onClick={() => setSheetOpen(true)}>
            {ready ? "Cambiar horario" : "Elegir horario"}
          </Button>
        )}
      </Paper>

      <Drawer
        anchor="bottom"
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        slotProps={{ paper: { sx: { borderTopLeftRadius: 16, borderTopRightRadius: 16, bgcolor: "background.default" } } }}
      >
        <Stack spacing={3} sx={{ p: 2.5, pb: 3 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
            {priceHeader}
            <IconButton onClick={() => setSheetOpen(false)} aria-label="Cerrar">
              <CloseRounded />
            </IconButton>
          </Stack>
          <BookingForm booking={booking} quote={quote} onReserve={reserve} needsSignIn={needsSignIn} />
        </Stack>
      </Drawer>
    </>
  );
}
