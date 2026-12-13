import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{userAgent:"*",allow:"/"},{userAgent:"OAI-SearchBot",allow:"/"}], sitemap:"https://parvoz-avia-tj.vercel.app/sitemap.xml" };
}
