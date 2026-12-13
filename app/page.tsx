"use client";

import { useEffect, useState, type FormEvent } from "react";
import CityInput from "./city-input";
import { makeQuote, localToday, whatsApp } from "./quote";

const copy = {
 tj: { nav:"Дархости чипта", faq:"Саволҳо", kicker:"АВИАКАССА • ТОҶИКИСТОН", headline:"Чипта барои санаи сафар", intro:"Масир ва санаро нависед. Мо парвозҳо, нарх ва бағоҷро месанҷем ва дар WhatsApp ҷавоб медиҳем.", form:"Дархости чипта", directions:"Масирҳои маъмул", dirHint:"Масирро интихоб кунед, то дархостро пур кунед.", from:"Аз куҷо", to:"Ба куҷо", date:"Санаи парвоз", back:"Бозгашт (ихтиёрӣ)", count:"Мусофирон", bags:"Бағоҷ", bagOptions:["Ҳоло намедонам","Танҳо бағоҷи дастӣ","Бағоҷи супурданӣ лозим"], open:"Кушодан дар WhatsApp", hint:"Паём омода мешавад. Барои фиристодан дар WhatsApp «Ирсол»-ро пахш кунед.", bad:"Шаҳрҳо, санаи парвоз ва санаи бозгаштро санҷед.", step:"Чӣ тавр кор мекунад?", questions:[["Нархро чӣ тавр мефаҳмам?","Масир, сана ва шумораи мусофиронро фиристед. Мо нархи ҷорӣ ва ҷойҳои дастрасро месанҷем."],["Бағоҷ ба нарх дохил аст?","Ин аз ширкати ҳавопаймоӣ ва тариф вобаста аст. Мо пеш аз харид шартҳоро мефаҳмонем."],["Ин фармоиши тасдиқшуда аст?","Не. Ин дархост барои ҷустуҷӯи чипта аст. Нарх ва ҷойро пеш аз харид тасдиқ мекунем."]]},
 ru: { nav:"Заявка на билет", faq:"Вопросы", kicker:"АВИАКАССА • ТАДЖИКИСТАН", headline:"Авиабилет на вашу дату", intro:"Укажите маршрут и дату. Мы проверим рейсы, цену и багаж и ответим в WhatsApp.", form:"Заявка на подбор билета", directions:"Популярные направления", dirHint:"Выберите маршрут, чтобы заполнить заявку.", from:"Откуда", to:"Куда", date:"Дата вылета", back:"Обратно (необязательно)", count:"Пассажиры", bags:"Багаж", bagOptions:["Пока не знаю","Только ручная кладь","Нужен сдаваемый багаж"], open:"Открыть в WhatsApp", hint:"Откроется готовый текст. Чтобы отправить заявку, нажмите «Отправить» в WhatsApp.", bad:"Проверьте города, дату вылета и дату возвращения.", step:"Как это работает?", questions:[["Как узнать цену?","Пришлите маршрут, дату и число пассажиров. Мы проверим актуальную цену и наличие мест."],["Багаж входит в цену?","Это зависит от авиакомпании и тарифа. Подскажем условия до покупки."],["Это подтверждённая бронь?","Нет. Это запрос на подбор билета. Цену и наличие мест подтвердим до покупки."]]}
};
const leadFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdTqzQE3-ap2hNV9H6SelFMzh_qWmwrp2VeRNxjew2oJPgt3A/viewform";
const leadCopy = {
  tj: { link: "Бе WhatsApp дархост фиристед", heading: "Дархост дар сайт", detail: "Масир, сана ва рақами тамос ё Telegram-ро нависед. Ҳуҷҷат ё маълумоти корт лозим нест.", external: "Кушодани варақа дар равзанаи ҷудогона", close: "Пӯшидани варақа" },
  ru: { link: "Оставить заявку без WhatsApp", heading: "Заявка на сайте", detail: "Укажите маршрут, дату и телефон или Telegram для ответа. Документы и данные карты не нужны.", external: "Открыть форму в отдельной вкладке", close: "Свернуть форму" },
};
const routes = [{from:"Душанбе",to:"Москва",code:"DYU / MOW",tj:["Душанбе","Москва"]},{from:"Бохтар",to:"Казань",code:"KQT / KZN",tj:["Бохтар","Қазон"]},{from:"Душанбе",to:"Казань",code:"DYU / KZN",tj:["Душанбе","Қазон"]}];

export default function Home() {
  const [lang,setLang] = useState<"tj"|"ru">("tj");
  const [from,setFrom] = useState("");
  const [to,setTo] = useState("");
  const [date,setDate] = useState("");
  const [back,setBack] = useState("");
  const [people,setPeople] = useState("1");
  const [bags,setBags] = useState("0");
  const [today,setToday] = useState("");
  const [bad,setBad] = useState(false);
  const [leadOpen,setLeadOpen] = useState(false);
  const t = copy[lang];
  const lead = leadCopy[lang];

  useEffect(() => { document.documentElement.lang = lang === "tj" ? "tg" : "ru"; }, [lang]);
  useEffect(() => { setToday(localToday()); }, []);
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const u = makeQuote({from,to,date,back,people,bags,today:localToday(),source:new URLSearchParams(window.location.search).get("utm_source")});
    setBad(!u);
    if (u) window.location.assign(u);
  }
  return <main className="parvoz">
    <header className="p-header p-wrap">
      <a href="#" className="p-brand" aria-label="Parvoz Avia"><span aria-hidden="true">✈</span><b>PARVOZ <abbr>AVIA</abbr></b></a>
      <nav aria-label={lang === "tj" ? "Меню" : "Меню"}><a href="#quote">{t.nav}</a><a href="#help">{t.faq}</a></nav>
      <div className="p-langs"><button type="button" lang="tg" aria-pressed={lang==="tj"} onClick={()=>setLang("tj")}>TJ</button><button type="button" lang="ru" aria-pressed={lang==="ru"} onClick={()=>setLang("ru")}>RU</button></div>
    </header>
    <section className="p-hero p-wrap">
      <div className="p-intro">
        <div className="p-kicker">{t.kicker}</div>
        <h1>{t.headline}<span>.</span></h1><p>{t.intro}</p>
        <svg className="p-flight" aria-hidden="true" viewBox="0 0 430 115"><path d="M5 100 C110 115 106 24 216 63 S348 107 417 10" fill="none" stroke="currentColor" strokeDasharray="5 8"/><circle cx="5" cy="100" r="4" fill="currentColor"/><circle cx="417" cy="10" r="4" fill="currentColor"/></svg>
        <div className="p-geo">TAJIKISTAN <b>↔</b> RUSSIA</div>
      </div>
      <form id="quote" className="p-form" onSubmit={send}>
        <h2>{t.form}</h2>
        <div className="p-fields">
          <CityInput label={t.from} value={from} placeholder="Душанбе" lang={lang} onChange={setFrom} />
          <CityInput label={t.to} value={to} placeholder={lang==="tj"?"Қазон":"Казань"} lang={lang} onChange={setTo} />
          <label>{t.date}<input type="date" value={date} min={today||undefined} onChange={e=>{setDate(e.target.value); if(back && back<e.target.value)setBack("");}} required /></label>
          <label>{t.back}<input type="date" value={back} min={date||today||undefined} onChange={e=>setBack(e.target.value)} /></label>
          <label>{t.count}<input type="number" min="1" max="20" value={people} onChange={e=>setPeople(e.target.value)} required /></label>
          <label>{t.bags}<select value={bags} onChange={e=>setBags(e.target.value)}>{t.bagOptions.map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label>
        </div>
        {bad&&<p role="alert" className="p-error">{t.bad}</p>}
        <button className="p-submit" type="submit">{t.open} <span aria-hidden="true">↗</span></button>
        <p className="p-hint">{t.hint}</p>
        <a href="#lead-request" onClick={()=>setLeadOpen(true)} style={{display:"inline-block",marginTop:8,textDecoration:"underline"}}>{lead.link} <span aria-hidden="true">↘</span></a>
      </form>
    </section>
    <section id="lead-request" className="p-wrap p-routes" aria-labelledby="lead-title">
      <div className="p-form">
        <h2 id="lead-title">{lead.heading}</h2>
        <p className="p-hint">{lead.detail}</p>
        <button className="p-submit" type="button" aria-expanded={leadOpen} aria-controls="lead-fields" onClick={()=>setLeadOpen(!leadOpen)}>{leadOpen ? lead.close : lead.link}</button>
        <div id="lead-fields" hidden={!leadOpen}>
          {leadOpen && <iframe title={lead.heading} src={leadFormUrl+"?embedded=true"} loading="lazy" referrerPolicy="no-referrer" style={{display:"block",width:"100%",height:"min(75vh, 760px)",minHeight:470,border:0,borderRadius:12,marginTop:12}} />}
          <p className="p-hint"><a href={leadFormUrl} target="_blank" rel="noopener noreferrer" style={{textDecoration:"underline"}}>{lead.external} <span aria-hidden="true">↗</span></a></p>
        </div>
      </div>
    </section>
    <section className="p-wrap p-routes">
      <div className="p-section-head"><h2>{t.directions}</h2><p>{t.dirHint}</p></div>
      <div className="p-grid">{routes.map(r=><a href="#quote" key={r.code} onClick={()=>{setFrom(lang==="tj"?r.tj[0]:r.from);setTo(lang==="tj"?r.tj[1]:r.to);setBad(false);}}>
        <span>{r.code}</span><strong>{lang==="tj"?r.tj[0]:r.from} → {lang==="tj"?r.tj[1]:r.to}</strong><b aria-hidden="true">↗</b>
      </a>)}</div>
    </section>
    <section id="help" className="p-wrap p-faq"><h2>{t.step}</h2><div>{t.questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <footer className="p-wrap p-footer"><strong>PARVOZ AVIA</strong><div><a href={whatsApp}>WhatsApp</a><a href="https://www.instagram.com/parvoz_avia01/">Instagram</a></div></footer>
  </main>;
}
