import{d as l}from"./index-CqFktBAd.js";import"./fluent-vendor-DtEUWKyn.js";import"./pptxgenjs-DK-fpu-Y.js";import"./jszip-CaqyTq6Q.js";import"./chart-vendor-BYT9cCfO.js";const m=1500;function u(o){const r=(Array.isArray(o)?o:[]).map(t=>({text:String(t&&t.text||"").trim(),start:Number(t&&t.start)||0,end:Number(t&&t.end)||0})).filter(t=>t.text);if(r.length===0)return[];const n=Math.min(...r.map(t=>t.start));return r.map(t=>{const e=Math.max(0,t.start-n);let a=t.end-n;return a<=e&&(a=e+m),{start:e,end:a,text:t.text}})}function i(o,r){const n=Math.max(0,Math.round(o)),t=Math.floor(n/36e5),e=Math.floor(n%36e5/6e4),a=Math.floor(n%6e4/1e3),c=n%1e3,s=(f,p=2)=>String(f).padStart(p,"0");return`${s(t)}:${s(e)}:${s(a)}${r}${s(c,3)}`}function d(o){const r=u(o);return r.length===0?"":`WEBVTT

${r.map((t,e)=>`${e+1}
${i(t.start,".")} --> ${i(t.end,".")}
${t.text}
`).join(`
`)}`}function $(o){const r=u(o);return r.length===0?"":r.map((n,t)=>`${t+1}
${i(n.start,",")} --> ${i(n.end,",")}
${n.text}
`).join(`
`)}function S(o,r="presentation",n="vtt"){const t=n==="srt",e=t?$(o):d(o);if(!e)return!1;const a=new Blob([e],{type:t?"application/x-subrip":"text/vtt;charset=utf-8"});return l(a,`${r||"presentation"}.${t?"srt":"vtt"}`,a.type,{revokeDelay:2e3}),!0}export{S as downloadCaptions,$ as toSrt,d as toVtt};
