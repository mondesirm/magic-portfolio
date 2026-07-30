import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Portfolio de Malik MONDESIR",
    short_name: "Malik M.",
    description: "Portfolio de Malik MONDESIR, Ingénieur du Web et Webmaster.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#82f1fc",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
