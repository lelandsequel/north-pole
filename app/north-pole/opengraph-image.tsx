import { ogImage } from "@/lib/og/render";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "NORTH POLE — JourdanLabs";

export default function Image() {
  return ogImage({
    name: "NORTH POLE",
    tagline: "The whole workshop — idea in, finished and checked work out.",
    chips: ["decide", "build", "won't ship if it's wrong"],
  });
}
