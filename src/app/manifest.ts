import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ayaan Ali (Mohammad Ayaan Ali) — Portfolio",
    short_name: "Ayaan Ali",
    description:
      "Full Stack Developer in Jodhpur, Rajasthan crafting Next.js applications, SaaS platforms, and 3D WebGL projects.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F7FB",
    theme_color: "#F5F7FB",
  };
}
