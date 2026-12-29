import{F as g,C as h,h as p}from"./index-BWBtd4oF.js";import{f,c as m,r as b}from"./dashboardModel-CJUrKOJi.js";import"./vendor-fluent-BLkFd0er.js";import"./vendor-xlsx-CpftmuTb.js";import"./vendor-i18n-ClpGDzxP.js";function z(r,n="Workbook"){let t=`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${a(n)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Calibri, sans-serif; background: #f3f2f1; }
    .sheet-container { margin: 20px; }
    .sheet-title { font-size: 16pt; font-weight: bold; color: #107c41; margin-bottom: 8px; }
    table { border-collapse: collapse; background: white; }
    th, td { border: 1px solid #d1d1d1; padding: 4px 8px; text-align: left; font-size: 11pt; min-width: 80px; }
    th { background: #f3f2f1; font-weight: 600; color: #616161; }
    .row-header { background: #f3f2f1; font-weight: 600; color: #616161; width: 40px; text-align: center; }
    .col-header { background: #f3f2f1; font-weight: 600; color: #616161; text-align: center; }
    .number { text-align: right; }
    .currency { text-align: right; color: #107c41; }
    .percent { text-align: right; }
    tr:nth-child(even) { background: #fafafa; }
  </style>
</head>
<body>
`;for(const e of r){t+=`<div class="sheet-container">
`,t+=`  <div class="sheet-title">${a(e.name)}</div>
`,t+=`  <table>
`,t+=`    <tr>
`,t+=`      <th class="row-header"></th>
`;for(let o=0;o<26;o++)t+=`      <th class="col-header">${h(o)}</th>
`;t+=`    </tr>
`;for(let o=0;o<100;o++){t+=`    <tr>
`,t+=`      <th class="row-header">${o+1}</th>
`;for(let l=0;l<26;l++){const d=p(o,l),i=e.cells[d],s=(i==null?void 0:i.displayValue)??(i==null?void 0:i.value)??"",c=(i==null?void 0:i.format)||"general";t+=`      <td ${(typeof s=="number"||c==="currency"||c==="percent"?"number":"left")==="number"?'class="number"':""}>${a(String(s))}</td>
`}t+=`    </tr>
`}t+=`  </table>
`,t+=`</div>
`}return t+=`</body>
</html>`,g(t,"text/html",`${n}.html`)}function u(r,n){const t=r.tiles.map(e=>{const o=` tile-${a(String(e.id))}`;if(e.kind==="kpi"){const d=f(m(n,e.range,e.aggregation??"sum"),e.format);return`<div class="tile kpi${o}" style="grid-column: span ${e.colSpan}">
  <div class="tile-title">${a(e.title)}</div>
  <div class="tile-value">${a(d)}</div>
  <div class="tile-range">${a(e.range)}</div>
</div>`}const l=b(e,r.sheetId,n,520,240);return`<div class="tile chart${o}" style="grid-column: span ${e.colSpan}">
  <div class="tile-title">${a(e.title)}</div>
  ${l}
</div>`}).join(`
`);return`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${a(r.title)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Calibri, sans-serif; background: #f3f2f1; padding: 24px; }
    h1 { font-size: 18pt; color: #107c41; margin-bottom: 16px; }
    .dashboard-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
    .tile { background: #fff; border: 1px solid #d1d1d1; border-radius: 6px; padding: 12px; min-height: 120px; }
    .tile-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.4px; color: #616161; margin-bottom: 4px; }
    .tile-value { font-size: 26pt; font-weight: 600; color: #242424; }
    .tile-range { font-size: 10px; color: #616161; margin-top: 8px; }
    .tile svg { max-width: 100%; height: auto; }
    @media print { body { background: #fff; padding: 0; } .tile { break-inside: avoid; } }
  </style>
</head>
<body>
  <h1>${a(r.title)}</h1>
  <div class="dashboard-grid">
${t}
  </div>
</body>
</html>`}function C(r,n){const t=u(r,n),e=r.title.replace(/[\\/:*?"<>|]/g,"_")||"Dashboard";return g(t,"text/html",`${e}.html`)}function a(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}export{u as buildDashboardHtml,C as exportDashboardToHtml,z as exportToHtml};
