import { useEffect, useRef, useState } from "react";
import { Alert, Divider, Stack, useTheme } from "@mui/material";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { useAuth } from "../context/auth";
import { externalLogin } from "../services/authEndpoints";
import { apiErrorMessage } from "../utils/apiError";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
const MIN_BUTTON_WIDTH = 200;
const MAX_BUTTON_WIDTH = 400;
const FALLBACK_ERROR = "No se pudo ingresar con Google. Intentá nuevamente en unos minutos.";

interface SocialSignInProps {
  onSignedIn: () => void;
}

export default function SocialSignIn({ onSignedIn }: SocialSignInProps) {
  const { signIn } = useAuth();
  const { palette } = useTheme();
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.round(Math.min(MAX_BUTTON_WIDTH, Math.max(MIN_BUTTON_WIDTH, entry.contentRect.width)))),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!GOOGLE_CLIENT_ID) return null;

  const enter = async (idToken: string | undefined) => {
    setError(null);
    if (!idToken) {
      setError(FALLBACK_ERROR);
      return;
    }
    try {
      const session = await externalLogin("Google", idToken);
      await signIn(session.token, session.refreshToken);
      onSignedIn();
    } catch (err) {
      setError(apiErrorMessage(err, FALLBACK_ERROR));
    }
  };

  return (
    <>
      <Stack ref={container} spacing={2} sx={{ alignItems: "center" }}>
        {error && (
          <Alert severity="error" sx={{ alignSelf: "stretch" }}>
            {error}
          </Alert>
        )}
        {width > 0 && (
          <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID} locale="es">
            <GoogleLogin
              onSuccess={(response) => enter(response.credential)}
              onError={() => setError(FALLBACK_ERROR)}
              text="continue_with"
              size="large"
              theme={palette.mode === "dark" ? "filled_black" : "outline"}
              width={width}
            />
          </GoogleOAuthProvider>
        )}
      </Stack>

      <Divider sx={{ my: 4, color: "text.secondary", fontSize: 14 }}>O</Divider>
    </>
  );
}
