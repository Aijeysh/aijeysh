import type { Metadata, Viewport } from "next";
import ChristmasStudio from "./ChristmasStudio";

export const metadata: Metadata = {
  title: "SurbhiLand - A little winter wonderland",
  description: "A personal Christmas wonderland with sparkling lights, snowfall and a tree you can decorate.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071f25",
};

export default function Page() {
  return <ChristmasStudio />;
}
