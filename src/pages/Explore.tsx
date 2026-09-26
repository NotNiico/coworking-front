import { ArrowRightAlt } from "@mui/icons-material";
import { Container, Typography, Box } from "@mui/material";

export default function Explore() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="display"> Trabajá en un espacio pensado para vos.</Typography>
       <Box sx={{display: "flex", alignItems: "flex-end", cursor:"pointer"}}>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 4, maxWidth: 440 }}>
        Explora espacios 
      </Typography>
      <ArrowRightAlt></ArrowRightAlt>
      </Box>
    </Container>
  );
}
