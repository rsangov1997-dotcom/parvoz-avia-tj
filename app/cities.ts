const rows = [
["Душанбе","Душанбе","dushanbe duschanbe dyu"],
["Бохтар","Бохтар","bokhtar bohtar kqt курган-тюбе кургантюбе кургантеппа қӯрғонтеппа"],
["Худжанд","Хуҷанд","khujand hudjand lbd"],
["Куляб","Кӯлоб","kulob kulyab tju"],
["Москва","Москва","moscow moskva mow svo vko dme zia"],
["Санкт-Петербург","Санкт-Петербург","petersburg saint-petersburg spb led спб питер"],
["Казань","Қазон","kazan qazon kzn"],
["Уфа","Уфа","ufa"],
["Екатеринбург","Екатеринбург","ekaterinburg yekaterinburg svx"],
["Новосибирск","Новосибирск","novosibirsk ovb"],
["Самара","Самара","samara kuf"],
["Сургут","Сургут","surgut sgc"],
["Тюмень","Тюмен","tyumen tjumen tjm"],
["Челябинск","Челябинск","chelyabinsk cek"],
["Омск","Омск","omsk oms"],
["Красноярск","Красноярск","krasnoyarsk kja"],
["Краснодар","Краснодар","krasnodar krr"],
["Сочи","Сочи","sochi aer"],
["Пермь","Перм","perm pee"],
["Нижний Новгород","Нижний Новгород","nizhny-novgorod goj"],
["Ростов-на-Дону","Ростов-на-Дону","rostov rov"],
["Иркутск","Иркутск","irkutsk ikt"],
["Владивосток","Владивосток","vladivostok vvo"],
["Ташкент","Тошканд","tashkent toshkent toshkand tas"],
["Самарканд","Самарқанд","samarkand samarqand skd"],
["Бухара","Бухоро","bukhara buxoro bhk"],
["Фергана","Фарғона","fergana fergona feg"],
["Алматы","Алмато","almaty almato ala алма-ата"],
["Астана","Остона","astana ostona nqz нур-султан"],
["Бишкек","Бишкек","bishkek fru"],
["Ош","Ош","osh oss"],
["Стамбул","Истанбул","istanbul ist saw истанбул"],
["Анталья","Анталия","antalya ayt анталия"],
["Дубай","Дубай","dubai dxb dwc"],
["Шарджа","Шарҷа","sharjah shj"],
["Абу-Даби","Абу-Даби","abu-dhabi auh"],
["Доха","Дуҳа","doha doh"],
["Джидда","Ҷидда","jeddah jed"],
["Медина","Мадина","medina madinah med"],
["Дели","Деҳлӣ","delhi del"],
["Тегеран","Теҳрон","tehran ika"],
["Баку","Боку","baku gyd"],
["Тбилиси","Тбилиси","tbilisi tbs"],
["Ереван","Ереван","yerevan evn"],
["Минск","Минск","minsk msq"],
["Франкфурт","Франкфурт","frankfurt fra"],
["Берлин","Берлин","berlin ber"],
["Париж","Париж","paris cdg ory"],
["Лондон","Лондон","london lhr lgw"],
["Пекин","Пекин","beijing pek pkx"],
["Урумчи","Урумчӣ","urumqi urc"],
] as const;

export type City = { ru: string; tj: string; keys: string[] };
function normalize(s: string) {
  return s.trim().toLowerCase().replace(/[ёқҳҷғӯӣ]/g, ch => ({ё:"е",қ:"к",ҳ:"х",ҷ:"ч",ғ:"г",ӯ:"у",ӣ:"и"}[ch] ?? ch)).replace(/[^a-zа-я0-9]/g,"");
}
const cities: City[] = rows.map(([ru,tj,aliases]) => ({ru,tj,keys:[ru,tj,...aliases.split(" ")].map(normalize)}));
export function findCities(input: string, limit = 7): City[] {
  const q=normalize(input);
  if (q.length < 2) return [];
  return cities.map(c => ({c, rank:c.keys.includes(q)?0:c.keys.slice(0,2).some(k=>k.startsWith(q))?1:c.keys.some(k=>k.startsWith(q))?2:c.keys.slice(0,2).some(k=>k.includes(q))?3:4})).filter(x=>x.rank<4).sort((a,b)=>a.rank-b.rank).slice(0,limit).map(x=>x.c);
}
