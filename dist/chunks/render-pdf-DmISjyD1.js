import{i as e,n as t,r as n}from"./schema-sfyeYpCV.js";import{pathToFileURL as r}from"node:url";import{execFile as i}from"node:child_process";import{dirname as a,join as o,resolve as s}from"node:path";import{existsSync as c,mkdirSync as l,mkdtempSync as u,readFileSync as d,readdirSync as f,rmSync as p,statSync as m,writeFileSync as ee}from"node:fs";import{promisify as h}from"node:util";import{homedir as g,tmpdir as te}from"node:os";var _=680,ne=2,v=198,y=64,b=656,re=4,x=13,ie=4,S=24,C=26,w=10,T=2,E=3,D=2,O=1,k=166,ae=188,oe=74,se=22,ce=6,A=3,le=14,ue=34,de=16,fe=12,j=`#0F2942`,M=`#0F172A`,N=`#475569`,P=`#64748B`,F=`#94A3B8`,I=`#E2E8F0`,L=`#CBD5E1`,R=`#F8FAFC`,z=`#334155`;function B(t){return e(t).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function V(t,n,r){let i=e(t).replace(/\s+/gu,` `).trim();if(i.length===0)return[``];let a=i.split(` `),o=[],s=``;for(let e of a){let t=s.length===0?e:`${s} ${e}`;if(t.length<=n)s=t;else if(s.length>0){if(o.push(s),o.length>=r){let e=o[o.length-1]??``;return o[o.length-1]=e.length>n-A?`${e.slice(0,n-A)}...`:`${e}...`,o}s=e.length>n?e.slice(0,n):e}else{if(o.push(e.slice(0,n)),o.length>=r)return o;s=``}}return s.length>0&&o.length<r&&o.push(s),o}function pe(e){let n=e.filter(e=>e.amountRaised!==null&&e.amountRaised>0&&(e.date!==void 0||e.roundLabel.length>0));if(n.length<ne)return null;let r=0,i=n.map(e=>(r+=e.amountRaised,{round:e,discrete:e.amountRaised,cumulative:r})),a=Math.max(r,1),o=592/i.length,s=Math.min(34,Math.max(14,o*.48)),c=i.length>ce,l=[];for(let e=0;e<=re;e+=1){let n=e/re,r=v-n*144,i=t(a*n);l.push(`<line x1="${y}" y1="${r.toFixed(1)}" x2="${b}" y2="${r.toFixed(1)}" stroke="${I}" stroke-width="0.8" />`,`<text x="56" y="${(r+3).toFixed(1)}" text-anchor="end" font-size="9" fill="${P}" font-variant-numeric="tabular-nums">${B(i)}</text>`)}let u=i.map((e,t)=>{let n=y+o*t+o/T,r=e.discrete/a*144,i=v-r,s=v-e.cumulative/a*144;return{round:e.round,discrete:e.discrete,cumulative:e.cumulative,cx:n,barY:i,barHeight:r,cumY:s}}),d=u.map(e=>`${e.cx.toFixed(1)},${e.cumY.toFixed(1)}`).join(` `),f=[],p=1/0;for(let e of u){f.push(`<rect x="${(e.cx-s/T).toFixed(1)}" y="${e.barY.toFixed(1)}" width="${s.toFixed(1)}" height="${e.barHeight.toFixed(1)}" fill="${F}" rx="1.5" />`);let n=e.round.roundLabel.length>le?`${e.round.roundLabel.slice(0,12)}..`:e.round.roundLabel,r=e.round.date?e.round.date.slice(0,7):``;c?f.push(`<text x="${e.cx.toFixed(1)}" y="212" text-anchor="end" font-size="8.5" fill="${N}" transform="rotate(-24 ${e.cx.toFixed(1)} 212)">${B(`${n}${r?` (${r})`:``}`)}</text>`):(f.push(`<text x="${e.cx.toFixed(1)}" y="212" text-anchor="middle" font-size="8.5" font-weight="600" fill="${M}">${B(n)}</text>`),r&&f.push(`<text x="${e.cx.toFixed(1)}" y="224" text-anchor="middle" font-size="8" fill="${P}">${B(r)}</text>`));let i=e.cumY-9;Math.abs(i-p)<de&&(i=Math.max(44,i-fe)),p=i,f.push(`<circle cx="${e.cx.toFixed(1)}" cy="${e.cumY.toFixed(1)}" r="3.5" fill="${j}" stroke="#FFFFFF" stroke-width="1.4" />`,`<text x="${e.cx.toFixed(1)}" y="${i.toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="600" fill="${j}" font-variant-numeric="tabular-nums">${B(t(e.cumulative))}</text>`)}let m=c?258:236;return[`<svg viewBox="0 0 ${_} ${m}" width="100%" role="img" aria-label="Cumulative capital raised and discrete funding progression" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:inherit;">`,`<rect x="0" y="0" width="${_}" height="${m}" fill="${R}" stroke="${I}" stroke-width="1" rx="3" />`,`<text x="14" y="20" font-size="10" font-weight="700" fill="${j}">CUMULATIVE CAPITAL &amp; ROUND PROGRESSION</text>`,`<rect x="424" y="12" width="9" height="9" fill="${F}" rx="1" />`,`<text x="437" y="20" font-size="8.5" fill="${N}">Round Amount</text>`,`<line x1="518" y1="16.5" x2="536" y2="16.5" stroke="${j}" stroke-width="2" />`,`<circle cx="527" cy="16.5" r="2.8" fill="${j}" />`,`<text x="541" y="20" font-size="8.5" fill="${N}">Cumulative Capital</text>`,...l,`<line x1="${y}" y1="${v}" x2="${b}" y2="${v}" stroke="${L}" stroke-width="1" />`,`<polyline fill="none" stroke="${j}" stroke-width="2.2" points="${d}" />`,...f,`</svg>`].join(``)}function me(e){let t=e===`HIGH`?E:e===`MEDIUM`?D:O,n=e===`HIGH`?j:e===`MEDIUM`?z:P,r=[];for(let e=0;e<E;e+=1){let i=e*25,a=e<t?n:I;r.push(`<rect x="${i}" y="2" width="22" height="8" rx="1.5" fill="${a}" />`)}return`<svg width="72" height="12" viewBox="0 0 72 12" role="img" aria-label="${B(e)} intensity" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;flex-shrink:0;">${r.join(``)}</svg>`}function he(e){if(e.length===0)return null;let t=42+e.length*32+10,n=[];return e.forEach((t,r)=>{let i=42+r*32,a=t.intensity===`HIGH`?E:t.intensity===`MEDIUM`?D:O,o=t.intensity===`HIGH`?j:t.intensity===`MEDIUM`?z:P,s=t.name.length>ue?`${t.name.slice(0,31)}...`:t.name;n.push(`<text x="14" y="${i+15}" font-size="9.5" font-weight="600" fill="${M}">${B(s)}</text>`);for(let e=0;e<E;e+=1){let t=248+e*74,r=e<a?o:I;n.push(`<rect x="${t}" y="${i+5}" width="68" height="12" rx="2" fill="${r}" />`)}let c=t.intensity===`HIGH`?`High`:t.intensity===`MEDIUM`?`Medium`:`Low`;n.push(`<text x="480" y="${i+15}" font-size="9.5" font-weight="700" fill="${o}">${B(c)}</text>`),r<e.length-1&&n.push(`<line x1="14" y1="${i+32-2}" x2="666" y2="${i+32-2}" stroke="${I}" stroke-width="0.7" />`)}),[`<svg viewBox="0 0 ${_} ${t}" width="100%" role="img" aria-label="Porter's Five Forces intensity profile" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:inherit;">`,`<rect x="0" y="0" width="${_}" height="${t}" fill="${R}" stroke="${I}" stroke-width="1" rx="3" />`,`<text x="14" y="21" font-size="10" font-weight="700" fill="${j}">FIVE FORCES INTENSITY PROFILE</text>`,`<text x="${282 .toFixed(1)}" y="21" text-anchor="middle" font-size="8.5" fill="${P}">Low</text>`,`<text x="${356 .toFixed(1)}" y="21" text-anchor="middle" font-size="8.5" fill="${P}">Medium</text>`,`<text x="${430 .toFixed(1)}" y="21" text-anchor="middle" font-size="8.5" fill="${P}">High</text>`,`<line x1="14" y1="31" x2="666" y2="31" stroke="${L}" stroke-width="0.8" />`,...n,`</svg>`].join(``)}function ge(e){let t=e.entry.map(e=>{let t=V(e.label,se,T),n=e.cell[0],r=V(n?`${n.excerpt} [${n.citationIndex}]`:``,oe,6),i=Math.max(t.length,r.length);return{labelLines:t,bodyLines:r,rowHeight:Math.max(36,i*x+16)}}),n=t.reduce((e,t)=>e+t.rowHeight,0),r=32+n+10,i=[],a=40;if(t.length>1){let e=t[t.length-1]?.rowHeight??36,r=32+n-e+20;i.push(`<line x1="${k}" y1="52" x2="${k}" y2="${r}" stroke="${L}" stroke-width="1.6" />`)}for(let e of t){let t=a+11;e.labelLines.forEach((e,t)=>{i.push(`<text x="152" y="${a+13+t*x}" text-anchor="end" font-size="9.2" font-weight="700" fill="${j}">${B(e)}</text>`)}),i.push(`<circle cx="${k}" cy="${t}" r="4.2" fill="${j}" stroke="#FFFFFF" stroke-width="1.6" />`),e.bodyLines.forEach((e,t)=>{i.push(`<text x="${ae}" y="${a+13+t*x}" font-size="9.2" fill="${M}">${B(e)}</text>`)}),a+=e.rowHeight}return[`<svg viewBox="0 0 ${_} ${r}" width="100%" role="img" aria-label="${B(e.title)}" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:inherit;">`,`<rect x="0" y="0" width="${_}" height="${r}" fill="${R}" stroke="${I}" stroke-width="1" rx="3" />`,`<text x="14" y="21" font-size="10" font-weight="700" fill="${j}">${B(e.title.toUpperCase())}</text>`,...i,`</svg>`].join(``)}function _e(e){let t=e.entry,n=(t.length<=ie?[t]:[t.slice(0,Math.ceil(t.length/T)),t.slice(Math.ceil(t.length/T))]).map(e=>{let t=Math.max(1,e.length),n=(652-S*(t-1))/t,r=Math.max(18,Math.floor((n-20)/5.4)),i=e.map(e=>{let t=V(e.label,r,T),n=e.cell[0],i=V(n?`${n.excerpt} [${n.citationIndex}]`:``,r,6);return{titleLines:t,bodyLines:i,height:28+t.length*x+i.length*x}});return{colCount:t,cardWidth:n,cards:i,rowHeight:Math.max(...i.map(e=>e.height))}}),r=32+(n.reduce((e,t)=>e+t.rowHeight,0)+(n.length>1?C:0))+16,i=[],a=38;return n.forEach((e,t)=>{if(e.cards.forEach((r,o)=>{let s=14+o*(e.cardWidth+S),c=String(t===0?o+1:(n[0]?.cards.length??0)+o+1).padStart(T,`0`);i.push(`<rect x="${s.toFixed(1)}" y="${a}" width="${e.cardWidth.toFixed(1)}" height="${e.rowHeight}" fill="#FFFFFF" stroke="${L}" stroke-width="1" rx="3" />`,`<rect x="${s.toFixed(1)}" y="${a}" width="${e.cardWidth.toFixed(1)}" height="20" fill="${j}" rx="2" />`,`<text x="${(s+w).toFixed(1)}" y="${a+13}" font-size="8.5" font-weight="700" fill="#FFFFFF">STEP ${c}</text>`);let l=a+33;for(let e of r.titleLines)i.push(`<text x="${(s+w).toFixed(1)}" y="${l}" font-size="9" font-weight="700" fill="${M}">${B(e)}</text>`),l+=x;l+=2;for(let e of r.bodyLines)i.push(`<text x="${(s+w).toFixed(1)}" y="${l}" font-size="8.5" fill="${N}">${B(e)}</text>`),l+=x;if(o<e.cards.length-1){let t=s+e.cardWidth+3,n=s+e.cardWidth+S-4,r=a+e.rowHeight/T;i.push(`<line x1="${t.toFixed(1)}" y1="${r.toFixed(1)}" x2="${n.toFixed(1)}" y2="${r.toFixed(1)}" stroke="${j}" stroke-width="1.6" />`,`<polygon points="${n.toFixed(1)},${(r-3.5).toFixed(1)} ${(n+5).toFixed(1)},${r.toFixed(1)} ${n.toFixed(1)},${(r+3.5).toFixed(1)}" fill="${j}" />`)}}),t===0&&n.length>1){let t=a+e.rowHeight,r=t+C,o=t+C/T,s=14+(e.cards.length-1)*(e.cardWidth+S)+e.cardWidth/T,c=14+(n[1]?.cardWidth??e.cardWidth)/T;i.push(`<polyline fill="none" stroke="${j}" stroke-width="1.4" points="${s.toFixed(1)},${t} ${s.toFixed(1)},${o} ${c.toFixed(1)},${o} ${c.toFixed(1)},${r-5}" />`,`<polygon points="${(c-3.5).toFixed(1)},${r-6} ${(c+3.5).toFixed(1)},${r-6} ${c.toFixed(1)},${r-1}" fill="${j}" />`)}a+=e.rowHeight+C}),[`<svg viewBox="0 0 ${_} ${r}" width="100%" role="img" aria-label="${B(e.title)}" xmlns="http://www.w3.org/2000/svg" style="display:block;font-family:inherit;">`,`<rect x="0" y="0" width="${_}" height="${r}" fill="${R}" stroke="${I}" stroke-width="1" rx="3" />`,`<text x="14" y="21" font-size="10" font-weight="700" fill="${j}">${B(e.title.toUpperCase())}</text>`,...i,`</svg>`].join(``)}function ve(e,t){return`
@page {
  size: letter;
  margin: 0.72in 0.58in 0.72in 0.58in;
  @top-left {
    content: "${e}";
    font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", "Carlito", "Noto Sans", "Liberation Sans", sans-serif;
    font-size: 7.5pt;
    font-weight: 600;
    color: #475569;
    border-bottom: 0.5pt solid #E2E8F0;
    padding-bottom: 5pt;
    margin-bottom: 8pt;
    vertical-align: bottom;
  }
  @top-right {
    content: "${t}";
    font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", "Carlito", "Noto Sans", "Liberation Sans", sans-serif;
    font-size: 7.5pt;
    color: #475569;
    border-bottom: 0.5pt solid #E2E8F0;
    padding-bottom: 5pt;
    margin-bottom: 8pt;
    vertical-align: bottom;
  }
  @bottom-left {
    content: "Institutional Company Research - Primary Disclosures and Verified Filings";
    font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", "Carlito", "Noto Sans", "Liberation Sans", sans-serif;
    font-size: 7.5pt;
    color: #64748B;
    border-top: 0.5pt solid #E2E8F0;
    padding-top: 5pt;
    vertical-align: top;
  }
  @bottom-right {
    content: "Page " counter(page) " of " counter(pages);
    font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", "Carlito", "Noto Sans", "Liberation Sans", sans-serif;
    font-size: 7.5pt;
    color: #475569;
    font-variant-numeric: tabular-nums;
    border-top: 0.5pt solid #E2E8F0;
    padding-top: 5pt;
    vertical-align: top;
  }
}
@page :first {
  @top-left { content: none; border-bottom: none; }
  @top-right { content: none; border-bottom: none; }
}
* { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  background: #FFFFFF;
  color: #0F172A;
  font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", "Carlito", "Noto Sans", "Liberation Sans", sans-serif;
  font-size: 9.5pt;
  line-height: 1.46;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.report-root { width: 100%; }
.masthead {
  border-top: 3pt solid #0F2942;
  border-bottom: 1pt solid #CBD5E1;
  padding: 10pt 0 11pt 0;
  margin-bottom: 11pt;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16pt;
  break-inside: avoid;
}
.masthead-left { flex: 1 1 auto; min-width: 0; }
.masthead-kicker {
  font-size: 7.5pt;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #0F2942;
  text-transform: uppercase;
  margin-bottom: 3pt;
}
h1.company-title {
  margin: 0;
  font-size: 20pt;
  line-height: 1.15;
  font-weight: 700;
  color: #0F172A;
  letter-spacing: -0.015em;
}
.company-subtitle { margin-top: 3pt; font-size: 9.2pt; color: #475569; }
.masthead-meta {
  flex: 0 0 210pt;
  background: #F8FAFC;
  border: 0.75pt solid #E2E8F0;
  padding: 7pt 9pt;
  font-size: 8pt;
  line-height: 1.38;
}
.meta-row { display: flex; justify-content: space-between; gap: 8pt; margin-bottom: 2pt; }
.meta-row:last-child { margin-bottom: 0; }
.meta-key { color: #64748B; font-weight: 600; white-space: nowrap; }
.meta-val { color: #0F172A; text-align: right; overflow-wrap: anywhere; }
.kpi-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(95pt, 1fr));
  border: 0.75pt solid #CBD5E1;
  background: #F8FAFC;
  margin-bottom: 12pt;
  break-inside: avoid;
}
.kpi-strip.kpi-grid-3 { grid-template-columns: repeat(3, 1fr); }
.kpi-strip.kpi-grid-3 .kpi-cell { border-bottom: 0.75pt solid #E2E8F0; }
.kpi-strip.kpi-grid-3 .kpi-cell:nth-child(3n) { border-right: none; }
.kpi-strip.kpi-grid-3 .kpi-cell:nth-last-child(-n+3) { border-bottom: none; }
.kpi-cell { padding: 7pt 9pt; border-right: 0.75pt solid #E2E8F0; }
.kpi-cell:last-child { border-right: none; }
.kpi-label {
  font-size: 7pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #475569;
  margin-bottom: 2pt;
}
.kpi-value {
  font-size: 11.5pt;
  font-weight: 700;
  color: #0F172A;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}
.kpi-note { font-size: 7.2pt; color: #64748B; margin-top: 2pt; }
.callout {
  border-left: 3pt solid #0F2942;
  background: #F8FAFC;
  border-top: 0.5pt solid #E2E8F0;
  border-right: 0.5pt solid #E2E8F0;
  border-bottom: 0.5pt solid #E2E8F0;
  padding: 8pt 11pt;
  margin: 0 0 13pt 0;
  break-inside: avoid;
}
.callout-label {
  font-size: 7.5pt;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #0F2942;
  margin-bottom: 3pt;
}
.callout p { margin: 0; color: #0F172A; font-size: 9.3pt; }
section.report-section { margin-bottom: 13pt; }
h2.section-heading {
  font-size: 12pt;
  font-weight: 700;
  color: #0F2942;
  border-bottom: 1.25pt solid #0F2942;
  padding-bottom: 3pt;
  margin: 14pt 0 7pt 0;
  letter-spacing: -0.005em;
  break-after: avoid;
  page-break-after: avoid;
}
h3.sub-heading {
  font-size: 10pt;
  font-weight: 700;
  color: #0F172A;
  margin: 10pt 0 4pt 0;
  break-after: avoid;
  page-break-after: avoid;
}
h4.minor-heading {
  font-size: 9.2pt;
  font-weight: 700;
  color: #334155;
  margin: 8pt 0 3pt 0;
  break-after: avoid;
  page-break-after: avoid;
}
p.body-para { margin: 0 0 6pt 0; text-align: left; orphans: 3; widows: 3; }
.para-label { font-weight: 700; color: #0F2942; margin-right: 4pt; }
ul.md-list, ol.md-list { margin: 2pt 0 7pt 0; padding-left: 16pt; }
ul.md-list li, ol.md-list li { margin-bottom: 2.5pt; }
pre.code-block {
  background: #F8FAFC;
  border: 0.75pt solid #E2E8F0;
  padding: 7pt 9pt;
  font-family: "Liberation Mono", "CaskaydiaMono NF", monospace;
  font-size: 8pt;
  line-height: 1.38;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  break-inside: avoid;
}
hr.md-divider { border: none; border-top: 0.75pt solid #E2E8F0; margin: 10pt 0; }
.table-wrap { margin: 6pt 0 11pt 0; }
.table-caption {
  font-size: 8pt;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 3pt;
  break-after: avoid;
}
table.ib-table { width: 100%; border-collapse: collapse; font-size: 8.4pt; line-height: 1.35; }
table.ib-table.keep-together { break-inside: avoid; }
table.ib-table.table-dense { font-size: 7.35pt; line-height: 1.28; }
table.ib-table.table-dense th, table.ib-table.table-dense td { padding: 3.5pt 4.5pt; }
table.ib-table thead { display: table-header-group; }
.epistemic-pill {
  display: inline-block;
  font-size: 6.7pt;
  font-weight: 700;
  letter-spacing: 0.02em;
  padding: 0.5pt 4pt;
  border-radius: 2pt;
  vertical-align: baseline;
  white-space: nowrap;
}
.epistemic-observed { background: #ECFDF5; color: #065F46; border: 0.5pt solid #A7F3D0; }
.epistemic-derived { background: #EFF6FF; color: #1E40AF; border: 0.5pt solid #BFDBFE; }
.epistemic-estimate { background: #FFFBEB; color: #92400E; border: 0.5pt solid #FDE68A; }
.epistemic-undisclosed { background: #F1F5F9; color: #475569; border: 0.5pt solid #CBD5E1; }
.epistemic-inference { background: #F5F3FF; color: #5B21B6; border: 0.5pt solid #DDD6FE; }
table.ib-table th {
  background: #0F2942;
  color: #FFFFFF;
  font-weight: 600;
  text-align: left;
  padding: 5pt 7pt;
  border: 0.5pt solid #0F2942;
  font-size: 8pt;
}
table.ib-table th.num, table.ib-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
table.ib-table th.center, table.ib-table td.center { text-align: center; }
table.ib-table td.nowrap { white-space: nowrap; font-variant-numeric: tabular-nums; }
.force-meter-cell { display: inline-flex; align-items: center; gap: 6pt; white-space: nowrap; font-weight: 700; color: #0F2942; }
table.ib-table td {
  padding: 4.5pt 7pt;
  border-bottom: 0.5pt solid #E2E8F0;
  vertical-align: top;
  overflow-wrap: break-word;
}
table.ib-table tbody tr:nth-child(even) td { background: #F8FAFC; }
table.ib-table tr { break-inside: avoid; }
.chart-card, .figure-card { margin: 8pt 0 12pt 0; break-inside: avoid; }
.figure-title {
  font-size: 8.2pt;
  font-weight: 700;
  color: #0F2942;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 4pt;
  break-after: avoid;
}
.metric-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120pt, 1fr));
  gap: 7pt;
  break-inside: avoid;
}
.metric-card { border: 0.75pt solid #CBD5E1; background: #F8FAFC; padding: 7pt 9pt; }
.metric-card-label { font-size: 7.5pt; font-weight: 700; color: #475569; text-transform: uppercase; }
.metric-card-value {
  font-size: 11pt;
  font-weight: 700;
  color: #0F172A;
  margin-top: 2pt;
  font-variant-numeric: tabular-nums;
}
.swot-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8pt;
  margin: 6pt 0 12pt 0;
  break-inside: avoid;
}
.swot-quadrant { border: 0.75pt solid #CBD5E1; background: #FFFFFF; }
.swot-head {
  background: #0F2942;
  color: #FFFFFF;
  font-size: 8pt;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 4.5pt 8pt;
}
.swot-head.secondary { background: #334155; }
.swot-quadrant ul { margin: 6pt 8pt 7pt 18pt; padding: 0; font-size: 8.6pt; }
.swot-quadrant li { margin-bottom: 3pt; }
sup.cite { font-size: 6.8pt; font-weight: 600; color: #0F2942; margin-left: 1pt; }
sup.cite a { color: #0F2942; text-decoration: none; }
a.inline-link { color: #0F2942; text-decoration: underline; overflow-wrap: anywhere; }
.citation-list { margin: 4pt 0 0 0; padding: 0; list-style: none; font-size: 8pt; line-height: 1.38; }
.citation-entry {
  display: flex;
  gap: 6pt;
  padding: 3.5pt 0;
  border-bottom: 0.5pt solid #E2E8F0;
  break-inside: avoid;
}
.citation-num { flex: 0 0 22pt; font-weight: 700; color: #0F2942; font-variant-numeric: tabular-nums; }
.citation-body { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; color: #334155; }
.citation-url { color: #475569; font-size: 7.6pt; }
.cite-sep { color: #94A3B8; margin: 0 3pt; }
.citation-quote { color: #475569; font-style: italic; margin-top: 1.5pt; }
`}var ye=4,be=7,xe=3,Se=5,Ce=.5,we=2,Te=/^https?:\/\/api(?:\.[^.]+)?\.aventure\.vc\/v1\/(.*)$/iu,Ee={Observed:`epistemic-observed`,Derived:`epistemic-derived`,Estimate:`epistemic-estimate`,"Not Disclosed":`epistemic-undisclosed`,"Analytical Inference":`epistemic-inference`},De={LARGE_PRIVATE:`LARGE PRIVATE COMPANY`,EMERGING_PRIVATE:`EMERGING PRIVATE COMPANY`,PUBLIC:`PUBLIC EQUITY COVERAGE`,SMALL_BUSINESS:`OPERATING BUSINESS PROFILE`,OTHER:`INSTITUTIONAL COMPANY RESEARCH`};function Oe(e){let t=Y(e.companyName),n=X(e.companyName),r=X(`Institutional Research  |  As of ${e.asOfDate}`),i=[ke(e),Ae(e.metric),je(e.executiveVerdict),...e.section.map(Me),...e.table.map(e=>W(e)),...e.figure.map(G),Pe(e.swot),Fe(e.force),Ie(e.fundraiseRound),Le(e.person),Re(e.peer),ze(e.fact),Be(e.citation)].filter(Boolean);return`<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8" />\n<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:;" />\n<title>${t} - Institutional Company Research</title>\n<style>\n${ve(n,r)}\n</style>\n</head>\n<body>\n<main class="report-root">\n${i.join(`
`)}\n</main>\n</body>\n</html>`}function H(e,t){return`<section class="report-section"><h2 class="section-heading">${e}</h2>${t}</section>`}function ke(e){let t=[[`As of Date`,e.asOfDate]];e.headquarters&&t.push([`Headquarters`,e.headquarters]),e.foundedYear!==void 0&&t.push([`Founded`,String(e.foundedYear)]),e.operatingStatus&&t.push([`Status`,e.operatingStatus]),e.website&&t.push([`Website`,e.website.replace(/^https?:\/\//u,``)]),e.preparedBy&&t.push([`Prepared By`,e.preparedBy]);let n=[e.legalName,e.ticker,e.industry,e.subtitle].filter(e=>typeof e==`string`&&e.length>0),r=n.length?`<div class="company-subtitle">${Y(n.join(`  |  `))}</div>`:``,i=t.map(([e,t])=>`<div class="meta-row"><span class="meta-key">${Y(e)}</span><span class="meta-val">${Y(t)}</span></div>`).join(``);return`<header class="masthead"><div class="masthead-left"><div class="masthead-kicker">${Y(De[e.archetype])}</div><h1 class="company-title">${Y(e.companyName)}</h1>${r}</div><div class="masthead-meta">${i}</div></header>`}function Ae(e){return e.length===0?``:`<div class="kpi-strip${e.length>Se?` kpi-grid-3`:``}">${e.map(e=>{let t=[e.note,e.period].filter(Boolean).join(` - `);return`<div class="kpi-cell"><div class="kpi-label">${Y(e.label)}</div><div class="kpi-value">${Y(e.value)}</div>${t?`<div class="kpi-note">${Y(t)}</div>`:``}</div>`}).join(``)}</div>`}function je(e){return e?`<div class="callout"><div class="callout-label">Executive Verdict</div><p>${q(e)}</p></div>`:``}function Me(e){if(e.paragraph.length===0&&e.block.length===0&&e.table.length===0&&e.figure.length===0)return``;let t=[`<h2 class="section-heading">${Y(e.title)}</h2>`];for(let n of e.paragraph){let e=K(n.citationIndex),r=n.label?`<span class="para-label">${Y(n.label)}:</span>`:``;t.push(`<p class="body-para">${r}${q(n.text)}${e}</p>`)}for(let n of e.block)t.push(Ne(n));for(let n of e.table)t.push(W(n));for(let n of e.figure)t.push(G(n));return`<section class="report-section">${t.join(`
`)}</section>`}function Ne(e){switch(e.kind){case`heading`:return e.level<=xe?`<h3 class="sub-heading">${q(e.text)}</h3>`:`<h4 class="minor-heading">${q(e.text)}</h4>`;case`paragraph`:return`<p class="body-para">${q(e.text)}</p>`;case`blockquote`:return`<div class="callout">${e.label?`<div class="callout-label">${Y(e.label)}</div>`:``}<p>${q(e.text)}</p></div>`;case`list`:return U(e.ordered,e.entry);case`table`:return W(e,e.alignment);case`code`:return`<pre class="code-block"><code>${Y(e.code)}</code></pre>`;case`divider`:return`<hr class="md-divider" />`;default:return e}}function U(e,t){let n=e?`ol`:`ul`;return`<${n} class="md-list">${t.map(t=>`<li>${q(t.text)}${t.nested.length>0?U(e,t.nested):``}</li>`).join(``)}</${n}>`}function W(e,t){let n=[];for(let r=0;r<e.header.length;r+=1){let i=t?.[r];if(i&&i!==`left`){n.push(i);continue}let a=e.row.map(e=>e[r]??``).filter(e=>e.length>0&&e!==`-`);if(a.length===0){n.push(`left`);continue}let o=a.filter(He).length;n.push(o/a.length>=Ce?`right`:`left`)}let r=e.row.length<=ye?` keep-together`:``,i=e.header.length>=be?` table-dense`:``,a=e.header.map((e,t)=>`<th class="${J(n[t])}">${q(e)}</th>`).join(``),o=e.row.map(t=>{let r=[];for(let i=0;i<e.header.length;i+=1){let e=t[i]??``,a=[J(n[i]),Ue(e)?`nowrap`:``].filter(Boolean).join(` `);r.push(`<td${a?` class="${a}"`:``}>${q(e)}</td>`)}return`<tr>${r.join(``)}</tr>`}).join(``);return`<div class="table-wrap">${e.caption?`<div class="table-caption">${Y(e.caption)}</div>`:``}<table class="ib-table${r}${i}"><thead><tr>${a}</tr></thead><tbody>${o}</tbody></table></div>`}function G(e){switch(e.type){case`TIMELINE`:return`<div class="figure-card">${ge(e)}</div>`;case`FLOW`:return`<div class="figure-card">${_e(e)}</div>`;case`METRIC`:return`<div class="figure-card"><div class="figure-title">${Y(e.title)}</div><div class="metric-grid">${e.entry.map(e=>{let t=e.cell[0];return`<div class="metric-card"><div class="metric-card-label">${Y(e.label)}</div><div class="metric-card-value">${Y(t?.excerpt??`-`)}${t?K([t.citationIndex]):``}</div></div>`}).join(``)}</div></div>`;case`COMPARISON`:{let t=[`Subject`,...e.column],n=e.entry.map(e=>[e.label,...e.cell.map(e=>`${e.excerpt} [${e.citationIndex}]`)]);return W({caption:e.title,header:t,row:n})}default:return``}}function Pe(e){return e?H(`SWOT Analysis`,`<div class="swot-grid">${[[`Strengths`,!1,e.strength],[`Weaknesses`,!0,e.weakness],[`Opportunities`,!1,e.opportunity],[`Threats`,!0,e.threat]].map(([e,t,n])=>{let r=n.length>0?n.map(e=>`<li>${q(e)}</li>`).join(``):`<li>No material items disclosed.</li>`;return`<div class="swot-quadrant"><div class="swot-head${t?` secondary`:``}">${Y(e)}</div><ul>${r}</ul></div>`}).join(``)}</div>`):``}function Fe(e){if(e.length===0)return``;let t=he(e),r=e.map(e=>{let t=new Set(n(e.rationale)),r=e.citationIndex.filter(e=>!t.has(e));return`<tr><td><strong>${Y(e.name)}</strong></td><td><div class="force-meter-cell">${me(e.intensity)}<span>${Y(e.intensity)}</span></div></td><td>${q(e.rationale)}${K(r)}</td></tr>`}).join(``);return H(`Porter's Five Forces Assessment`,`${t?`<div class="chart-card">${t}</div>`:``}<table class="ib-table keep-together"><thead><tr><th>Competitive Force</th><th>Intensity</th><th>Key Structural Drivers</th></tr></thead><tbody>${r}</tbody></table>`)}function Ie(e){if(e.length===0)return``;let n=pe(e),r=W({header:[`Round`,`Date`,`Amount Raised`,`Post-Money Val.`,`Instrument`,`Lead & Participating Investors`],row:[...e].toReversed().map(e=>[`${e.roundLabel}${e.citationIndex===void 0?``:` [${e.citationIndex}]`}`,e.date??`-`,e.amountRaised===null?`Undisclosed`:`${t(e.amountRaised)} ${e.currency}`,e.valuationPostMoney===null?`-`:t(e.valuationPostMoney),e.instrument??`-`,e.investorSummary])},[`left`,`left`,`right`,`right`,`left`,`left`]);return H(`Capitalization &amp; Funding History`,`${n?`<div class="chart-card">${n}</div>`:``}${r}`)}function Le(e){return e.length===0?``:H(`Key Leadership &amp; Governance`,W({header:[`Executive / Director`,`Role`,`Function / Seniority`,`Tenure`],row:e.map(e=>[e.name,e.title??`-`,[e.department,e.seniority].filter(Boolean).join(` / `)||`-`,e.tenure??(e.isCurrent?`Current`:`Former`)])}))}function Re(e){return e.length===0?``:H(`Comparable Peer Set`,W({header:[`Company`,`Headquarters`,`Sector`,`Stage`,`Total Raised`,`Match Origin`],row:e.map(e=>[e.name,e.headquarters??`-`,e.industry??`-`,e.stage??`-`,e.totalRaisedUsd===null?`-`:t(e.totalRaisedUsd),e.score===void 0?e.origin:`${e.origin} (${e.score.toFixed(we)})`])},[`left`,`left`,`left`,`left`,`right`,`right`]))}function ze(e){return e.length===0?``:H(`Reported Operating &amp; Financial Facts`,W({header:[`Metric`,`Value`,`As Of`,`Basis / Scope`],row:e.map(e=>[`${e.name}${e.citationIndex===void 0?``:` [${e.citationIndex}]`}`,e.value,e.asOfDate??`-`,e.scope??`-`])},[`left`,`right`,`left`,`left`]))}function Be(e){return e.length===0?``:H(`Sources &amp; Citations`,`<ol class="citation-list">${e.map(e=>{let t=e.url?Ve(e.url):void 0,n=t?/^https?:\/\//iu.test(t)?`<a class="inline-link citation-url" href="${Y(t)}">${Y(t)}</a>`:`<span class="citation-url">${Y(t)}</span>`:``,r=e.title?`<strong>${Y(e.title)}</strong>`:``,i=e.title&&n?`<span class="cite-sep">-</span>`:``,a=e.publishedAt?` <span class="citation-url">(${Y(e.publishedAt)})</span>`:``,o=e.quote&&e.quote!==e.title&&e.quote!==e.url?`<div class="citation-quote">${q(e.quote)}</div>`:``;return`<li class="citation-entry" id="cite-${e.index}"><span class="citation-num">[${e.index}]</span><div class="citation-body">${r}${i}${n}${a}${o}</div></li>`}).join(``)}</ol>`)}function Ve(e){let t=Te.exec(e.trim());if(t===null)return e;let n=(t[1]??``).replace(/\/+$/u,``);return n?`aVenture Structured Endpoint (${n})`:`aVenture Structured Record`}function K(e){return e.length===0?``:e.map(e=>`<sup class="cite"><a href="#cite-${e}">[${e}]</a></sup>`).join(``)}function q(e){let t=[],n=Y(e).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/gu,(e,n,r)=>!n||!r?e:(t.push(`<a class="inline-link" href="${r}">${n}</a>`),`\u0000L${t.length-1}\u0000`));n=n.replace(/`?\[(Observed|Derived|Estimate|Not Disclosed|Analytical Inference)\]`?/gu,(e,t)=>{let n=Ee[t];return n?`<span class="epistemic-pill ${n}">${t}</span>`:e}),n=n.replace(/`([^`]+)`/gu,`<code>$1</code>`).replace(/\*\*\*([^*]+)\*\*\*/gu,`<strong><em>$1</em></strong>`).replace(/\*\*([^*]+)\*\*/gu,`<strong>$1</strong>`).replace(/(^|[\s(])\*([^*]+)\*(?=[\s.,;:!?)]|$)/gu,`$1<em>$2</em>`).replace(/(?<!\])\[(\d+(?:\s*,\s*\d+)*)\](?!\()/gu,e=>K(e.slice(1,-1).split(`,`).map(e=>Number.parseInt(e.trim(),10)).filter(Number.isInteger)));for(let e=0;e<t.length;e+=1)n=n.replaceAll(`\u0000L${e}\u0000`,t[e]??``);return n}var He=e=>/^\s*[-+$~<>]?\s*\d[\d,.]*(?:%|x|X|[KMBT]|k|m|b)?(?:\s+[A-Z]{3})?(?:\s*\([^)]+\))?\s*$/u.test(e.trim()),Ue=e=>/^\d{4}-\d{2}(?:-\d{2})?(?:\s*-\s*(?:\d{4}-\d{2}(?:-\d{2})?|Present|\?))?$/u.test(e.trim()),J=e=>e===`right`?`num`:e===`center`?`center`:``;function Y(t){return e(t).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function X(t){return e(t).replaceAll(`\\`,`\\\\`).replaceAll(`"`,`\\"`).replaceAll(`<`,`\\00003c`).replaceAll(`>`,`\\00003e`).replaceAll(/[\r\n\f]/gu,` `)}var Z=h(i),Q=6e4,We=5e3,Ge=/No usable sandbox|SUID sandbox|zygote_host/iu;async function Ke(e,t){let n=Oe(e),r=s(t.outPdfPath),i=t.outHtmlPath?s(t.outHtmlPath):void 0;l(a(r),{recursive:!0}),i&&l(a(i),{recursive:!0});let d=Je(t.chromeBin),f=i?void 0:u(o(te(),`aventure-report-pdf-`)),h=i??o(f??te(),`report.html`);try{if(ee(h,n,`utf8`),await qe(d,r,h),!c(r))throw Error(`Chromium completed without writing PDF at ${r}`);let e=m(r);if(e.size===0)throw Error(`Chromium wrote an empty PDF at ${r}`);let t=await Ze(r);return{pdfPath:r,...i?{htmlPath:i}:{},byteLength:e.size,...t===void 0?{}:{pageCount:t}}}finally{f!==void 0&&p(f,{recursive:!0,force:!0})}}async function qe(e,t,n){let i=[`--headless`,`--disable-gpu`,`--no-pdf-header-footer`,`--print-to-pdf=${t}`,r(n).href];try{await Z(e,i,{timeout:Q})}catch(t){let n=typeof t==`object`&&t&&`stderr`in t?Reflect.get(t,`stderr`):void 0,r=typeof n==`string`?n:Buffer.isBuffer(n)?n.toString(`utf8`):``,a=`${t instanceof Error?t.message:String(t)}\n${r}`;if(process.platform===`linux`&&Ge.test(a)){await Z(e,[...i,`--no-sandbox`],{timeout:Q});return}throw t}}function Je(e){if(e){let t=s(e);if(c(t))return t;throw Error(`Specified Chromium binary does not exist: ${t}`)}let t=process.env.PLAYWRIGHT_BROWSERS_PATH?.trim(),n=process.env.XDG_CACHE_HOME?.trim(),r=[...new Set([t&&t!==`0`?t:void 0,n?o(n,`ms-playwright`):void 0,o(g(),`.cache`,`ms-playwright`),o(g(),`Library`,`Caches`,`ms-playwright`)].filter(e=>!!e))];for(let e of r){let t=Ye(e);if(t!==void 0)return t}for(let e of[`chromium`,`chromium-browser`,`google-chrome`,`chrome`]){let t=Xe(e);if(t!==void 0)return t}let i=`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`;if(c(i))return i;throw Error(`No headless Chromium binary found. Install Playwright chromium_headless_shell or ensure Chromium is on PATH.`)}function Ye(e){if(!c(e))return;let t=f(e,{withFileTypes:!0}).filter(e=>e.isDirectory()),n=t.filter(e=>e.name.startsWith(`chromium_headless_shell-`)).toSorted((e,t)=>$(t.name)-$(e.name));for(let t of n){let n=[o(e,t.name,`chrome-headless-shell-linux64`,`chrome-headless-shell`),o(e,t.name,`chrome-headless-shell-mac-arm64`,`chrome-headless-shell`),o(e,t.name,`chrome-headless-shell-mac-x64`,`chrome-headless-shell`)];for(let e of n)if(c(e))return e}let r=t.filter(e=>e.name.startsWith(`chromium-`)).toSorted((e,t)=>$(t.name)-$(e.name));for(let t of r){let n=[o(e,t.name,`chrome-linux`,`chrome`),o(e,t.name,`chrome-mac-arm64`,`Google Chrome for Testing.app`,`Contents`,`MacOS`,`Google Chrome for Testing`),o(e,t.name,`chrome-mac`,`Chromium.app`,`Contents`,`MacOS`,`Chromium`)];for(let e of n)if(c(e))return e}}function $(e){let t=/-(\d+)$/u.exec(e);return t?Number.parseInt(t[1]??`0`,10):0}function Xe(e){let t=process.env.PATH??``;for(let n of t.split(`:`)){if(!n)continue;let t=o(n,e);if(c(t))return t}for(let t of[`/usr/bin`,`/usr/sbin`,`/usr/local/bin`,`/opt/homebrew/bin`]){let n=o(t,e);if(c(n))return n}}async function Ze(e){let t=Xe(`pdfinfo`);if(t!==void 0)try{let{stdout:n}=await Z(t,[e],{timeout:We}),r=/^Pages:\s*(\d+)/mu.exec(n);if(r){let e=Number.parseInt(r[1]??``,10);if(Number.isInteger(e)&&e>0)return e}}catch{}try{let t=d(e,`latin1`).match(/\/Type\s*\/Page(?!s)\b/gu);return t&&t.length>0?t.length:void 0}catch{return}}export{Ke as renderNormalizedCompanyResearchPdf};