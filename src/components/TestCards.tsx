import { Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { TEST_CARDS } from "../utils/card";

export default function TestCards() {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 4, p: 2.5 }}>
      <Stack spacing={1.5}>
        <Stack spacing={0.5}>
          <Typography variant="h6" component="h2">
            Tarjetas de prueba
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Solo en desarrollo. El resultado depende de los últimos cuatro dígitos; la tarjeta de referencia es 4242 4242
            4242 4242 con cualquier titular, vencimiento futuro y código de seguridad.
          </Typography>
        </Stack>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Termina en</TableCell>
              <TableCell>Resultado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {TEST_CARDS.map((card) => (
              <TableRow key={card.endsWith}>
                <TableCell sx={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{card.endsWith}</TableCell>
                <TableCell>{card.result}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Stack>
    </Paper>
  );
}
