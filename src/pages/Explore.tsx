import FlexibleWorkspace from "../components/FlexibleWorkspace";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import { useSpaces } from "../hooks/useSpaces";
import { pickHomeImages } from "../utils/homeImages";

export default function Explore() {
  const { spaces, loading } = useSpaces();
  const images = pickHomeImages(spaces);

  return (
    <>
      <Hero picks={images.hero} />
      <FlexibleWorkspace images={images.gallery} loading={loading} />
      <HowItWorks images={images.steps} />
    </>
  );
}
