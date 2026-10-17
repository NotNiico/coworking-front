import { useState, type FormEvent } from "react";
import { Alert, Button, Grid, InputAdornment, Stack, TextField, Typography } from "@mui/material";
import type { CardPayload } from "../services/coworkingEndpoints";
import {
  BRAND_LABEL,
  EMPTY_CARD,
  cardPayload,
  detectCard,
  digitsOnly,
  formatCardNumber,
  formatExpiry,
  validateCard,
  type CardErrors,
  type CardFields,
} from "../utils/card";
import { formatPesos } from "../utils/format";

interface CardFormProps {
  amount: number;
  submitting: boolean;
  error: string | null;
  onSubmit: (card: CardPayload) => void;
}

export default function CardForm({ amount, submitting, error, onSubmit }: CardFormProps) {
  const [fields, setFields] = useState<CardFields>(EMPTY_CARD);
  const [errors, setErrors] = useState<CardErrors>({});
  const detected = detectCard(fields.number);

  const update = (key: keyof CardFields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateCard(fields);
    setErrors(found);
    const card = cardPayload(fields);
    if (Object.values(found).some(Boolean) || !card) return;
    onSubmit(card);
  };

  return (
    <Stack component="form" onSubmit={submit} spacing={2.5} noValidate aria-busy={submitting}>
      <TextField
        label="Número de la tarjeta"
        autoComplete="cc-number"
        inputMode="numeric"
        value={fields.number}
        onChange={(e) => {
          const digits = digitsOnly(e.target.value);
          const next = detectCard(digits);
          update("number", formatCardNumber(digits.slice(0, next.maxLength), next.gaps));
        }}
        error={Boolean(errors.number)}
        helperText={errors.number}
        disabled={submitting}
        required
        fullWidth
        slotProps={{
          input: {
            endAdornment: detected.brand && (
              <InputAdornment position="end">
                <Typography
                  component="span"
                  sx={{
                    fontSize: 12,
                    lineHeight: "16px",
                    fontWeight: 700,
                    px: 1,
                    py: 0.5,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 1,
                    color: "text.primary",
                  }}
                >
                  {BRAND_LABEL[detected.brand]}
                </Typography>
              </InputAdornment>
            ),
          },
        }}
      />

      <TextField
        label="Nombre del titular"
        autoComplete="cc-name"
        value={fields.holder}
        onChange={(e) => update("holder", e.target.value)}
        error={Boolean(errors.holder)}
        helperText={errors.holder}
        disabled={submitting}
        required
        fullWidth
      />

      <Grid container spacing={2}>
        <Grid size={6}>
          <TextField
            label="Vencimiento"
            placeholder="MM/AA"
            autoComplete="cc-exp"
            inputMode="numeric"
            value={fields.expiry}
            onChange={(e) => update("expiry", formatExpiry(e.target.value))}
            error={Boolean(errors.expiry)}
            helperText={errors.expiry}
            disabled={submitting}
            required
            fullWidth
          />
        </Grid>
        <Grid size={6}>
          <TextField
            label="Código de seguridad"
            type="password"
            autoComplete="cc-csc"
            inputMode="numeric"
            value={fields.cvv}
            onChange={(e) => update("cvv", digitsOnly(e.target.value).slice(0, detected.cvvSize))}
            error={Boolean(errors.cvv)}
            helperText={errors.cvv}
            disabled={submitting}
            required
            fullWidth
          />
        </Grid>
      </Grid>

      {error && <Alert severity="error">{error}</Alert>}

      <Button type="submit" variant="contained" size="large" fullWidth loading={submitting}>
        {submitting ? "Procesando el pago…" : `Pagar ${formatPesos(amount)}`}
      </Button>
    </Stack>
  );
}
