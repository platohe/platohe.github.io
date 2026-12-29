const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-B6om8fDf.js","./index-L6epKyyE.js","./index-DqVKiJDG.css"])))=>i.map(i=>d[i]);
import{aq as X,ar as Y,at as ee,j as e,r as h,aB as te,D as re,aC as ae,m as oe}from"./index-L6epKyyE.js";const ne="layout";function L(t){return`./fonts/${t}`}const se=`
@font-face {
  font-family: 'Noto Sans';
  src: url('${L("NotoSans-Regular.ttf")}') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Noto Sans';
  src: url('${L("NotoSans-Bold.ttf")}') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Noto Sans';
  src: url('${L("NotoSans-Italic.ttf")}') format('truetype');
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
`;function E(t){return String(Y.sanitize(String(t??""),ee))}function $(t){return!!(t&&t.trim())}function ie(t={}){const{paperSize:s="a4",orientation:c="portrait",margins:o="1in",printColorAdjust:u=!0,embedFonts:x=!0,headerHtml:m="",footerHtml:l=""}=t,d=$(m)?"@top-center { content: element(nexusHeader); }":"",i=$(l)?"@bottom-center { content: element(nexusFooter); }":'@bottom-center { content: "Page " counter(page) " of " counter(pages); }';return`
@page {
  size: ${s} ${c};
  margin: ${o};
  ${d}
  ${i}
}

.nexus-paged-header {
  position: running(nexusHeader);
  font-family: 'Calibri', 'Aptos', 'Noto Sans', sans-serif;
  font-size: 9pt;
  color: #555;
}

.nexus-paged-footer {
  position: running(nexusFooter);
  font-family: 'Calibri', 'Aptos', 'Noto Sans', sans-serif;
  font-size: 9pt;
  color: #555;
}

.nexus-paged-content {
  font-family: 'Calibri', 'Aptos', 'Noto Sans', sans-serif;
  font-size: 11pt;
  line-height: 1.5;
  color: #222;
}

.nexus-paged-content img {
  max-width: 100%;
  height: auto;
}

.nexus-paged-content table {
  max-width: 100%;
}

${u?`
* {
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}
`:""}

${x?se:""}
`}function le(t){const s=$(t.headerHtml)?`<div class="nexus-paged-header">${E(t.headerHtml||"")}</div>`:"",c=$(t.footerHtml)?`<div class="nexus-paged-footer">${E(t.footerHtml||"")}</div>`:"",o=E(t.html);return`${s}<div class="nexus-paged-content">${o}</div>${c}`}function de(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const ce=`
html, body { margin: 0; padding: 0; background: #fff; }
.pagedjs_pages { display: block; }
.pagedjs_page {
  margin: 0 auto !important;
  box-shadow: none !important;
  border: 0 !important;
  background: #fff;
  break-after: page;
  page-break-after: always;
}
.pagedjs_page:last-child { break-after: auto; page-break-after: auto; }
@media print {
  html, body { background: #fff; }
  .pagedjs_page { box-shadow: none !important; }
}
`;function pe(t){if(!t)return"";const s=t.querySelector(".pagedjs_pages");if(!s)return"";const c=s.cloneNode(!0);return c.querySelectorAll("script").forEach(o=>o.remove()),c.querySelectorAll("*").forEach(o=>{for(const u of Array.from(o.attributes))/^on/i.test(u.name)&&o.removeAttribute(u.name)}),c.outerHTML}function ue(t){return t?Array.from(t.querySelectorAll("style[data-pagedjs-inserted-styles]")).map(s=>s.textContent||"").filter(Boolean).join(`
`):""}function fe(t){return`<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${de(t.title||"Document")}</title>
<style>${t.css||""}</style>
<style>${ce}</style>
</head>
<body>${t.pagesHtml||""}</body>
</html>`}function ge(t,s={}){var w;if(!t)return!1;const c=pe(t);if(!c)return!1;const o=t.ownerDocument||null,u=(o==null?void 0:o.defaultView)||null;if(!o||!u||!o.body)return!1;const x=ue(o),m=fe({pagesHtml:c,css:`${x}
${s.css||""}`.trim(),title:s.title}),l=o.createElement("iframe");l.setAttribute("aria-hidden","true"),l.tabIndex=-1,l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;",o.body.appendChild(l);const d=l.contentWindow,i=l.contentDocument||(d==null?void 0:d.document);if(!d||!i)return l.remove(),!1;let g;const r=()=>{if(g!==void 0){try{u.clearTimeout(g)}catch{}g=void 0}l.isConnected&&l.remove()};try{i.open(),i.write(m),i.close()}catch{return r(),!1}return(w=d.addEventListener)==null||w.call(d,"afterprint",r,{once:!0}),g=u.setTimeout(r,6e4),u.setTimeout(()=>{try{d.focus(),d.print()}catch{r()}},100),!0}async function me(){const t=await X(()=>import("./index-B6om8fDf.js"),__vite__mapDeps([0,1,2]),import.meta.url);if(!t||typeof t.Previewer!="function")throw new Error("Paged.js Previewer is not available.");return t.Previewer}async function he(t){const{container:s,contentHtml:c,css:o,headerHtml:u="",footerHtml:x="",loadPreviewer:m=me}=t;s.innerHTML="";const l=await m(),d=new l,i=le({html:c,headerHtml:u,footerHtml:x});return await d.preview(i,[{"nexus-paged-preview.css":o}],s),d}function I(t){var s,c,o,u;try{(c=(s=t==null?void 0:t.chunker)==null?void 0:s.destroy)==null||c.call(s)}catch{}try{(u=(o=t==null?void 0:t.polisher)==null?void 0:o.destroy)==null||u.call(o)}catch{}}const xe=oe({overlay:{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:2e3,display:"flex",alignItems:"center",justifyContent:"center"},previewWindow:{width:"min(1100px, 96vw)",height:"min(92vh, 96vh)",background:"var(--bg-surface)",borderRadius:"var(--radius-xl)",boxShadow:"var(--shadow-xl)",overflow:"hidden",display:"flex",flexDirection:"column"},header:{padding:"12px 20px",borderBottom:"1px solid var(--border-color)",display:"flex",justifyContent:"space-between",alignItems:"center",background:"var(--bg-elevated)",flexWrap:"wrap",gap:"12px"},title:{fontWeight:600,fontSize:"14px",color:"var(--text-primary)"},actions:{display:"flex",gap:"8px",alignItems:"center"},btn:{padding:"6px 14px",borderRadius:"var(--radius-sm)",border:"none",fontSize:"12px",fontWeight:600,cursor:"pointer",background:"var(--brand-gradient)",color:"white",":hover":{opacity:.9}},btnSecondary:{padding:"6px 14px",borderRadius:"var(--radius-sm)",border:"1px solid var(--border-color)",background:"transparent",fontSize:"12px",cursor:"pointer",color:"var(--text-secondary)",":hover":{background:"var(--bg-hover)"}},settingsBtn:{padding:"6px",borderRadius:"var(--radius-sm)",border:"1px solid var(--border-color)",background:"transparent",cursor:"pointer",color:"var(--text-secondary)",display:"flex",alignItems:"center",justifyContent:"center",":hover":{background:"var(--bg-hover)"}},contentArea:{flex:1,overflow:"auto",padding:"24px",background:"var(--bg-app)"},page:{width:"100%",maxWidth:"816px",minHeight:"1056px",margin:"0 auto 24px",padding:"96px 72px",boxShadow:"0 4px 24px rgba(0,0,0,0.12)",border:"1px solid var(--border-color)",background:"white",fontFamily:"'Calibri', 'Aptos', sans-serif",fontSize:"11pt",lineHeight:"1.5",color:"#222",position:"relative",boxSizing:"border-box"},pageHeader:{position:"absolute",top:"24px",left:"72px",right:"72px",height:"48px",borderBottom:"1px dashed transparent",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"9pt",color:"var(--text-tertiary)",pointerEvents:"none"},pageFooter:{position:"absolute",bottom:"24px",left:"72px",right:"72px",height:"48px",borderTop:"1px dashed transparent",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"9pt",color:"var(--text-tertiary)",pointerEvents:"none"},settingsPanel:{position:"absolute",top:"56px",right:"16px",width:"280px",background:"var(--bg-surface)",border:"1px solid var(--border-color)",borderRadius:"var(--radius-md)",boxShadow:"var(--shadow-lg)",padding:"16px",zIndex:100},settingRow:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--border-color)"},settingLabel:{fontSize:"12px",color:"var(--text-secondary)"},select:{padding:"4px 8px",borderRadius:"var(--radius-sm)",border:"1px solid var(--border-color)",background:"var(--bg-surface)",color:"var(--text-primary)",fontSize:"12px",fontFamily:"var(--font-sans)"},checkboxRow:{display:"flex",alignItems:"center",gap:"8px",padding:"8px 0",fontSize:"12px",color:"var(--text-primary)"},modeSwitch:{display:"flex",alignItems:"center",gap:"2px",padding:"2px",border:"1px solid var(--border-color)",borderRadius:"var(--radius-sm)",background:"var(--bg-surface)"},modeBtn:{padding:"4px 10px",borderRadius:"var(--radius-sm)",border:"none",background:"transparent",color:"var(--text-secondary)",fontSize:"12px",fontWeight:600,cursor:"pointer"},modeBtnActive:{padding:"4px 10px",borderRadius:"var(--radius-sm)",border:"none",background:"var(--brand-gradient)",color:"white",fontSize:"12px",fontWeight:600,cursor:"pointer"},notice:{maxWidth:"816px",margin:"0 auto 16px",padding:"10px 14px",borderRadius:"var(--radius-sm)",border:"1px solid var(--border-color)",background:"var(--bg-surface)",color:"var(--text-primary)",fontSize:"12px"}}),M="./",be=`
@font-face {
  font-family: 'Noto Sans';
  src: url('${M}fonts/NotoSans-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Noto Sans';
  src: url('${M}fonts/NotoSans-Bold.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Noto Sans';
  src: url('${M}fonts/NotoSans-Italic.ttf') format('truetype');
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
`;function we(t){return t.isOpen?e.jsx(ve,{...t}):null}function ve({isOpen:t,onClose:s,contentHtml:c,title:o="Document",pageCount:u=1,onPrint:x,paperSize:m="a4",orientation:l="portrait",margins:d="1in",sections:i=[],pages:g}){var B,F,D,O;const r=xe(),[w,G]=h.useState(!1),[j,V]=h.useState(!0),[S,U]=h.useState(!0),[v,T]=h.useState(ne),[Z,k]=h.useState(!1),[N,R]=h.useState(null),H=h.useRef(null),C=h.useRef(null),y=h.useMemo(()=>{let a=794,p=1123;m==="letter"?(a=816,p=1056):m==="legal"&&(a=816,p=1344),l==="landscape"&&([a,p]=[p,a]);const f={"0.5in":48,"0.75in":72,"1in":96,"1.5in":144,"2in":192}[d]||96;return{width:a,height:p,margin:f}},[m,l,d]),J=h.useMemo(()=>{if(g&&g.length>0)return g.map((p,n)=>{var f;return{pageNum:n+1,total:p.totalPages||g.length,html:p.contentHtml,headerHtml:p.headerHtml||((f=i[0])==null?void 0:f.headerHtml)||"",footerHtml:p.footerHtml||""}});if(!i.length)return Array.from({length:Math.max(1,u||1)},(p,n)=>{var f,b;return{pageNum:n+1,total:Math.max(1,u||1),html:c,headerHtml:((f=i[0])==null?void 0:f.headerHtml)||"",footerHtml:((b=i[0])==null?void 0:b.footerHtml)||""}});const a=Math.max(1,u||1);return Array.from({length:a},(p,n)=>{var f,b,W,q;return{pageNum:n+1,total:a,html:c,headerHtml:((f=i[n%i.length])==null?void 0:f.headerHtml)||((b=i[0])==null?void 0:b.headerHtml)||"",footerHtml:((W=i[n%i.length])==null?void 0:W.footerHtml)||((q=i[0])==null?void 0:q.footerHtml)||""}})},[g,c,u,i]),K=h.useMemo(()=>{const{width:a,height:p,margin:n}=y,f=l==="landscape";return`
      @page {
        size: ${m} ${l};
        margin: ${d};
        @top-center { content: element(header); }
        @bottom-center { content: element(footer); }
      }
      
      @page :first {
        @top-center { content: element(headerFirst); }
        @bottom-center { content: element(footerFirst); }
      }
      
      @page :left {
        @top-center { content: element(headerLeft); }
        @bottom-center { content: element(footerLeft); }
      }
      
      @page :right {
        @top-center { content: element(headerRight); }
        @bottom-center { content: element(footerRight); }
      }
      
      .print-page {
        width: ${f?p:a}px;
        min-height: ${f?a:p}px;
        margin: 0 auto 24px;
        padding: ${n}px;
        box-shadow: 0 4px 24px rgba(0,0,0,0.12);
        border: 1px solid var(--border-color);
        background: white;
        font-family: 'Calibri', 'Aptos', sans-serif;
        font-size: 11pt;
        line-height: 1.5;
        color: #222;
        position: relative;
        box-sizing: border-box;
        page-break-after: always;
      }
      
      .print-page:last-child {
        page-break-after: auto;
      }
      
      .page-header, .page-footer {
        position: absolute;
        left: ${n}px;
        right: ${n}px;
        height: 48px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 9pt;
        color: var(--text-tertiary);
        pointer-events: none;
        font-family: 'Calibri', 'Aptos', sans-serif;
      }
      
      .page-header { top: ${n/2}px; border-bottom: 1px dashed transparent; }
      .page-footer { bottom: ${n/2}px; border-top: 1px dashed transparent; }
      
      .print-content {
        min-height: calc(100% - 96px);
      }

      .nexus-paged-preview-surface {
        width: 100%;
      }

      .nexus-paged-preview-surface .pagedjs_pages {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
      }

      .nexus-paged-preview-surface .pagedjs_page {
        background: white;
        box-shadow: 0 4px 24px rgba(0,0,0,0.12);
        border: 1px solid var(--border-color);
      }
      
      ${j?`
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      `:""}
      
      ${S?be:""}
      
      /* Page-specific headers/footers for different first/odd/even */
      @media print {
        .no-print { display: none !important; }
        .print-page { page-break-after: always; }
        .print-page:last-child { page-break-after: auto; }
      }
    `},[m,l,d,j,S]),P=((B=g==null?void 0:g[0])==null?void 0:B.headerHtml)||((F=i[0])==null?void 0:F.headerHtml)||"",_=((D=g==null?void 0:g[0])==null?void 0:D.footerHtml)||((O=i[0])==null?void 0:O.footerHtml)||"",A=h.useMemo(()=>ie({paperSize:m,orientation:l,margins:d,printColorAdjust:j,embedFonts:S,headerHtml:P,footerHtml:_}),[m,l,d,j,S,P,_]);h.useEffect(()=>{if(!t||v!=="paged"){k(!1),R(null);return}const a=H.current;if(!a)return;let p=!1,n=null;return k(!0),R(null),(async()=>{try{if(n=await he({container:a,contentHtml:c,css:A,headerHtml:P,footerHtml:_}),p){I(n),n=null,a.innerHTML="";return}C.current=n,k(!1)}catch{if(p)return;I(n),n=null,C.current=null,a.innerHTML="",k(!1),R("Paginated preview is not available here. Showing the standard pages instead.")}})(),()=>{p=!0,I(n),C.current===n&&(C.current=null),a.innerHTML=""}},[t,v,c,A,P,_]);const Q=()=>{setTimeout(()=>{if(v==="paged"&&!N&&H.current&&ge(H.current,{title:o,css:A})){x==null||x();return}window.print(),x==null||x()},100)},z=J.map(({pageNum:a,total:p,html:n,headerHtml:f,footerHtml:b})=>e.jsxs("div",{className:"print-page",children:[e.jsx("div",{className:"page-header",style:{position:"absolute",top:y.margin/2,left:y.margin,right:y.margin,borderBottom:f?"1px solid var(--border-color)":"1px dashed transparent",height:f?"48px":"0",overflow:"hidden"},children:f&&e.jsx("span",{dangerouslySetInnerHTML:{__html:f}})}),e.jsx("div",{className:"print-content",children:e.jsx("div",{dangerouslySetInnerHTML:{__html:n},style:{width:"100%",height:"100%",color:"inherit"}})}),e.jsxs("div",{className:"page-footer",style:{position:"absolute",bottom:y.margin/2,left:y.margin,right:y.margin,borderTop:b?"1px solid var(--border-color)":"1px dashed transparent",height:b?"48px":"0",overflow:"hidden"},children:[b&&e.jsx("span",{dangerouslySetInnerHTML:{__html:b}}),!b&&e.jsxs("span",{style:{textAlign:"center",width:"100%"},children:["Page ",a," of ",p]})]})]},a));return e.jsxs("div",{className:r.overlay,onClick:s,children:[e.jsx("style",{dangerouslySetInnerHTML:{__html:K}}),e.jsxs("div",{className:r.previewWindow,onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:r.header,children:[e.jsxs("span",{className:r.title,children:["Print Preview — ",o]}),e.jsxs("div",{className:r.actions,children:[e.jsxs("div",{className:r.modeSwitch,role:"group","aria-label":"Preview mode",children:[e.jsx("button",{type:"button",className:v==="layout"?r.modeBtnActive:r.modeBtn,"aria-pressed":v==="layout",onClick:()=>T("layout"),children:"Layout pages"}),e.jsx("button",{type:"button",className:v==="paged"?r.modeBtnActive:r.modeBtn,"aria-pressed":v==="paged",onClick:()=>T("paged"),children:"Paginated (Paged.js)"})]}),e.jsx("button",{className:r.settingsBtn,onClick:()=>G(!w),title:"Print settings",children:e.jsx(te,{})}),e.jsxs("button",{className:r.btnSecondary,onClick:s,title:"Close print preview",children:[e.jsx(re,{})," Close"]}),e.jsxs("button",{className:r.btn,onClick:Q,title:"Print document",children:[e.jsx(ae,{})," Print"]})]})]}),w&&e.jsxs("div",{className:r.settingsPanel,children:[e.jsx("div",{style:{fontWeight:600,marginBottom:"12px",color:"var(--text-primary)"},children:"Print Settings"}),e.jsxs("div",{className:r.settingRow,children:[e.jsx("span",{className:r.settingLabel,children:"Paper Size"}),e.jsxs("select",{className:r.select,value:m,onChange:a=>{},children:[e.jsx("option",{value:"a4",children:"A4"}),e.jsx("option",{value:"letter",children:"Letter"}),e.jsx("option",{value:"legal",children:"Legal"})]})]}),e.jsxs("div",{className:r.settingRow,children:[e.jsx("span",{className:r.settingLabel,children:"Orientation"}),e.jsxs("select",{className:r.select,value:l,onChange:a=>{},children:[e.jsx("option",{value:"portrait",children:"Portrait"}),e.jsx("option",{value:"landscape",children:"Landscape"})]})]}),e.jsxs("div",{className:r.settingRow,children:[e.jsx("span",{className:r.settingLabel,children:"Margins"}),e.jsxs("select",{className:r.select,value:d,onChange:a=>{},children:[e.jsx("option",{value:"0.5in",children:"0.5 in (Narrow)"}),e.jsx("option",{value:"1in",children:"1 in (Normal)"}),e.jsx("option",{value:"1.5in",children:"1.5 in (Wide)"}),e.jsx("option",{value:"2in",children:"2 in"})]})]}),e.jsxs("div",{className:r.checkboxRow,children:[e.jsx("input",{type:"checkbox",checked:j,onChange:a=>V(a.target.checked)}),e.jsx("span",{children:"Print background graphics"})]}),e.jsxs("div",{className:r.checkboxRow,children:[e.jsx("input",{type:"checkbox",checked:S,onChange:a=>U(a.target.checked)}),e.jsx("span",{children:"Embed fonts (Calibri/Aptos)"})]}),e.jsxs("div",{className:r.checkboxRow,children:[e.jsx("input",{type:"checkbox",checked:!!i.length,onChange:()=>{},disabled:!0}),e.jsx("span",{children:"Per-section headers/footers"})]})]}),e.jsx("div",{className:r.contentArea,style:{background:"#f0f0f0"},children:v==="paged"?e.jsxs(e.Fragment,{children:[Z&&e.jsx("div",{className:r.notice,role:"status",children:"Laying out pages with Paged.js…"}),N&&e.jsx("div",{className:r.notice,role:"alert",children:N}),e.jsx("div",{ref:H,className:"nexus-paged-preview-surface","data-testid":"paged-preview-surface","aria-label":"Paginated print preview",hidden:!!N}),N?z:null]}):z})]})]})}export{we as PrintPreview};
