import { Button, Stack } from "@mui/material";
import Apple from "@mui/icons-material/Apple";
import googleLogo from "../assets/google-g.svg";

export default function SocialSignIn() {
  return (
    <Stack spacing={1.5}>
      <Button
        variant="outlined"
        size="large"
        fullWidth
        startIcon={<img src={googleLogo} alt="" width={20} height={20} />}
        sx={{ bgcolor: "background.paper" }}
      >
        Continuar con Google
      </Button>
      <Button variant="contained" size="large" fullWidth startIcon={<Apple />}>
        Continuar con Apple
      </Button>
    </Stack>
  );
}
