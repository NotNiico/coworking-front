import Spaces from "../components/Spaces";
import { useSpaces } from "../hooks/useSpaces";

export default function SpaceCatalog() {
  const { spaces, loading, error, retry } = useSpaces();

  return <Spaces spaces={spaces} loading={loading} error={error} onRetry={retry} />;
}
