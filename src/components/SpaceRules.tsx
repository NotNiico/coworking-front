import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import CreditCardRounded from "@mui/icons-material/CreditCardRounded";
import EventBusyRounded from "@mui/icons-material/EventBusyRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import CheckCircleOutlineRounded from "@mui/icons-material/CheckCircleOutlineRounded";

export default function SpaceRules({
  requiresApproval,
}: {
  requiresApproval: boolean;
}) {
  const rules = [
    {
      Icon: CreditCardRounded,
      title: "Pagás al reservar",
      text: "El importe se cobra al momento de realizar la reserva. El precio que ves al reservar queda confirmado para esa reserva, aunque la empresa cambie sus precios después.",
    },
    requiresApproval
      ? {
          Icon: ScheduleRounded,
          title: "La empresa debe aprobar la reserva",
          text: "Te avisamos por email cuando la empresa confirme o rechace tu solicitud. Si la rechaza o no responde antes del horario de inicio, te devolvemos el importe total.",
        }
      : {
          Icon: CheckCircleOutlineRounded,
          title: "Confirmación inmediata",
          text: "Tu reserva queda confirmada apenas pagás.",
        },
    {
      Icon: EventBusyRounded,
      title: "Cancelación",
      text: "Podés cancelar hasta 24 horas antes y recibir un reembolso total. Si cancelás con menos de 24 horas de anticipación, no recibirás un reembolso.",
    },
  ];

  return (
    <Stack spacing={1}>
      <Typography variant="h3" component="h2">
        Información de reserva
      </Typography>
      <List disablePadding>
        {rules.map(({ Icon, title, text }) => (
          <ListItem
            key={title}
            disableGutters
            alignItems="flex-start"
            sx={{ py: 1.5 }}
          >
            <ListItemIcon sx={{ minWidth: 40, mt: 0.5, color: "text.primary" }}>
              <Icon />
            </ListItemIcon>
            <ListItemText
              primary={title}
              secondary={text}
              slotProps={{
                primary: {
                  sx: { fontSize: 16, lineHeight: "24px", fontWeight: 600 },
                },
                secondary: {
                  sx: { fontSize: 14, lineHeight: "21px", maxWidth: 520 },
                },
              }}
            />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
