import FlexibleWorkspace from "../components/FlexibleWorkspace";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import PricingScroll from "../components/PricingScroll";
import { useSpaces } from "../hooks/useSpaces";
import { pickHomeImages } from "../utils/homeImages";
import { pickPricingExample } from "../utils/homeSections";

export default function Explore() {
  const { spaces, loading } = useSpaces();
  const images = pickHomeImages(spaces);
  const pricing = pickPricingExample(spaces);

  return (
    <>
      <Hero picks={images.hero} />
      <FlexibleWorkspace images={images.gallery} loading={loading} />
      {pricing && <PricingScroll example={pricing} />}
      <HowItWorks images={images.steps} />
    </>
  );
}
