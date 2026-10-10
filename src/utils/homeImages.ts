import type { CoworkingSpaceDto, SpaceType } from "../services/coworkingEndpoints";
import { TYPE_PLURAL } from "./format";

export interface HeroPick {
  type: SpaceType;
  image: string;
  label: string;
}

export interface HomeImages {
  hero: HeroPick[];
  steps: string[];
  types: Partial<Record<SpaceType, string>>;
  gallery: string[];
}

const HERO_COUNT = 3;
const STEPS_COUNT = 2;
const GALLERY_COUNT = 4;

function takeUnused(spaces: CoworkingSpaceDto[], used: Set<string>, count: number): string[] {
  const urls: string[] = [];
  const depth = Math.max(0, ...spaces.map((s) => s.images.length));
  for (let i = 0; i < depth && urls.length < count; i++) {
    for (const space of spaces) {
      const url = space.images[i]?.url;
      if (!url || used.has(url)) continue;
      used.add(url);
      urls.push(url);
      if (urls.length === count) break;
    }
  }
  return urls;
}

export function pickHomeImages(spaces: CoworkingSpaceDto[]): HomeImages {
  const used = new Set<string>();

  const hero: HeroPick[] = [];
  for (const space of spaces) {
    const image = space.images[0];
    if (!image || hero.some((p) => p.type === space.type)) continue;
    hero.push({ type: space.type, image: image.url, label: `Ver ${TYPE_PLURAL[space.type]}` });
    used.add(image.url);
    if (hero.length === HERO_COUNT) break;
  }

  const steps = takeUnused(spaces, used, STEPS_COUNT);

  const types: Partial<Record<SpaceType, string>> = {};
  for (const type of new Set(spaces.map((s) => s.type))) {
    const ofType = spaces.filter((s) => s.type === type);
    types[type] = takeUnused(ofType, used, 1)[0] ?? ofType.find((s) => s.images[0])?.images[0].url;
  }

  const gallery = takeUnused(spaces, used, GALLERY_COUNT);

  return { hero, steps, types, gallery };
}
