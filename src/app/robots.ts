import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // O HTML permanece acessível para o robô ler a meta noindex.
      allow: "/",
    },
  };
}
