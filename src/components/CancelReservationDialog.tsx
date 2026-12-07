import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
} from "@mui/material";
import {
  cancelReservation,
  getReservation,
  type CancelReservationResult,
  type CoworkingReservationDto,
} from "../services/coworkingEndpoints";
import { apiErrorMessage } from "../utils/apiError";
import { formatPesos } from "../utils/format";

interface CancelReservationDialogProps {
  reservation: CoworkingReservationDto | null;
  onClose: () => void;
  onCancelled: () => void;
}

function refundNotice(reservation: CoworkingReservationDto): string | null {
  if (reservation.payment?.status !== "Approved") return null;
  return reservation.refundsIfCancelledNow
    ? `Te devolvemos ${formatPesos(reservation.payment.amount)} al cancelar.`
    : "Cancelás con menos de 24 horas de anticipación: el pago no se devuelve.";
}

function resultText(result: CancelReservationResult): string {
  if (result.refunded && result.refundedAmount !== null)
    return `Te devolvimos ${formatPesos(result.refundedAmount)}. Te enviamos el detalle por email.`;
  return "El horario volvió a estar disponible.";
}

export default function CancelReservationDialog({ reservation, onClose, onCancelled }: CancelReservationDialogProps) {
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CancelReservationResult | null>(null);
  const [current, setCurrent] = useState<CoworkingReservationDto | null>(null);

  useEffect(() => {
    if (!reservation) return;
    let ignore = false;
    getReservation(reservation.id)
      .catch(() => reservation)
      .then((fresh) => {
        if (!ignore) setCurrent(fresh);
      });
    return () => {
      ignore = true;
    };
  }, [reservation]);

  const close = () => {
    if (cancelling) return;
    const done = result !== null;
    setError(null);
    setResult(null);
    setCurrent(null);
    onClose();
    if (done) onCancelled();
  };

  const confirm = async () => {
    if (!reservation) return;
    setCancelling(true);
    setError(null);
    try {
      setResult(await cancelReservation(reservation.id));
    } catch (err) {
      setError(apiErrorMessage(err, "No se pudo cancelar la reserva. Intentá nuevamente en unos minutos."));
    } finally {
      setCancelling(false);
    }
  };

  const checked = current !== null && current.id === reservation?.id ? current : null;
  const notice = checked ? refundNotice(checked) : null;

  return (
    <Dialog open={reservation !== null} onClose={close} maxWidth="xs" fullWidth>
      <DialogTitle>{result ? "Reserva cancelada" : "¿Cancelar esta reserva?"}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {result ? (
          <DialogContentText>{resultText(result)}</DialogContentText>
        ) : (
          <Stack spacing={1.5}>
            <DialogContentText>
              El horario va a quedar disponible para otras personas. Esta acción no se puede deshacer.
            </DialogContentText>
            {notice && (
              <Alert severity={checked?.refundsIfCancelledNow ? "success" : "warning"}>{notice}</Alert>
            )}
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        {result ? (
          <Button variant="contained" onClick={close}>
            Cerrar
          </Button>
        ) : (
          <>
            <Button variant="text" onClick={close} disabled={cancelling}>
              Volver
            </Button>
            <Button variant="contained" color="error" onClick={confirm} loading={cancelling}>
              Cancelar reserva
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
