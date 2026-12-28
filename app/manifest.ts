import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FELT-iT LIFE ASSISTANT",
    short_name: "LIFE ASSISTANT",
    description: "ผู้ช่วยจัดการชีวิต งาน นัดหมาย และการประชุม",
    lang: "th",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f2f3f5",
    theme_color: "#f47738",
    orientation: "any",
    categories: ["productivity", "business"],
  };
}
