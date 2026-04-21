import { useEffect, useState } from "react";

export default function useDebounce(value:any, delay:number){
  const [debounced,setDebounced]=useState(value);

  useEffect(()=>{
    const t=setTimeout(()=>setDebounced(value),delay);
    return ()=>clearTimeout(t);
  },[value]);

  return debounced;
}