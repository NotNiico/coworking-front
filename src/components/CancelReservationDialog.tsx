import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { cancelReservation } from "../services/coworkingEndpoints";
import { apiErrorMessage } from "../utils/apiError";

interface CancelReservationDialogProps {
  reservationId: number | null;
  onClose: () => void;
  onCancelled: () => void;
}

export default function CancelReservationDialog({ reservationId, onClose, onCancelled }: CancelReservationDialogProps) {
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    if (cancelling) return;
    setError(null);
    onClose();
  };

  const confirm = async () => {
    if (reservationId === null) return;
    setCancelling(true);
    setError(null);
    try {
      await cancelReservation(reservationId);
      onCancelled();
      onClose();
    } catch (err) {
      setError(apiErrorMessage(err, "No se pudo cancelar la reserva. Intentá nuevamente en unos minutos."));
    } finally {
      setCancelling(false);
    }
  };

  return (
    <Dialog open={reservationId !== null} onClose={close} maxWidth="xs" fullWidth>
      <DialogTitle>¿Cancelar esta reserva?</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <DialogContentText>
          El horario va a quedar disponible para otras personas. Esta acción no se puede deshacer.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="text" onClick={close} disabled={cancelling}>
          Volver
        </Button>
        <Button variant="contained" color="error" onClick={confirm} loading={cancelling}>
          Cancelar reserva
        </Button>
      </DialogActions>
    </Dialog>
  );
}
