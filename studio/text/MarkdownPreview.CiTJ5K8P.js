const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./mermaid.core.BeJe62TE.js","./vendor-editor.B6UOiSmK.js","./vendor-editor.CbyJr_c_.css","./index.D4n8rFVU.js","./vendor-core.C0ct0auQ.js","./vendor-utils.D3dQyaZm.js","./index.DKz-jW5e.css"])))=>i.map(i=>d[i]);
import{_ as T,a as u}from"./vendor-editor.B6UOiSmK.js";import{B as y,y as z,C as I,D as B,F as K,A as t,I as P,G as M,d as V,H as F,K as q}from"./index.D4n8rFVU.js";import"./vendor-core.C0ct0auQ.js";import"./vendor-utils.D3dQyaZm.js";const b=new Map,G=100;function X(n){let s=0;const e=String(n||"");for(let o=0;o<e.length;o++)s=Math.imul(31,s)+e.charCodeAt(o)|0;return`${e.length}:${s}`}function U(n){return b.get(n)}function W(n,s){if(b.set(n,s),b.size>G){const e=b.keys().next().value;b.delete(e)}}function J(n,s){const e=y(n,{}),o=s.split("/").pop().replace(/\.[^.]+$/,"")||"Document",h=`
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${o}</title>
    <style>
        body {font-family: ui-serif, Georgia, serif; line-height: 1.6; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #24292e; background: #fff;}
        h1, h2, h3, h4, h5, h6 {color: #1e1b1f; margin-top: 2rem; margin-bottom: 1rem;}
        h1 {font-size: 2rem; border-bottom: 1px solid #e1e4e8; padding-bottom: .3rem;}
        code {background: #f6f8fa; border-radius: 3px; padding: 0.2em 0.4em;}
        pre {background: #f6f8fa; padding: 1rem; border-radius: 5px; overflow-x: auto;}
        table {border-collapse: collapse; width: 100%; margin: 1.5rem 0;}
        th, td {border: 1px solid #d1d5db; padding: 0.5rem; text-align: left;}
        th {background: #fafafa;}
        a {color: #056684; text-decoration: none;}
        a:hover {text-decoration: underline;}
        ul, ol {margin: 0; padding-left: 2rem;}
        li {margin-bottom: 0.5rem;}
        hr {border: none; border-top: 1px solid #e5e5e5; margin: 2rem 0;}
    </style>
</head>
<body>
    ${e}
</body>
</html>`;return[new Blob([h],{type:"text/html;charset=utf-8"}),"text/html",`${o}.html`]}function Q(n,s){const e=y(n,{}),o=s.split("/").pop().replace(/\.[^.]+$/,"")||"Document",h=`
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>${o}</title>
    <style>
        @media print {
            body {font-family: ui-serif, Georgia, serif; line-height: 1.6; color: #24292e; background: #fff;}
            a {text-decoration: underline; color: #1e1b1f;}
            pre, code {background: #f6f8fa; padding: 2px 4px; border-radius: 3px;}
            table {border-collapse: collapse; width: 100%; margin: 1rem 0;}
            th, td {border: 1px solid #d1d5db; padding: 4px; font-size: 85%;}
            h1, h2, h3, h4, h5, h6 {page-break-after: avoid; color: #1e1b1f;}
            h1 {font-size: 1.8rem; margin-top: 1rem; margin-bottom: 0.5rem; border-bottom: 1px solid #e5e5e5; page-break-after: avoid;}
            ul, ol {margin: 0; padding-left: 2rem; page-break-inside: avoid;}
            li {margin-bottom: 0.5rem; page-break-inside: avoid;}
            hr {border: none; border-top: 1px solid #e5e5e5; margin: 2rem 0; page-break-after: avoid;}
            img {max-width: 100%; height: auto; page-break-after: avoid;}
        }
        body {font-family: ui-serif, Georgia, serif; line-height: 1.6; color: #24292e; background: #fff;}
    </style>
</head>
<body>
    ${e}
    <script>
        window.print()
        setTimeout(() => { window.close() }, 500)
    <\/script>
</body>
</html>`;return[new Blob([h],{type:"text/html;charset=utf-8"}),"text/html",`${o}.pdf`]}async function Y(n,s){try{await T(()=>import("./docxExport.Ch9kYXFn.js"),[],import.meta.url);const e=s.split("/").pop().replace(/\.[^.]+$/,"")||"Document",h=y(n,{addHeadingIds:!0}).replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ");return[new Blob([h],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}),"application/vnd.openxmlformats-officedocument.wordprocessingml.document",`${e}.docx`]}catch{const e=y(n,{});return[new Blob([e],{type:"text/html"}),"text/html",`${s.split("/").pop().replace(/\.[^.]+$/,"")}.html`]}}const Z=150;function $(){const n=F();if(n)return n.state.doc.toString();const s=q()?.getModel();return s?s.getValue():null}function ne({onClose:n}){const{workspace:s,activePath:e}=z(),{settings:o,updateSettings:h}=I(),[p,E]=u.useState(""),[R,A]=u.useState(0),[C,_]=u.useState(!1),[S,L]=u.useState(!1);u.useEffect(()=>{L(!1)},[e]);const x=u.useRef(null),g=u.useRef(!1),v=u.useMemo(()=>!!e&&B(e)==="markdown",[e]);u.useEffect(()=>{const r=d=>{d.detail?.path===e&&A(l=>l+1)};return window.addEventListener("textstudio:word-count",r),()=>window.removeEventListener("textstudio:word-count",r)},[e]),u.useEffect(()=>{if(!s||!e||!v){E("");return}let r=!1;_(!0);const d=setTimeout(()=>{const l=$();(l!==null?Promise.resolve(l):s.readFile(e)).then(async a=>{if(r)return;const m=await K(a,{katex:o.markdownPreviewKatex!==!1,mermaid:o.markdownPreviewMermaid!==!1,blockRemote:!S});r||(E(m),_(!1))}).catch(()=>{r||(E('<p class="md-error">Could not read file</p>'),_(!1))})},Z);return()=>{r=!0,clearTimeout(d)}},[s,e,v,R,o.markdownPreviewKatex,o.markdownPreviewMermaid,S]),u.useEffect(()=>{if(!o.markdownPreviewMermaid||!p)return;const r=x.current;if(!r)return;let d=!1;return(async()=>{const l=[...r.querySelectorAll("code.language-mermaid")];if(l.length===0)return;let c;try{c=(await T(async()=>{const{default:a}=await import("./mermaid.core.BeJe62TE.js").then(m=>m.bo);return{default:a}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url)).default,c.initialize({startOnLoad:!1,theme:document.documentElement.dataset.theme==="light"?"neutral":"dark",securityLevel:"strict"})}catch{return}for(let a=0;a<l.length;a++){if(d)return;const m=l[a],w=m.textContent||"",i=X(w),f=U(i);try{const N=f||await c.render(`md-mermaid-${a}-${i.replace(/[^a-z0-9]/gi,"")}`,w);f||W(i,N),holder.innerHTML=N,m.parentElement?.replaceWith(holder)}catch{}}})(),()=>{d=!0}},[p,o.markdownPreviewMermaid]),u.useEffect(()=>{if(!o.markdownPreviewKatex||!p)return;const r=x.current;if(!r)return;let d=!1;return(async()=>{const l=[...r.querySelectorAll("code.language-math")];if(l.length!==0)try{const c=(await T(async()=>{const{default:a}=await import("./katex.HP8lGamR.js");return{default:a}},[],import.meta.url)).default;for(let a=0;a<l.length;a++){if(d)return;const m=l[a],w=m.textContent||"";try{const i=c.renderToString(w,{throwOnError:!1});m.parentElement.innerHTML=i}catch{m.parentElement.innerHTML="(math — KaTeX not available or error)"}}}catch{}})(),()=>{d=!0}},[p,o.markdownPreviewKatex]);const j=async r=>{if(!e)return;const d=s;let l="";try{l=await d.readFile(e)}catch{l=$()||""}try{let c,a;r==="html"?[c,,a]=J(l,e):r==="pdf"?[c,,a]=Q(l,e):r==="docx"&&([c,,a]=Y(l,e)),c&&(V(c,a),notify({type:"success",message:`Exported as ${r.toUpperCase()}`}))}catch(c){notify({type:"error",message:"Export failed: "+(c.message||c)})}};if(u.useEffect(()=>{if(!o.markdownPreviewScrollSync||!v)return;const r=x.current;if(!r)return;const d=i=>{const f=i.scrollHeight-i.clientHeight;return f>0?i.scrollTop/f:0},l=(i,f)=>{i.scrollTop=f*(i.scrollHeight-i.clientHeight)},c=i=>{const f=document.querySelector(".cm-scroller");if(f){l(f,i);return}const k=document.querySelector(".monaco-editor")?.__monacoEditor;if(k){const O=k.getLayoutInfo?.().height||0;k.setScrollTop(i*Math.max(0,k.getScrollHeight()-O))}},a=()=>{g.current||(g.current=!0,c(d(r)),setTimeout(()=>{g.current=!1},0))},m=[...document.querySelectorAll(".cm-scroller, .monaco-scrollable-element")],w=i=>{g.current||(g.current=!0,l(r,d(i.currentTarget)),setTimeout(()=>{g.current=!1},0))};return r.addEventListener("scroll",a,{passive:!0}),m.forEach(i=>i.addEventListener("scroll",w,{passive:!0})),()=>{r.removeEventListener("scroll",a),m.forEach(i=>i.removeEventListener("scroll",w))}},[v,o.markdownPreviewScrollSync,p,C]),!e)return t.jsxs("div",{className:"markdown-preview",children:[t.jsxs("div",{className:"markdown-preview-header",children:[t.jsx("span",{className:"markdown-preview-title",children:"Preview"}),n&&t.jsx("button",{className:"markdown-preview-close",onClick:n,"aria-label":"Close preview",children:"×"})]}),t.jsx("div",{className:"markdown-body",children:t.jsx("p",{className:"md-hint",children:"No file open"})})]});if(!v)return t.jsxs("div",{className:"markdown-preview",children:[t.jsxs("div",{className:"markdown-preview-header",children:[t.jsx("span",{className:"markdown-preview-title",children:"Preview"}),n&&t.jsx("button",{className:"markdown-preview-close",onClick:n,"aria-label":"Close preview",children:"×"})]}),t.jsx("div",{className:"markdown-body",children:t.jsx("p",{className:"md-hint",children:"Open a Markdown file to preview it"})})]});const H=o.markdownPreviewTheme||"auto",D=H==="auto"?document.documentElement.dataset.theme==="light"?"light":"dark":H;return t.jsxs("div",{className:`markdown-preview preview-theme-${D}`,children:[t.jsxs("div",{className:"markdown-preview-header",children:[t.jsxs("span",{className:"markdown-preview-title",children:["Preview: ",e.split("/").pop()]}),t.jsxs("div",{className:"md-export-toolbar",children:[t.jsxs("button",{className:"md-export-btn",title:"Export HTML",onClick:()=>j("html"),children:[t.jsx(P,{name:"download",size:12})," HTML"]}),t.jsxs("button",{className:"md-export-btn",title:"Export PDF",onClick:()=>j("pdf"),children:[t.jsx(P,{name:"save",size:12})," PDF"]}),t.jsxs("button",{className:"md-export-btn",title:"Export DOCX",onClick:()=>j("docx"),children:[t.jsx(P,{name:"format-docx",size:12})," DOCX"]})]}),t.jsxs("label",{className:"md-sync-toggle",title:"Sync scrolling between editor and preview",children:[t.jsx("input",{type:"checkbox",checked:o.markdownPreviewScrollSync!==!1,onChange:r=>h({markdownPreviewScrollSync:r.target.checked})}),"Sync"]}),n&&t.jsx("button",{className:"markdown-preview-close",onClick:n,"aria-label":"Close preview",children:"×"})]}),C&&t.jsx("div",{className:"markdown-preview-loading",children:"Rendering…"}),!S&&M(p)>0&&t.jsxs("div",{className:"md-remote-banner",role:"status",children:[M(p)," remote image",M(p)===1?"":"s"," blocked for privacy."," ",t.jsx("button",{className:"md-export-btn",onClick:()=>L(!0),children:"Load once"})]}),t.jsx("div",{className:"markdown-body",ref:x,dangerouslySetInnerHTML:{__html:p}})]})}export{ne as default};
