"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { findCities, type City } from "./cities";

type Props = { label:string; value:string; placeholder:string; lang:"tj"|"ru"; onChange:(city:string)=>void };
export default function CityInput({label,value,placeholder,lang,onChange}:Props) {
  const id=useId();
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(-1);
  const cities= open ? findCities(value) : [];
  const show=cities.length>0;
  const pick=(city:City)=>{onChange(city[lang]);setActive(-1);setOpen(false);};
  const reset=()=>{setOpen(false);setActive(-1);};
  function key(e:KeyboardEvent<HTMLInputElement>) {
    if(e.nativeEvent.isComposing) return;
    if(e.key==="Escape" && show){e.preventDefault();reset();}
    else if (e.key==="ArrowDown" || e.key==="ArrowUp") {
      const list=show?cities:findCities(value);
      if(!list.length)return;
      e.preventDefault();setOpen(true);
      setActive(i=> e.key==="ArrowDown"?(i+1)%list.length:i<0?list.length-1:(i-1+list.length)%list.length);
    } else if(e.key==="Enter" && show && active>=0 && cities[active]){
      e.preventDefault();pick(cities[active]);
    }
  }
  return <div className="p-city">
    <label htmlFor={id}>{label}</label>
    <input id={id} type="text" role="combobox" aria-autocomplete="list" aria-expanded={show}
      aria-controls={show?id+"-list":undefined} aria-activedescendant={show&&active>=0?id+"-"+active:undefined}
      value={value} placeholder={placeholder} maxLength={64} autoComplete="off" required
      onChange={e=>{onChange(e.target.value);setActive(-1);setOpen(true);}}
      onFocus={()=>setOpen(true)} onBlur={reset} onKeyDown={key} />
    {show&&<ul id={id+"-list"} role="listbox" aria-label={lang==="tj"?"Шаҳрҳо":"Подсказки городов"} className="p-city-list">
      {cities.map((c,i)=><li key={c.ru} id={id+"-"+i} role="option" aria-selected={i===active}
        onMouseDown={e=>e.preventDefault()} onClick={()=>pick(c)}>{c[lang]}</li>)}
    </ul>}
  </div>;
}
