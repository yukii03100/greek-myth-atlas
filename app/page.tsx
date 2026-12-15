"use client";
import { useEffect } from "react";
export default function Home(){
  useEffect(()=>{const vendor=document.createElement("script"),parallax=document.createElement("script"),script=document.createElement("script");vendor.src="/vendor/interact.min.js";parallax.src="/vendor/parallax.min.js";script.type="module";script.src="/app.js?v=105";vendor.onload=()=>document.body.appendChild(parallax);parallax.onload=()=>document.body.appendChild(script);document.body.appendChild(vendor);return()=>{vendor.remove();parallax.remove();script.remove()}},[]);
  return <><header><a className="brand" href="#">希臘神話圖鑑</a><nav aria-label="主選單"><a href="#">角色介紹</a><a href="#timeline">時間線</a><a href="#relations">關係線</a><a href="#sources">資料來源</a><a href="#studio">我流角色互動</a><a href="#wardrobe">服裝參考</a><a className="guide-link" href="#guide">赫米斯導覽</a></nav></header><main id="app"><p>載入圖鑑中…</p></main><footer>希臘神話圖鑑</footer></>
}
