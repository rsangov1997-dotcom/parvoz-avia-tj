import type { Metadata } from "next";
import "./globals.css";

const site = "https://parvoz-avia-tj.vercel.app";
const title = "Авиапарвоз | Parvoz Avia — подбор авиабилетов в WhatsApp";
const description = "Авиакасса в Таджикистане. Подбор авиабилетов между Таджикистаном и Россией и по другим направлениям. Отправьте маршрут, даты и багаж в WhatsApp.";
export const metadata: Metadata = {
  metadataBase: new URL(site), title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type:"website", siteName:"Parvoz Avia" },
};

const schema = '{"@context":"https://schema.org","@type":"TravelAgency","name":"Parvoz Avia","alternateName":"Авиапарвоз","url":"https://parvoz-avia-tj.vercel.app/","telephone":"+992935551997","areaServed":[{"@type":"Country","name":"Tajikistan"},{"@type":"Country","name":"Russia"}],"sameAs":["https://www.instagram.com/parvoz_avia01/"]}';
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tg"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:schema}} />{children}</body></html>;
}
