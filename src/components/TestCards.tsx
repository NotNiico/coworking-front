import { Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";

const TEST_CARDS = [
  { number: "4242 4242 4242 4242", brand: "Visa", result: "Aprobado" },
  { number: "5555 5555 5555 4444", brand: "Mastercard", result: "Aprobado" },
  { number: "3782 822463 10005", brand: "American Express", result: "Aprobado (código de seguridad de 4 dígitos)" },
  { number: "4000 0000 0000 0002", brand: "Visa", result: "Rechazado: tarjeta rechazada" },
  { number: "4000 0000 0000 9995", brand: "Visa", result: "Rechazado: fondos insuficientes" },
  { number: "4000 0000 0000 0069", brand: "Visa", result: "Rechazado: tarjeta vencida" },
  { number: "4000 0000 0000 0127", brand: "Visa", result: "Rechazado: código de seguridad incorrecto" },
  { number: "4000 0000 0000 0119", brand: "Visa", result: "Error del procesador" },
  { number: "3056 930902 5904", brand: "Diners Club", result: "No habilitada: el formulario no deja pagar" },
] as const;

export default function TestCards() {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 4, p: 2.5 }}>
      <Stack spacing={1.5}>
        <Stack spacing={0.5}>
          <Typography variant="h6" component="h2">
            Tarjetas de prueba
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Solo en desarrollo. El servidor decide por los últimos cuatro dígitos, pero el número tiene que ser válido:
            usá estos tal cual, con cualquier titular, un vencimiento futuro y un código de seguridad de tres dígitos.
          </Typography>
        </Stack>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Número</TableCell>
              <TableCell>Marca</TableCell>
              <TableCell>Resultado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {TEST_CARDS.map((card) => (
              <TableRow key={card.number}>
                <TableCell sx={{ fontVariantNumeric: "tabular-nums", fontWeight: 600, whiteSpace: "nowrap" }}>
                  {card.number}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>{card.brand}</TableCell>
                <TableCell>{card.result}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
    </Paper>
  );
}
