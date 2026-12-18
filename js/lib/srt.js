function g(s){const t=/^(\d+):(\d\d):(\d\d)[.,](\d{1,3})$/.exec(String(s).trim());return t?((i,n)=>String(i).padStart(n,"0"))(t[1],2)+":"+t[2]+":"+t[3]+"."+(t[4]+"00").slice(0,3):null}export function assToVtt(s){const t=String(s||"").replace(/\r/g,"").split(`
`);let o=null,i=!1;const n=[];for(const e of t){if(/^\s*\[/.test(e)){i=/^\s*\[events\]/i.test(e);continue}if(!i)continue;const r=/^Format:\s*(.*)$/i.exec(e);if(r){o=r[1].split(",").map(c=>c.trim().toLowerCase());continue}const a=/^Dialogue:\s*(.*)$/i.exec(e);if(!a)continue;const l=o||["layer","start","end","style","name","marginl","marginr","marginv","effect","text"],p=a[1].split(","),x=l.indexOf("text"),d=c=>p[l.indexOf(c)],f=p.slice(x).join(",").replace(/\{[^}]*\}/g,"").replace(/\\N/g,`
`).replace(/\\n/g,`
`).replace(/\\h/g," ").replace(/&/g,"&amp;").replace(/</g,"&lt;").trim(),u=g(d("start")),m=g(d("end"));u&&m&&f&&n.push([u,m,f])}return n.sort((e,r)=>e[0]<r[0]?-1:e[0]>r[0]?1:0),`WEBVTT

`+n.map(e=>e[0]+" --> "+e[1]+`
`+e[2]).join(`

`)+`
`}export const looksAss=s=>/^\s*\[script info\]/im.test(s)||/^\s*\[events\]/im.test(s)&&/^Dialogue:/m.test(s);export function srtToVtt(s){const t=String(s||"").replace(/^\uFEFF/,"").replace(/\r/g,"").trim();return/^WEBVTT/.test(t)?t:looksAss(t)?assToVtt(t):`WEBVTT

`+t.split(/\n\s*\n/).map(i=>{const n=i.split(`
`);return/^\d+$/.test(n[0].trim())&&n.shift(),n[0]&&(n[0]=n[0].replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g,"$1.$2")),n.join(`
`)}).join(`

`)+`
`}
