const ne=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u2018\u2019']/g,"").replace(/[‹›[\]]/g,"");export const wordsOf=s=>ne(s).replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean);const Q=new Set("uhm um uh eh ehm hmm okay ok".split(" ")),oe=new Set("a an the and or but if then so than that this these those is are was were be been being am art to of in on for with as at by from into over under about not no nor too very can could should would will shall may might must just only also even still yet him his her hers them their theirs you your yours ye thee thou thy thine we our ours i me my mine he she they it its us do does did doth done has have had hath hast unto upon who whom whose which what when where there here all any every some such one own out up down let because through him himself themselves yourselves yourself ourselves myself himself get got give gives now how why way ways thing things say says said saith saying tell told come comes came go goes went put make makes made take takes took see saw look people person man men somebody someone anybody anyone everybody everyone nobody whoever whosoever like want us more most much many than again always never ever after before while until".split(" ")),T=`eternal everlasting forever evermore
worry anxious careful care anxiety worried worries cares anxieties troubled trouble troubles
fear afraid dismayed scared fearful
strength strengthen strengtheneth strengthens strong mighty
need want lack needs
perish die dies died dead death perished dying
child children kids son sons
wife wives
gift present gifts
free freely
wage wages pay payment
sin sins sinned sinners iniquities iniquity transgressions transgression sinner wrong evil unrighteousness
forgive forgiven forgiveness pardon
cleanse clean purify pure washed cleansed
righteous righteousness just right
kingdom reign
persuaded sure certain confident assurance assured confidence substance
understanding understand insight
trust rely depend lean believe believes believed believeth faith
holy sacred hallowed sanctify
remember memory
wound wounded pierced
heal healed heals healing
stripe stripes wounds
burden burdens heavy laden loads load grievous burdensome burdened
tired weary labour labor labouring exhausted
rest peace
lamp light
path road
feet foot
wing wings
eagle eagles
wait hope waiting waits hoped
nation nations gentiles
disciple disciples followers teach teaching taught instruct doctrine train training
baptise baptizing baptized baptism baptize baptised baptising
temple dwelling
spirit ghost
live dwell dwells dwelleth lives living dwelling lived
wipe
tear tears
sorrow mourning crying cry grief
pain suffering
new renew
create created creation creature
grace favour favor
work works deeds worketh
knock knocking
door
hear hears heard listen
voice
eat sup dine
patient patience longsuffering suffereth endurance
kind kindness gentle
envy envieth jealous
boast boasts vaunteth vaunt boasting proud puffed
obey obedience
command commandment commandments commands
keep keeps kept keeping guard
scripture scriptures word
inspired inspiration breathed
useful profitable
correct correction correcting
tithe tithes tenth
storehouse
food meat bread
test prove
resist
devil satan
flee run away
heaven heavens sky firmament
declare tell declares proclaim shows show sheweth expounds commendeth commends
hand hands handywork handiwork
glory
soft gentle
anger wrath angry
harsh grievous
stir
old
depart leave turn departeth
saint saints
refuge shelter
help helper aid helping
present
gather gathered together
name
cloud clouds
eye eyes
house household family home
save saved saves salvation
heart hearts
plan plans thoughts
future end expected latter
seek first
add added given
loved love loves loveth charity
give gave gives given giving giveth
father
truth true
shepherd pastor
valley
shadow
earth ground
begin beginning
god gods
lord yahweh jehovah
jesus christ messiah
pray prayer prayers praying supplication supplications
thank thanks thanksgiving thankful grateful
request requests ask asks asked asking petition
good
together
purpose
confess confesses
short
power able
comfort comforted comforter`.split(`
`).map(s=>s.trim().split(" ")),W=s=>{if(s.length<=4)return s;for(const[g,u]of[["ings",7],["ing",6],["eth",6],["est",6],["ies",6],["ed",5],["es",6],["ly",6],["s",5]])if(s.length>=u&&s.endsWith(g)&&!(g==="s"&&s.endsWith("ss")))return g==="ies"?s.slice(0,-3)+"y":s.slice(0,-g.length).replace(/([bdgmnprt])\1$/,"$1");return s},O=new Map;T.forEach(s=>s.forEach(g=>{O.has(g)||O.set(g,s[0])})),T.forEach(s=>s.forEach(g=>{const u=W(g);O.has(u)||O.set(u,s[0])}));const X=new Map;function Y(s){let g=X.get(s);return g===void 0&&(g=oe.has(s)?"":O.get(s)||O.get(W(s))||W(s).replace(/e$/,""),X.set(s,g)),g}const Z=()=>new Promise(s=>setTimeout(s,0));export async function buildIndex(s,{known:g=new Set}={}){const u=[],$=new Map,S=new Map,F=new Map,C=(e,o)=>{let d=e.get(o);return d===void 0&&(d=e.size,e.set(o,d)),d},M=[],x=[];for(let e=1;e<=66;e++){for(let o=0;o<s.length;o++)M[o]=M[o]||[],x[o]=x[o]||[],(await s[o].book(e)||[]).forEach((f,l)=>(f||[]).forEach((i,r)=>{const t=wordsOf(i);if(!t.length)return;const k=e+"/"+(l+1)+"/"+(r+1);let p=$.get(k);p===void 0&&(p=u.length,$.set(k,p),u.push({b:e,c:l+1,v:r+1})),M[o][p]=Uint32Array.from(t,c=>C(S,c)),x[o][p]=Uint32Array.from(new Set(t.map(Y).filter(Boolean)),c=>C(F,c))}));typeof document<"u"&&await Z()}const j=u.length,N=(e,o)=>{const d=new Uint32Array(o),f=new Int32Array(o).fill(-1);for(let l=0;l<j;l++)e.forEach(i=>{const r=i[l];if(r)for(let t=0;t<r.length;t++)f[r[t]]!==l&&(f[r[t]]=l,d[r[t]]++)});return d},R=(e,o,d)=>{const f=new Map;for(let l=0;l<j;l++){const i=e[l];if(i){for(const r of new Set(i))if(o[r]<=d){let t=f.get(r);t||f.set(r,t=[]),t.push(l)}}}return f},q=N(M,S.size),D=N(x,F.size),I=Float32Array.from(q,e=>Math.log(j/Math.max(1,e))),U=Float32Array.from(D,e=>Math.log(j/Math.max(1,e))),G=M.map(e=>R(e,q,900)),_=x.map(e=>R(e,D,2600)),A=Uint8Array.from(u,e=>g.has(e.b+"/"+e.c+"/"+e.v)?1:0);typeof document<"u"&&await Z();const L=(e,o)=>{let d=0;return e.forEach(f=>{d+=o[f]}),d},P=(e,o)=>Object.assign({b:u[e].b,c:u[e].c,v1:u[e].v,v2:u[e].v},o);function ee(e,{minWords:o=6}={}){const d=wordsOf(e).filter(t=>!Q.has(t));if(d.length<o)return null;const f=new Set(d.map(t=>S.get(t)).filter(t=>t!==void 0));let l=0;new Set(d).forEach(t=>{S.has(t)||(l+=7)});const i=L(f,I)+l;let r=null;return M.forEach((t,k)=>{const p=new Map;f.forEach(c=>(G[k].get(c)||[]).forEach(n=>p.set(n,(p.get(n)||0)+I[c]))),[...p].sort((c,n)=>n[1]-c[1]).slice(0,40).forEach(([c])=>{for(let n=c-1;n<=c;n++)for(let m=1;m<=2;m++){if(n<0||n+m<=c||n+m>j||m===1&&n!==c||m===2&&(u[n].b!==u[n+1].b||u[n].c!==u[n+1].c||!t[n]||!t[n+1]))continue;const w=new Set(t[n]);m===2&&t[n+1].forEach(E=>w.add(E));let a=0,v=0;f.forEach(E=>{w.has(E)&&(a+=I[E],v++)});const b=a/i,h=a/L(w,I);if(!(b>=.72&&h>=.55||b>=.88&&h>=.3&&v>=7))continue;const y=.65*b+.35*h+A[n]*.01;(!r||y>r.score)&&(r=P(n,{v2:u[n+m-1].v,score:y,bible:s[k].id}))}})}),r}function te(e,{limit:o=3,min:d=LIMITS.min,lead:f=LIMITS.lead,few:l=!1}={}){const i=[...new Set(wordsOf(e).filter(a=>!Q.has(a)).map(Y).filter(Boolean))];if(i.length<(l?1:3))return{list:[],sure:!1};const r=i.map(a=>F.get(a)).filter(a=>a!==void 0),t=new Set(r),k=L(t,U)+(i.length-r.length)*6,p=new Map;x.forEach((a,v)=>{const b=new Map;t.forEach(h=>(_[v].get(h)||[]).forEach(y=>b.set(y,(b.get(y)||0)+U[h]))),[...b].sort((h,y)=>y[1]-h[1]).slice(0,l?4e3:80).forEach(([h])=>{const y=a[h];let E=0,K=0,V=0;for(let z=0;z<y.length;z++)V+=U[y[z]],t.has(y[z])&&(E+=U[y[z]],K++);if(l?!A[h]:K<3)return;const B=E/k,H=E/V,J=2*B*H/(B+H)*.6+B*.25+Math.min(1,E/22)*.15+A[h]*.08;J>(p.get(h)||0)&&p.set(h,J)})});const c=[...p].sort((a,v)=>v[1]-a[1]).slice(0,Math.max(o,6)).map(([a,v])=>P(a,{score:v,known:!!A[a]})),n=c[0],m=c.find(a=>n&&!(a.b===n.b&&a.c===n.c&&Math.abs(a.v1-n.v1)<=2)),w=!!n&&n.score>=d&&(n.score-(m?m.score:0)>=f||n.score>=LIMITS.clear);return{list:c.slice(0,o),sure:w}}function se(e,o=6){const d=wordsOf(e),f=d.map(i=>S.has(i)?S.get(i):-1),l=[];for(let i=0;i+o<=f.length;){let r=null;const t=f.slice(i,i+o);t.includes(-1)||M.forEach((k,p)=>{const c=t.reduce((w,a)=>q[a]<q[w]?a:w,t[0]),n=t.indexOf(c),m=G[p].get(c);m&&m.forEach(w=>{const a=k[w];for(let v=a.indexOf(c);v>=0;v=a.indexOf(c,v+1)){const b=v-n;if(b<0)continue;let h=0;for(;i+h<f.length&&b+h<a.length&&f[i+h]===a[b+h];)h++;h>=o&&(!r||h>r.words||h===r.words&&A[w]>r.known)&&(r=P(w,{from:i,to:i+h,words:h,known:A[w],bible:s[p].id}))}})}),r?(l.push(r),i=r.to):i++}return l}return{quote:ee,meaning:te,runs:se,verses:j}}export const LIMITS={min:.55,lead:.05,clear:.75};
