export const whatsApp = "https://wa.me/992935551997";
const baggage = ["Пока не знаю", "Только ручная кладь", "Нужен сдаваемый багаж"];
const codes: Record<string,string> = {chatgpt:"ChatGPT",instagram:"Instagram",telegram:"Telegram"};
export function localToday(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dushanbe",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(d);
  const get = (name: string) => parts.find(p=>p.type===name)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function makeQuote(x: {from:string;to:string;date:string;back:string;people:string;bags:string;today:string;source:string | null}) {
  const city = (s:string) => s.trim().replace(/\s+/g," ");
  const from = city(x.from); const to = city(x.to);
  const valid = (s:string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
  const people = Number(x.people); const idx = Number(x.bags);
  if (from.length<2 || to.length<2 || from.length>64 || to.length>64 || from.toLowerCase()===to.toLowerCase() || !valid(x.date) || x.date<x.today || (x.back && (!valid(x.back)||x.back<x.date)) || !Number.isInteger(people)||people<1||people>20 || !Number.isInteger(idx) || idx<0 || idx>=baggage.length) return null;
  const fmt = (s:string) => s.split("-").reverse().join(".");
  const fromRef = x.source?.toLowerCase();
  const source = fromRef && Object.prototype.hasOwnProperty.call(codes,fromRef) ? codes[fromRef] : "";
  const message = ["Здравствуйте! Помогите подобрать авиабилет.",`Маршрут: ${from} → ${to}`,`Вылет: ${fmt(x.date)}`,`Обратно: ${x.back?fmt(x.back):"не нужно"}`,`Пассажиров: ${people}`,`Багаж: ${baggage[idx]}`,...(source?[`Источник: ${source}`]:[])].join("\n");
  return whatsApp+"?text="+encodeURIComponent(message);
}
