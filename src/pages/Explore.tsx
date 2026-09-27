import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Spaces from "../components/Spaces";
import { useSpaces } from "../hooks/useSpaces";

export default function Explore() {
  const { spaces, loading, error, retry } = useSpaces();

  return (
    <>
      <Hero spaces={spaces} />
      <Spaces spaces={spaces} loading={loading} error={error} onRetry={retry} />
      <HowItWorks spaces={spaces} />
    </>
  );
}
