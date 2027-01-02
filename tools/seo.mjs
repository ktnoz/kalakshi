// index.html-ის ივენთების სიიდან აწყობს გვერდებს Google-ისთვის: თითო ივენთი, თითო ადგილი, კატეგორიები, sitemap.
// გაშვება: node tools/seo.mjs   (ივენთების სიის ყოველი განახლების შემდეგ)
import fs from 'node:fs';import {dirname} from 'node:path';import READ from './read.mjs';import vm from 'node:vm';
const SITE='https://kalakshi.ge',ROOT=new URL('../',import.meta.url).pathname,rd=f=>fs.readFileSync(ROOT+f,'utf8');
const SRC={ka:'index.html',en:'en/index.html'};
function data(f){const s=rd(f),a=s.indexOf("const T='https://tkt.ge"),b=s.indexOf('const SP=',a);if(a<0||b<0)throw Error(f+': ივენთების სია ვერ ვიპოვე');
return JSON.parse(vm.runInNewContext(s.slice(a,b)+';JSON.stringify(E.map(e=>({...e,hn:e.h>=0?HD[e.h]:""})))',{console},{timeout:5000}))}
const D={ka:data(SRC.ka),en:data(SRC.en)};
if(D.ka.length<10||D.ka.length!=D.en.length)throw Error('სია ცარიელია ან ქართული და ინგლისური არ ემთხვევა');
const now=new Date(process.env.NOW||Date.now()+144e5),TD=Math.floor((now-Date.UTC(2027,0,1))/864e5)+1;
const dt=d=>new Date(Date.UTC(2027,0,d)),iso=d=>dt(d).toISOString().slice(0,10),wd=d=>dt(d).getUTCDay();
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TL=Object.fromEntries([...'აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ'].map((c,i)=>[c,'a b g d e v z t i k l m n o p zh r s t u p k gh q sh ch ts dz ts ch kh j h'.split(' ')[i]]));
const slug=(s,n=70)=>{let r=[...s.toLowerCase().normalize('NFKD')].map(c=>TL[c]??c).join('').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');if(r.length>n)r=r.slice(0,n).replace(/-[^-]*$/,'');return r||'event'};
const G=new Map(),seen={};
D.ka.forEach((e,i)=>{const k=e.ti+'|'+e.v;if(!G.has(k)){let s=slug(e.ti,50)+'-'+slug(e.v,30);seen[s]=(seen[s]||0)+1;if(seen[s]>1)s+='-'+seen[s];G.set(k,{s,i:[]})}G.get(k).i.push(i)});
const GP={concerts:['live','jazz','class','geo'],jazz:['jazz'],clubs:['dance'],theatre:['thea','stand'],kids:['kids'],exhibitions:['art','work']};
const L={
ka:{pre:'/',html:'ka',loc:'ka_GE',home:'მთავარი',mn:'იანვარი,თებერვალი,მარტი,აპრილი,მაისი,ივნისი,ივლისი,აგვისტო,სექტემბერი,ოქტომბერი,ნოემბერი,დეკემბერი'.split(','),wl:'კვირა,ორშაბათი,სამშაბათი,ოთხშაბათი,ხუთშაბათი,პარასკევი,შაბათი'.split(','),
K:{kids:'საბავშვო',dance:'ცეკვა',live:'ლაივი',jazz:'ჯაზი',class:'კლასიკა',geo:'ქართული',art:'გამოფენა',work:'ვორქშოპი',thea:'თეატრი',stand:'სტენდაპი',sport:'სპორტი'},
city:'თბილისი',rust:'რუსთავი',when:'როდის',where:'სად',pr:'ფასი',free:'უფასო',sold:'გაყიდულია',ask:'ფასი ბილეთის გვერდზე ნახე',from:'-დან',tick:'ბილეთი',det:'დეტალები',map:'რუკაზე ნახვა',cal:'ჩაამატე კალენდარში',ics:'Apple / Outlook კალენდარი',share:'გაუგზავნე მეგობარს',cop:'ლინკი დაკოპირდა',over:'ეს ივენთი უკვე ჩაიარა.',more:'კიდევ',evs:'ივენთი',note:'დრო და ფასი იცვლება, ამიტომ ყიდვამდე ბილეთის გვერდს გადახედე.',all:'მთელი კალენდარი',same:'მსგავსი ივენთები',at:'ამავე ადგილას',other:'English',nav:'კიდევ ნახე',vt:v=>`${v}: აფიშა და ბილეთები, თბილისი`,vd:(v,n)=>`${v}, თბილისი: უახლოესი ივენთები, თარიღები, ფასები და ბილეთების ლინკები.`,vh:v=>`${v}: რა ხდება`,
none:'ახლა აქ ივენთი არ გვაქვს. მთელ კალენდარს გადახედე.',
title:'ივენთები თბილისში დღეს და შაბათ-კვირას | kalakshi.ge',hh:'ივენთები თბილისში',
C:{today:['დღეს','რა ხდება დღეს თბილისში, {d}: ივენთები','დღევანდელი ივენთები თბილისში, {d}: კონცერტები, კლუბები, თეატრი და საბავშვო ივენთები. დრო, ადგილი და ფასი.'],
weekend:['შაბათ-კვირას','სად წავიდეთ შაბათ-კვირას თბილისში, {d}','შაბათ-კვირის ივენთები თბილისში, {d}: კონცერტები, კლუბები, სპექტაკლები და საბავშვო პროგრამები ფასებით.'],
concerts:['კონცერტები','კონცერტები თბილისში','უახლოესი კონცერტები თბილისში: ცოცხალი მუსიკა, ჯაზი და კლასიკა. თარიღები, ფასები და ბილეთები.'],
jazz:['ჯაზი','ჯაზი თბილისში','ჯაზ-კონცერტები და ჯემები თბილისის კლუბებში. თარიღები, ფასები და ბილეთები.'],
clubs:['კლუბები','კლუბები და წვეულებები თბილისში','სად ვიცეკვოთ თბილისში: კლუბების და ბარების აფიშა, DJ-ები, დრო და შესვლის ფასი.'],
theatre:['თეატრი','თეატრი თბილისში: სპექტაკლები და ბილეთები','თბილისის თეატრების აფიშა: სპექტაკლები და სტენდაპი, თარიღები, ფასები და ბილეთები.'],
kids:['ბავშვებს','საბავშვო ივენთები თბილისში','სად წავიყვანოთ ბავშვი თბილისში: საბავშვო სპექტაკლები, ვორქშოპები და წარმოდგენები ფასებით.'],
exhibitions:['გამოფენები','გამოფენები და ვორქშოპები თბილისში','გამოფენები, მუზეუმები და ვორქშოპები თბილისში: თარიღები, ფასები და ადგილები.'],
'date-night':['პაემანი','სად წავიდეთ პაემანზე თბილისში','იდეები პაემნისთვის თბილისში: ჯაზი, თეატრი, კონცერტები და მშვიდი საღამოები ორისთვის.'],
free:['უფასო','უფასო ივენთები თბილისში','უფასო ივენთები თბილისში: კონცერტები, წვეულებები და გამოფენები, სადაც ბილეთი არ გჭირდება.']}},
en:{pre:'/en/',html:'en',loc:'en_US',home:'Home',mn:'January,February,March,April,May,June,July,August,September,October,November,December'.split(','),wl:'Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday'.split(','),
K:{kids:'Kids',dance:'Dance',live:'Live',jazz:'Jazz',class:'Classical',geo:'Georgian',art:'Exhibition',work:'Workshop',thea:'Theatre',stand:'Stand-up',sport:'Sport'},
city:'Tbilisi',rust:'Rustavi',when:'When',where:'Where',pr:'Price',free:'Free',sold:'Sold out',ask:'See the ticket page',from:'',tick:'Tickets',det:'Details',map:'Open map',cal:'Add to calendar',ics:'Apple / Outlook calendar',share:'Send to a friend',cop:'Link copied',over:'This event is over.',more:'more',evs:'events',note:'Times and prices change, so check the ticket page before you pay.',all:'Full calendar',same:'Similar events',at:'At the same venue',other:'ქართული',nav:'See also',vt:v=>`${v}, Tbilisi: events and tickets`,vd:(v,n)=>`Upcoming events at ${v} in Tbilisi, with dates, prices and ticket links.`,vh:v=>`What’s on at ${v}`,
none:'Nothing listed here right now. Have a look at the full calendar.',
title:'Events in Tbilisi today and this weekend | kalakshi.ge',hh:'Events in Tbilisi',
C:{today:['Today','What’s on in Tbilisi today, {d}: events','Events in Tbilisi today, {d}: concerts, clubs, theatre and kids’ events, with times, venues and prices.'],
weekend:['This weekend','Things to do in Tbilisi this weekend, {d}','Weekend events in Tbilisi, {d}: concerts, clubs, theatre and family events, with prices.'],
concerts:['Concerts','Concerts in Tbilisi','Upcoming concerts in Tbilisi: live music, jazz and classical. Dates, prices and tickets.'],
jazz:['Jazz','Jazz in Tbilisi','Jazz concerts and jam sessions in Tbilisi clubs, with dates, prices and tickets.'],
clubs:['Clubs','Clubs and parties in Tbilisi','Where to dance in Tbilisi: club and bar line-ups, DJs, times and entry prices.'],
theatre:['Theatre','Theatre in Tbilisi: shows and tickets','Theatre and stand-up in Tbilisi, with dates, prices and tickets.'],
kids:['Kids','Kids’ events in Tbilisi','Things to do with children in Tbilisi: shows, workshops and performances, with prices.'],
exhibitions:['Exhibitions','Exhibitions and workshops in Tbilisi','Exhibitions, museums and workshops in Tbilisi, with dates, prices and venues.'],
'date-night':['Date night','Date night ideas in Tbilisi','Date ideas in Tbilisi: jazz, theatre, concerts and quiet evenings for two.'],
free:['Free','Free events in Tbilisi','Free events in Tbilisi: concerts, parties and exhibitions with no ticket needed.']}}};
const dd=(l,d)=>l=='ka'?dt(d).getUTCDate()+' '+L.ka.mn[dt(d).getUTCMonth()]:dt(d).getUTCDate()+' '+L.en.mn[dt(d).getUTCMonth()];
const full=(l,d)=>L[l].wl[wd(d)]+', '+dd(l,d);
const price=(l,e)=>e.sold?L[l].sold:e.p===0?L[l].free:e.p==null?'':(l=='en'&&e.f?'from ':'')+e.p+' ₾'+(l=='ka'&&e.f?'-დან':'');
const day=(l,e)=>e.to>e.d?dd(l,e.d)+' – '+dd(l,e.to):full(l,e.d);
const live=e=>e.to>=TD;
const files=new Map(),urls=[];
const LD=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const PAL="let m='';try{m=localStorage.getItem('mode')||''}catch{}{const h=new Date().getHours();document.documentElement.dataset.pal=m=='ghame'||m=='beton'?m:h>=20||h<6?'ghame':'beton'}";
function page(l,path,{title,desc,body,ld=[],noindex,crumb,until}){const A=L[l],o=l=='ka'?'en':'ka',u=x=>SITE+L[x].pre+path+'/';
const bc={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[[A.home,SITE+A.pre],...crumb].map(([n,i],k)=>({'@type':'ListItem',position:k+1,name:n,...(i?{item:i}:{})}))};
files.set((l=='ka'?'':'en/')+path+'/index.html',`<!DOCTYPE html>
<html lang="${A.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><script>${until?`if(Date.now()>${until})location.replace('${A.pre}');`:''}${PAL}</script>
<meta name="description" content="${esc(desc)}">${noindex?'<meta name="robots" content="noindex,follow">':''}
<link rel="canonical" href="${u(l)}"><link rel="alternate" hreflang="ka" href="${u('ka')}"><link rel="alternate" hreflang="en" href="${u('en')}"><link rel="alternate" hreflang="x-default" href="${u('ka')}">
<link rel="icon" href="/favicon.svg?v=4" type="image/svg+xml"><link rel="icon" href="/icon-192.png?v=4" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=4">
<meta property="og:type" content="website"><meta property="og:site_name" content="kalakshi.ge"><meta property="og:locale" content="${A.loc}"><meta property="og:url" content="${u(l)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}/${l=='ka'?'og':'og-en'}.png"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wdth,wght@62.5..100,400..900&display=swap"><link rel="stylesheet" href="/seo.css">
${[bc,...ld].map(LD).join('\n')}</head><body>
<header><a class="logo" href="${A.pre}" translate="no">kalakshi<span>.ge</span></a><a href="${L[o].pre}${path}/" hreflang="${o}" lang="${o}">${A.other}</a></header>
<main>${body}</main>
<footer><h2>${A.nav}</h2><nav>${Object.entries(A.C).map(([k,c])=>`<a href="${A.pre}${k}/">${c[0]}</a>`).join('')}<a href="${A.pre}">${A.all}</a></nav><div class="so"><a href="https://www.instagram.com/kalakshi.ge/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.200"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="16.800" cy="7.200" r=".6" fill="currentColor"/></svg>Instagram</a><a href="https://www.facebook.com/kalakshi.ge" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 21v-8h2.900l.5-3.400h-3.400V7.700c0-1 .4-1.700 1.800-1.700H17V3.100C16.600 3 15.700 3 14.700 3c-2.700 0-4.500 1.600-4.500 4.400v2.200H7.200V13h3v8z" fill="currentColor"/></svg>Facebook</a></div><p>${A.note}</p><p><a href="${A.pre}?add=1">${l=='ka'?'დაამატე ივენთი':'Add an event'}</a> <a href="tel:+995544423567" style="margin-left:14px">+995 544 42 35 67</a> <a href="mailto:kalakshievents@gmail.com" style="margin-left:14px">kalakshievents@gmail.com</a></p></footer>
</body></html>
`);if(!noindex)urls.push([path,l])}
const SHJS=`<script>document.getElementById('sh').onclick=async e=>{const b=e.currentTarget,u=location.href.split(/[?#]/)[0];try{if(navigator.share)await navigator.share({title:document.title,url:u});else{await navigator.clipboard.writeText(u);b.textContent=b.dataset.c}}catch{}}</script>`;
// ანონიმური მთვლელი: გვერდის ნახვა და ბილეთის ლინკზე გადასვლა
const HK=(rd(SRC.ka).match(/SB='([^']+)',KEY='([^']+)'/)||[]).slice(1);
const HIT=(k,t)=>HK.length?`<script>{const h=k=>fetch('${HK[0]}/rest/v1/rpc/hit',{method:'POST',keepalive:true,headers:{apikey:'${HK[1]}','Content-Type':'application/json'},body:JSON.stringify({k})}).catch(()=>{});h('${k}');${t?`document.querySelectorAll('[data-t]').forEach(a=>a.addEventListener('click',()=>h('${t}')))`:''}}</script>`:'';
const vs={};for(const g of G.values())(vs[D.ka[g.i[0]].v]??=[]).push(g);
const VP=Object.fromEntries(Object.entries(vs).filter(([,g])=>g.reduce((a,x)=>a+x.i.length,0)>=3).map(([v])=>[v,'venue/'+slug(v)]));
// ერთი ჯგუფი სიაში: ახლო თარიღი და ლინკი
const pathOf=g=>'e/'+g.s;
const near=(l,g)=>g.i.map(i=>D[l][i]).filter(live).sort((a,b)=>a.d-b.d||a.t.localeCompare(b.t));
const li=(l,g,e)=>{const n=near(l,g).length-1;return `<li><a href="${L[l].pre}${pathOf(g)}/"><b>${esc(e.ti)}</b><span>${e.d<TD&&e.to>e.d?dd(l,e.d)+' – '+dd(l,e.to):day(l,e)}${e.t?', '+e.t:''}${n>0?` <small>+${n}</small>`:''}</span><span>${esc(e.v)}${price(l,e)?', '+price(l,e):''}</span></a></li>`};
const ul=(l,gs,f=live)=>{const r=gs.map(g=>[g,near(l,g).find(f)]).filter(x=>x[1]).sort((a,b)=>(a[1].to>a[1].d)-(b[1].to>b[1].d)||a[1].d-b[1].d||(a[1].t||'24').localeCompare(b[1].t||'24'));return r.length?`<ul class="l">${r.map(x=>li(l,...x)).join('')}</ul>`:''};
const all=[...G.values()];
for(const l of['ka','en']){const A=L[l];
for(const g of all){const ev=g.i.map(i=>D[l][i]).sort((a,b)=>a.d-b.d||a.t.localeCompare(b.t)),up=ev.filter(live),e=up[0]||ev.at(-1),k0=D.ka[g.i[0]],p=pathOf(g),url=SITE+A.pre+p+'/';
const pr=price(l,e),w=ev.map(x=>x.w).find(Boolean),when=day(l,e)+(e.t?', '+e.t:''),city=/რუსთავ/.test(k0.v)?'rust':'city';
const title=`${e.ti}, ${e.v}: ${e.to>e.d?day(l,e):dd(l,e.d)} | kalakshi.ge`,desc=`${e.ti}. ${when}, ${e.v}, ${A[city]}.${pr?' '+A.pr+': '+pr+'.':''}${w?' '+w:''}`;
const ld=up.slice(0,15).map(x=>({'@context':'https://schema.org','@type':{thea:'TheaterEvent',live:'MusicEvent',jazz:'MusicEvent',class:'MusicEvent',dance:'DanceEvent',art:'ExhibitionEvent',stand:'ComedyEvent',kids:'ChildrensEvent'}[x.k[0]]||'Event',name:x.ti,description:desc,url,startDate:iso(x.d)+(x.t&&x.to==x.d?`T${x.t}:00+04:00`:''),...(x.to>x.d?{endDate:iso(x.to)}:{}),eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',image:[SITE+'/'+(l=='ka'?'og':'og-en')+'.png'],location:{'@type':'Place',name:x.v,address:{'@type':'PostalAddress',addressLocality:A[city],addressCountry:'GE'}},...(x.p!=null?{isAccessibleForFree:x.p===0,offers:{'@type':'Offer',price:x.p,priceCurrency:'GEL',url:x.u,availability:'https://schema.org/'+(x.sold?'SoldOut':'InStock')}}:{})}));
const vp=VP[k0.v],gc=x=>{const s=iso(x.d).replace(/-/g,'');const q=x.t?(()=>{const a=new Date(`${iso(x.d)}T${x.t}:00+04:00`),z=t=>t.toISOString().replace(/[-:]|\.000/g,'');return z(a)+'/'+z(new Date(+a+72e5))})():s+'/'+iso(x.d+1).replace(/-/g,'');return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(x.ti)+'&dates='+q+'&location='+encodeURIComponent(x.v+', '+A[city])+'&details='+encodeURIComponent(url)};
const mapF=k0.g&&k0.g[0]!=null?`<iframe class="mp" loading="lazy" title="${esc(e.v)}" src="https://www.openstreetmap.org/export/embed.html?bbox=${[k0.g[1]-.006,k0.g[0]-.003,k0.g[1]+.006,k0.g[0]+.003].map(x=>x.toFixed(4)).join('%2C')}&amp;layer=mapnik&amp;marker=${k0.g[0]}%2C${k0.g[1]}"></iframe>`:'';
const cs=x=>String(x).replace(/[\\,;]/g,'\\$&').replace(/\n/g,' '),z=t=>t.toISOString().replace(/[-:]|\.000/g,''),ymd=d=>iso(d).replace(/-/g,'');
const t0=e.t&&new Date(`${iso(e.d)}T${e.t}:00+04:00`);
if(up.length)files.set((l=='ka'?'':'en/')+p+'/event.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//kalakshi.ge//events','BEGIN:VEVENT','UID:'+g.s+'-'+e.d+'@kalakshi.ge','DTSTAMP:'+ymd(TD)+'T000000Z',...(t0&&e.to==e.d?['DTSTART:'+z(t0),'DTEND:'+z(new Date(+t0+72e5))]:['DTSTART;VALUE=DATE:'+ymd(e.d),'DTEND;VALUE=DATE:'+ymd((e.to||e.d)+1)]),'SUMMARY:'+cs(e.ti),'LOCATION:'+cs(e.v+', '+A[city]),'URL:'+url,'END:VEVENT','END:VCALENDAR',''].join('\r\n'));
const cat=Object.keys(GP).filter(c=>c!='jazz').find(c=>GP[c].includes(e.k[0])),catc=e.k[0]=='jazz'?'jazz':cat;
const at=(vs[k0.v]||[]).filter(x=>x!=g),sim=all.filter(x=>x!=g&&!at.includes(x)&&D.ka[x.i[0]].k[0]==k0.k[0]&&near(l,x).length).sort((a,b)=>Math.abs(near(l,a)[0].d-e.d)-Math.abs(near(l,b)[0].d-e.d)).slice(0,6);
const dates=up.length>1?`<ul class="ds">${up.map(x=>`<li><span>${day(l,x)}${x.t?', '+x.t:''}</span><span>${price(l,x)}</span><a data-t href="${esc(x.u)}" target="_blank" rel="noopener">${/tkt|biletebi/.test(x.u)&&!x.sold?A.tick:A.det}</a></li>`).join('')}</ul>`:'';
const atl=ul(l,at),siml=ul(l,sim);
page(l,p,{title,desc,ld,noindex:!up.length,crumb:[...(catc?[[A.C[catc][0],SITE+A.pre+catc+'/']]:[]),[e.ti]],body:`<article class="card"><p class="tag">${catc?`<a href="${A.pre}${catc}/">${A.K[e.k[0]]}</a>`:A.K[e.k[0]]||''}</p><h1>${esc(e.ti)}</h1>${w?`<p class="why">${esc(w)}</p>`:''}${up.length?'':`<p class="over">${A.over}</p>`}
<dl><dt>${A.when}</dt><dd>${when}${dates}</dd><dt>${A.where}</dt><dd>${vp?`<a href="${A.pre}${vp}/">${esc(e.v)}</a>`:esc(e.v)}, ${A[city]}${e.hn?`<br><small>${esc(e.hn)}</small>`:''}</dd><dt>${A.pr}</dt><dd>${pr||A.ask}</dd></dl>${e.n?`<p>${esc(e.n)}</p>`:''}
<div class="acts">${up.length?`<a class="btn" data-t href="${esc(e.u)}" target="_blank" rel="noopener">${/tkt|biletebi/.test(e.u)&&!e.sold?A.tick:A.det}</a>${e.to==e.d?`<a class="btn alt" href="${esc(gc(e))}" target="_blank" rel="noopener">${A.cal}</a>`:''}<a class="btn alt" href="event.ics">${A.ics}</a>`:''}<a class="btn alt" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(k0.v+' Tbilisi').replace(/'/g,'%27')}" target="_blank" rel="noopener">${A.map}</a><button class="btn alt" id="sh" data-c="${A.cop}">${A.share}</button></div>${mapF}</article>
${SHJS}${HIT('e:'+g.s,'t:'+g.s)}
${atl?`<section><h2>${A.at}</h2>${atl}</section>`:''}${siml?`<section><h2>${A.same}</h2>${siml}</section>`:''}`})}
const list=(path,name,title,desc,h,html,until)=>page(l,path,{until,title:title+' | kalakshi.ge',desc,noindex:!html,crumb:[[name]],body:`<h1>${esc(h)}</h1><p class="lead">${esc(desc)}</p>${html||`<p>${A.none}</p>`}`});
for(const[v,p]of Object.entries(VP)){const n=D[l][vs[v][0].i[0]].v;list(p,n,A.vt(n),A.vd(n),A.vh(n),ul(l,vs[v]))}
// უახლოესი პარასკევი–კვირა; კვირას მიმდინარე შაბათ-კვირა
const sat=TD+((6-wd(TD))+7)%7-(wd(TD)==0?7:0),W=[sat,sat+1];
const on=(e,a,b)=>e.d<=b&&e.to>=a;
for(const[c,[n,t,de]]of Object.entries(A.C)){let f=live,ds='',un;const eod=d=>dt(d+1).getTime()-144e5;
if(c=='today'){f=e=>live(e)&&on(e,TD,TD);ds=dd(l,TD);un=eod(TD)}else if(c=='weekend'){f=e=>live(e)&&on(e,...W);un=eod(W[1]);ds=dt(W[0]).getUTCMonth()==dt(W[1]).getUTCMonth()?dt(W[0]).getUTCDate()+'–'+dd(l,W[1]):dd(l,W[0])+' – '+dd(l,W[1])}
else if(c=='date-night')f=e=>live(e)&&e.dt;else if(c=='free')f=e=>live(e)&&e.p===0;else f=e=>live(e)&&GP[c].some(k=>e.k.includes(k));
const x=s=>s.replace('{d}',ds);list(c,n,x(t),x(de),x(t),ul(l,all,f),un)}}
// წასაკითხი: tools/read.mjs
const RT={ka:['წასაკითხი','წასაკითხი თბილისზე: სად წავიდეთ და როგორ არ შევრცხვეთ','მოკლე და მხიარული ტექსტები თბილისის საღამოებზე: ბედობა, ჯაზი, პაემანი, ღამის ხინკალი.','კიდევ წაიკითხე'],en:['Read','Tbilisi reads: where to go and how not to embarrass yourself','Short, cheerful reads about nights out in Tbilisi: Bedoba, jazz, dates and late khinkali.','Read next']};
const rli=(l,r)=>`<ul class="l">${r.map(x=>`<li><a href="${L[l].pre}read/${x.s}/"><b>${esc(x[l].t)}</b><span>${esc(x[l].d)}</span></a></li>`).join('')}</ul>`;
for(const l of['ka','en']){const A=L[l],T=RT[l];
for(const x of READ){const a=x[l],ev=ul(l,all.filter(g=>near(l,g).some(x.f)),e=>live(e)&&x.f(e)).replace(/(<li>.*?<\/li>){9,}/,s=>s.split('</li>').slice(0,8).join('</li>')+'</li>');
page(l,'read/'+x.s,{title:a.t+' | kalakshi.ge',desc:a.d,crumb:[[T[0],SITE+A.pre+'read/'],[a.t]],ld:[{'@context':'https://schema.org','@type':'Article',headline:a.t,description:a.d,datePublished:x.date,inLanguage:l,image:[SITE+'/og.png'],author:{'@type':'Organization',name:'kalakshi.ge',url:SITE},mainEntityOfPage:SITE+A.pre+'read/'+x.s+'/'}],
body:`<article class="card art"><h1>${esc(a.t)}</h1><p class="why">${esc(a.d)}</p>${a.b}<div class="acts"><button class="btn alt" id="sh" data-c="${A.cop}">${A.share}</button></div></article>${SHJS}${ev?`<section><h2>${esc(a.l)}</h2>${ev}</section>`:''}<section><h2>${T[3]}</h2>${rli(l,READ.filter(y=>y!=x))}</section>${HIT('r:'+x.s)}`})}
page(l,'read',{title:T[1]+' | kalakshi.ge',desc:T[2],crumb:[[T[0]]],body:`<h1>${esc(T[1])}</h1><p class="lead">${esc(T[2])}</p>${rli(l,READ)}`})}
// ძველი გვერდების გასუფთავება და ჩაწერა
for(const b of['','en/'])for(const d of['e','venue','read',...Object.keys(L.ka.C)])fs.rmSync(ROOT+b+d,{recursive:true,force:true});
for(const[f,s]of files){fs.mkdirSync(dirname(ROOT+f),{recursive:true});fs.writeFileSync(ROOT+f,s)}
// მთავარი გვერდი: სათაური, WebSite მონაცემები და ლინკები
for(const l of['ka','en']){const A=L[l];let s=rd(SRC[l]);
s=s.replace(/\n?<!--SEO-HEAD-->[\s\S]*?<!--\/SEO-HEAD-->/g,'').replace(/\n?<!--SEO-LINKS-->[\s\S]*?<!--\/SEO-LINKS-->/g,'').replace(/<title>[^<]*<\/title>/,()=>`<title>${A.title}</title>`);
s=s.replace('</head>',()=>`\n<!--SEO-HEAD-->${LD({'@context':'https://schema.org','@type':'WebSite',name:'kalakshi.ge',alternateName:['Kalakshi','ქალაქში','kalakshi'],url:SITE+'/',inLanguage:['ka','en'],publisher:{'@type':'Organization',name:'kalakshi.ge',url:SITE+'/',logo:SITE+'/icon-192.png',email:'kalakshievents@gmail.com',telephone:'+995544423567',sameAs:['https://www.instagram.com/kalakshi.ge/','https://www.facebook.com/kalakshi.ge']}})}<!--/SEO-HEAD--></head>`);
const V=Object.entries(VP).sort((a,b)=>vs[b[0]].length-vs[a[0]].length).slice(0,16).map(([v,p])=>[D[l][vs[v][0].i[0]].v,p]);
const big=all.map(g=>[g,near(l,g)[0]]).filter(x=>x[1]&&x[1].w).sort((a,b)=>a[1].d-b[1].d).slice(0,16).map(([g,e])=>[e.ti,pathOf(g)]);
const nav=r=>r.map(([n,p])=>`<a href="${A.pre}${p}/">${esc(n)}</a>`).join(' ');
const i=s.lastIndexOf('<footer');if(i<0)throw Error('footer ვერ ვიპოვე');
s=s.slice(0,i)+`<!--SEO-LINKS--><style>.sl2{max-width:1120px;margin:0 auto;padding:26px 16px}.sl2 h2{font-size:22px;margin:0 0 10px}.sl2 p{display:flex;flex-wrap:wrap;gap:4px 18px;margin:0 0 10px}.sl2 a{color:inherit;padding:6px 0}</style><nav class="sl2" aria-label="${A.hh}"><h2>${A.hh}</h2><p>${nav(Object.entries(A.C).map(([k,c])=>[c[0],k]))}</p><p>${nav(V)}</p><p>${nav(big)}</p></nav><!--/SEO-LINKS-->\n`+s.slice(i);
fs.writeFileSync(ROOT+SRC[l],s)}
// მთავარი გვერდის „წასაკითხი"
for(const l of['ka','en']){const A=L[l],H={ka:['წასაკითხი, სანამ მზადდები','ყველა ტექსტი'],en:['Read while you get ready','All reads']}[l],s=rd(SRC[l]);
if(!/<!--READ-->[\s\S]*?<!--\/READ-->/.test(s))throw Error('READ ადგილი ვერ ვიპოვე');
fs.writeFileSync(ROOT+SRC[l],s.replace(/<!--READ-->[\s\S]*?<!--\/READ-->/,()=>`<!--READ--><section class="rd" id="read"><div class="in"><h2>${H[0]}</h2><div class="rl">${READ.map((x,i)=>`<a class="${i?'r2':'r1'}" href="${A.pre}read/${x.s}/"><b>${esc(x[l].t)}</b><span>${esc(x[l].d)}</span></a>`).join('')}</div><a class="all" href="${A.pre}read/">${H[1]}</a></div></section><!--/READ-->`))}
const lm=now.toISOString().slice(0,10),ent=(p,x)=>`<url><loc>${SITE}${p}</loc>${x?`<lastmod>${lm}</lastmod>`:''}</url>`;
fs.writeFileSync(ROOT+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[ent('/',1),ent('/en/',1),...urls.map(([p,l])=>ent(L[l].pre+p+'/',/^(today|weekend)$/.test(p)))].join('\n')+'\n</urlset>\n');
console.log(`ივენთის გვერდი: ${all.length}, ადგილი: ${Object.keys(VP).length}, sitemap: ${urls.length+2}`);
