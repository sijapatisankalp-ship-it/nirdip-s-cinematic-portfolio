import presentation from "@/assets/survey-camp-presentation.pdf.asset.json";
import cover from "@/assets/survey-cover.jpg.asset.json";
import cover320 from "@/assets/survey-cover-320.webp.asset.json";
import cover640 from "@/assets/survey-cover-640.webp.asset.json";
import cover960 from "@/assets/survey-cover-960.webp.asset.json";
import campus from "@/assets/survey-topographic-map.jpg.asset.json";
import campus320 from "@/assets/survey-topographic-map-320.webp.asset.json";
import campus640 from "@/assets/survey-topographic-map-640.webp.asset.json";
import campus960 from "@/assets/survey-topographic-map-960.webp.asset.json";
import bridge from "@/assets/survey-bridge-map.jpg.asset.json";
import bridge320 from "@/assets/survey-bridge-map-320.webp.asset.json";
import bridge640 from "@/assets/survey-bridge-map-640.webp.asset.json";
import bridge960 from "@/assets/survey-bridge-map-960.webp.asset.json";

// Anchor CDN pointers to the asset-serving host, including independent deployments.
const assetURL = (asset: { url: string }) => new URL(asset.url, "https://nirdip-cinematic-portfolio.lovable.app").href;
export const surveyPresentation = {
  title: "Survey Camp Presentation",
  url: assetURL(presentation),
  format: "PDF · 58 slides · 12.6 MB",
};
export const surveySlideImages = [cover, campus, bridge].map(assetURL);
export const surveySlideVariants = Object.fromEntries(
  [
    [cover, cover320, cover640, cover960],
    [campus, campus320, campus640, campus960],
    [bridge, bridge320, bridge640, bridge960],
  ].map(([original, small, medium, large]) => {
    if (!original || !small || !medium || !large) throw new Error("Missing survey slide asset");
    return [assetURL(original), {
      width: 1440,
      height: 810,
      variants: [{ src: assetURL(small), width: 320 }, { src: assetURL(medium), width: 640 }, { src: assetURL(large), width: 960 }],
    }];
  }),
);