import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Code With Ayaan (codewithayaan) — Mohammad Ayaan Ali Portfolio",
    short_name: "codewithayaan",
    description:
      "Code With Ayaan (codewithayaan) — Official portfolio of Mohammad Ayaan Ali (Ayaan Ali), Full Stack Developer in Jodhpur, Rajasthan crafting Next.js apps, SaaS platforms, and 3D WebGL projects.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F7FB",
    theme_color: "#F5F7FB",
  };
}
