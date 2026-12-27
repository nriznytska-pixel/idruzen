/* Café iDruzen: het getekende café. Gedeeld door index.html en binnen.html. */
(function(){
const W=1600, H=800, TT=585; // tafelhoogte (bovenkant tafelblad)
const C={wood:"#3A2315",woodD:"#2A190F",woodL:"#5A3822",panel:"#4B2D1B",brass:"#C9A15A",marble:"#EFEBE4",vein:"#CFC6B9",
  iron:"#2B2522",chair:"#4A2A18",glow:"#FFD58A",night:"#1B2738",ink:"#2A1D17"};

const SPOTS={
  mo:   {x:290, tt:470, bar:true},
  niels:{x:650, tt:TT},
  truus:{x:890, tt:TT},
  sam:  {x:1120,tt:TT},
  elias:{x:1300,tt:TT, gated:true},
  noor: {x:1480,tt:TT}
};
const LOOK={
  mo:   {skin:"#C68B5E",hair:"#231814",style:"short",beard:true,shirt:"#2E3440",collar:"#3B4252"},
  niels:{skin:"#F1C7A6",hair:"#E0BE72",style:"swept",shirt:"#3F6E9A",collar:"#F2EEE6",prop:"beer"},
  truus:{skin:"#F4CDB0",hair:"#C8653A",style:"long",shirt:"#6E8B5A",prop:"tea",dog:"oreo"},
  sam:  {skin:"#D9A57A",hair:"#2B211C",style:"neat",shirt:"#2F3A5A",collar:"#ECE6DA",glasses:true,prop:"sketch"},
  noor: {skin:"#C99A6E",hair:"#CFCBC4",style:"bob",shirt:"#7A2E3A",scarf:"#D9A441",prop:"wine",dog:"maltese"},
  elias:{skin:"#9A6B4F",hair:"#5E5650",style:"curly",beard:true,shirt:"#2E2A28",collar:"#C9D2DC",prop:"coffee"}
};

/* deterministische 'random' voor boeken en flessen */
function rng(seed){ return ()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; }; }

function defs(){
  return `<defs>
  <radialGradient id="lampGlow"><stop offset="0" stop-color="${C.glow}" stop-opacity=".7"/><stop offset=".4" stop-color="${C.glow}" stop-opacity=".26"/><stop offset="1" stop-color="${C.glow}" stop-opacity="0"/></radialGradient>
  <radialGradient id="globe" cx=".4" cy=".35"><stop offset="0" stop-color="#FFF8E6"/><stop offset=".7" stop-color="#FFE2A6"/><stop offset="1" stop-color="#E9B866"/></radialGradient>
  <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121B2A"/><stop offset="1" stop-color="#2A3A52"/></linearGradient>
  <linearGradient id="screenG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8FB3D9"/><stop offset=".5" stop-color="#E8D8B8"/><stop offset="1" stop-color="#5E7FA8"/></linearGradient>
  <linearGradient id="mirrorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B4636"/><stop offset=".5" stop-color="#3D2C20"/><stop offset="1" stop-color="#4F3B2C"/></linearGradient>
  <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E2516"/><stop offset="1" stop-color="#55331E"/></linearGradient>
  <pattern id="tiles" width="48" height="48" patternUnits="userSpaceOnUse">
    <rect width="48" height="48" fill="#E7DBC2"/>
    <path d="M24 0 L48 24 L24 48 L0 24Z" fill="#9C4A2F"/>
    <path d="M24 10 L38 24 L24 38 L10 24Z" fill="#E7DBC2"/>
    <circle cx="24" cy="24" r="5" fill="#2B2522"/>
  </pattern>
  <pattern id="stripes" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="none"/><rect width="2" height="22" fill="#000" opacity=".08"/></pattern>
  </defs>`;
}

function room(){
  let s="";
  s+=`<rect width="${W}" height="${H}" fill="url(#wallG)"/>`;
  s+=`<rect width="${W}" height="470" fill="url(#stripes)"/>`;
  // plafond + messing rail
  s+=`<rect width="${W}" height="42" fill="${C.woodD}"/><rect y="42" width="${W}" height="5" fill="${C.brass}" opacity=".8"/>`;
  // ramen
  [[590,150],[760,150]].forEach(([x,y])=>{
    const w=140,h=300;
    s+=`<path d="M${x} ${y+h} V${y+60} A${w/2} ${w/2} 0 0 1 ${x+w} ${y+60} V${y+h}Z" fill="url(#nightG)" stroke="${C.woodL}" stroke-width="10"/>`;
    s+=`<line x1="${x+w/2}" y1="${y-8}" x2="${x+w/2}" y2="${y+h}" stroke="${C.woodL}" stroke-width="6"/><line x1="${x}" y1="${y+150}" x2="${x+w}" y2="${y+150}" stroke="${C.woodL}" stroke-width="6"/>`;
    for(let i=0;i<9;i++){ const rx=x+12+i*15, ry=y+40+(i%3)*70; s+=`<line class="rain" x1="${rx}" y1="${ry}" x2="${rx-6}" y2="${ry+26}" stroke="#9FB6D3" stroke-width="1.5" opacity=".45"/>`; }
    s+=`<circle cx="${x+30}" cy="${y+230}" r="5" fill="${C.glow}" opacity=".8"/><circle cx="${x+30}" cy="${y+230}" r="18" fill="${C.glow}" opacity=".12"/>`;
  });
  // boekenkast (Bib)
  const bx=1015, by=135, bw=200, bh=335; const r=rng(7);
  s+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${C.woodD}" stroke="${C.woodL}" stroke-width="8"/>`;
  const cols=["#7A2E3A","#2F3A5A","#6E8B5A","#C9A15A","#8A5A2B","#3E5C48","#B5562E","#E7DBC2"];
  for(let row=0;row<5;row++){
    const y0=by+12+row*64; let x=bx+10;
    while(x<bx+bw-14){ const w=8+r()*12, h=38+r()*16; s+=`<rect x="${x.toFixed(1)}" y="${(y0+52-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${cols[Math.floor(r()*cols.length)]}" rx="1.5"/>`; x+=w+1.5; }
    s+=`<rect x="${bx}" y="${y0+52}" width="${bw}" height="6" fill="${C.woodL}"/>`;
  }
  // filmscherm (Filmhoek)
  const sx=1385, sy=175, sw=190, sh=125;
  s+=`<rect x="${sx-14}" y="${sy-14}" width="${sw+28}" height="${sh+28}" fill="${C.woodD}"/>`;
  s+=`<rect class="screen" x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="url(#screenG)"/>`;
  s+=`<path d="M${sx-30} ${sy-24} h40 q-6 90 4 190 h-44Z" fill="#7A1F2A"/><path d="M${sx+sw-10} ${sy-24} h40 v190 h-44 q10 -100 4 -190Z" fill="#7A1F2A"/>`;
  s+=`<rect x="${sx-34}" y="${sy-30}" width="${sw+68}" height="10" fill="${C.brass}"/>`;
  // lambrisering
  s+=`<rect y="470" width="${W}" height="175" fill="${C.wood}"/><rect y="466" width="${W}" height="8" fill="${C.woodL}"/>`;
  for(let x=20;x<W;x+=130) s+=`<rect x="${x}" y="495" width="110" height="125" fill="none" stroke="${C.panel}" stroke-width="4" rx="3"/>`;
  // vloer
  s+=`<rect y="640" width="${W}" height="${H-640}" fill="url(#tiles)"/><rect y="640" width="${W}" height="${H-640}" fill="#000" opacity=".18"/><rect y="636" width="${W}" height="8" fill="${C.woodD}"/>`;
  return s;
}

function lamps(){
  let s="";
  [180,470,760,1040,1330].forEach(x=>{
    s+=`<circle class="glow" cx="${x}" cy="112" r="175" fill="url(#lampGlow)"/>`;
    s+=`<line x1="${x}" y1="42" x2="${x}" y2="88" stroke="${C.brass}" stroke-width="2.5"/><rect x="${x-8}" y="84" width="16" height="8" fill="${C.brass}" rx="2"/>`;
    s+=`<circle cx="${x}" cy="112" r="21" fill="url(#globe)"/>`;
  });
  return s;
}

function bar(){
  let s=""; const r=rng(3);
  // spiegel + planken
  s+=`<rect x="60" y="140" width="460" height="300" fill="url(#mirrorG)" stroke="${C.woodL}" stroke-width="10"/>`;
  [235,330].forEach(y=>s+=`<rect x="70" y="${y}" width="440" height="7" fill="${C.woodL}"/>`);
  const bc=["#3E5C48","#7A2E3A","#C9A15A","#2F3A5A","#E7DBC2","#5E3A1E"];
  [[150,235],[245,330]].forEach(([top,shelf])=>{
    for(let x=86;x<500;x+=26+r()*10){
      const h=48+r()*22, c=bc[Math.floor(r()*bc.length)];
      s+=`<rect x="${x.toFixed(1)}" y="${(shelf-h).toFixed(1)}" width="15" height="${h.toFixed(1)}" rx="4" fill="${c}"/><rect x="${(x+5).toFixed(1)}" y="${(shelf-h-14).toFixed(1)}" width="5" height="16" fill="${c}"/>`;
    }
  });
  return s;
}
function barFront(){
  let s="";
  // espressomachine
  s+=`<rect x="380" y="398" width="90" height="62" rx="8" fill="${C.brass}"/><rect x="392" y="386" width="66" height="14" rx="5" fill="#B08844"/><circle cx="425" cy="430" r="9" fill="#8C6A33"/>`;
  // vaas met witte bloemen
  s+=`<rect x="110" y="420" width="22" height="42" rx="8" fill="#DDE6E2" opacity=".85"/>`;
  [[103,410],[121,402],[138,410],[112,394],[131,394],[121,386]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="10" fill="#F4F1EA"/><circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#DCD6CA" stroke-width="1"/>`);
  // toonbank
  s+=`<rect x="40" y="460" width="500" height="22" rx="4" fill="${C.marble}" stroke="${C.vein}"/>`;
  s+=`<rect x="50" y="482" width="480" height="200" fill="${C.woodD}"/>`;
  for(let x=66;x<520;x+=116) s+=`<rect x="${x}" y="500" width="100" height="150" rx="4" fill="none" stroke="${C.woodL}" stroke-width="4"/>`;
  s+=`<rect x="44" y="672" width="492" height="7" rx="3" fill="${C.brass}"/>`;
  return s;
}

function chairBack(x,tt){
  return `<path d="M${x-42} ${tt+40} C${x-56} ${tt-30} ${x-50} ${tt-112} ${x} ${tt-116} C${x+50} ${tt-112} ${x+56} ${tt-30} ${x+42} ${tt+40}" fill="none" stroke="${C.chair}" stroke-width="8" stroke-linecap="round"/>
  <path d="M${x-30} ${tt-10} C${x-36} ${tt-60} ${x-24} ${tt-92} ${x} ${tt-94} C${x+24} ${tt-92} ${x+36} ${tt-60} ${x+30} ${tt-10}" fill="none" stroke="${C.chair}" stroke-width="5"/>`;
}
function chairLegs(x,tt){
  return `<path d="M${x-40} ${tt+38} C${x-46} ${tt+90} ${x-54} ${tt+120} ${x-58} ${tt+150}" fill="none" stroke="${C.chair}" stroke-width="7" stroke-linecap="round"/>
  <path d="M${x+40} ${tt+38} C${x+46} ${tt+90} ${x+54} ${tt+120} ${x+58} ${tt+150}" fill="none" stroke="${C.chair}" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="${x}" cy="${tt+112}" rx="44" ry="8" fill="none" stroke="${C.chair}" stroke-width="5"/>`;
}

function person(id,x,tt){
  const L=LOOK[id], hy=tt-130; let s="";
  // haar achter het hoofd
  if(L.style==="long") s+=`<path d="M${x-31} ${hy-6} C${x-40} ${hy+40} ${x-38} ${hy+78} ${x-30} ${hy+92} L${x+30} ${hy+92} C${x+38} ${hy+78} ${x+40} ${hy+40} ${x+31} ${hy-6}Z" fill="${L.hair}"/>`;
  if(L.style==="bob") s+=`<path d="M${x-31} ${hy-4} C${x-36} ${hy+20} ${x-34} ${hy+30} ${x-26} ${hy+34} L${x+26} ${hy+34} C${x+34} ${hy+30} ${x+36} ${hy+20} ${x+31} ${hy-4}Z" fill="${L.hair}"/>`;
  if(L.style==="longdark") s+=`<path d="M${x-30} ${hy-6} C${x-34} ${hy+24} ${x-32} ${hy+40} ${x-24} ${hy+46} L${x+24} ${hy+46} C${x+32} ${hy+40} ${x+34} ${hy+24} ${x+30} ${hy-6}Z" fill="${L.hair}"/>`;
  // romp
  s+=`<path d="M${x-50} ${tt+2} L${x-46} ${tt-62} Q${x-42} ${tt-96} ${x} ${tt-98} Q${x+42} ${tt-96} ${x+46} ${tt-62} L${x+50} ${tt+2}Z" fill="${L.shirt}"/>`;
  if(L.collar) s+=`<path d="M${x-14} ${tt-96} L${x} ${tt-78} L${x+14} ${tt-96}Z" fill="${L.collar}"/>`;
  if(L.scarf) s+=`<path d="M${x-24} ${tt-98} Q${x} ${tt-84} ${x+24} ${tt-98} L${x+18} ${tt-86} Q${x+6} ${tt-60} ${x+14} ${tt-40} L${x+2} ${tt-40} Q${x-6} ${tt-62} ${x-4} ${tt-82} Q${x-16} ${tt-86} ${x-24} ${tt-98}Z" fill="${L.scarf}"/>`;
  s+=`<rect x="${x-8}" y="${hy+20}" width="16" height="16" fill="${L.skin}"/>`;
  // hoofd
  s+=`<circle cx="${x}" cy="${hy}" r="27" fill="${L.skin}"/>`;
  // haar voor
  const st=L.style;
  if(st==="short") s+=`<path d="M${x-27} ${hy-4} C${x-28} ${hy-30} ${x+28} ${hy-32} ${x+27} ${hy-4} C${x+18} ${hy-18} ${x-14} ${hy-20} ${x-27} ${hy-4}Z" fill="${L.hair}"/>`;
  if(st==="swept") s+=`<path d="M${x-27} ${hy-2} C${x-30} ${hy-34} ${x+20} ${hy-40} ${x+29} ${hy-8} C${x+14} ${hy-22} ${x-6} ${hy-16} ${x-27} ${hy-2}Z" fill="${L.hair}"/>`;
  if(st==="neat") s+=`<path d="M${x-27} ${hy-6} C${x-26} ${hy-32} ${x+26} ${hy-32} ${x+27} ${hy-6} L${x+22} ${hy-14} L${x-20} ${hy-16}Z" fill="${L.hair}"/>`;
  if(st==="long") s+=`<path d="M${x-29} ${hy+4} C${x-34} ${hy-34} ${x+30} ${hy-38} ${x+29} ${hy+4} C${x+20} ${hy-16} ${x+2} ${hy-20} ${x-4} ${hy-12} C${x-12} ${hy-18} ${x-22} ${hy-10} ${x-29} ${hy+4}Z" fill="${L.hair}"/>`;
  if(st==="bob") s+=`<path d="M${x-30} ${hy+8} C${x-34} ${hy-34} ${x+34} ${hy-34} ${x+30} ${hy+8} C${x+26} ${hy-12} ${x+8} ${hy-18} ${x-10} ${hy-14} C${x-20} ${hy-10} ${x-26} ${hy-4} ${x-30} ${hy+8}Z" fill="${L.hair}"/>`;
  if(st==="curly") s+=`<path d="M${x-29} ${hy+2} C${x-40} ${hy-30} ${x-14} ${hy-46} ${x} ${hy-38} C${x+14} ${hy-46} ${x+40} ${hy-30} ${x+29} ${hy+2} C${x+22} ${hy-14} ${x-22} ${hy-14} ${x-29} ${hy+2}Z" fill="${L.hair}"/>`+[-22,-10,4,18].map(d=>`<circle cx="${x+d}" cy="${hy-28}" r="9" fill="${L.hair}"/>`).join("");
  if(st==="longdark") s+=`<path d="M${x-29} ${hy+2} C${x-32} ${hy-34} ${x+32} ${hy-34} ${x+29} ${hy+2} C${x+20} ${hy-14} ${x-20} ${hy-14} ${x-29} ${hy+2}Z" fill="${L.hair}"/>`;
  if(L.beard) s+=`<path d="M${x-22} ${hy+6} C${x-20} ${hy+30} ${x+20} ${hy+30} ${x+22} ${hy+6} C${x+14} ${hy+16} ${x-14} ${hy+16} ${x-22} ${hy+6}Z" fill="${L.hair}" opacity=".9"/>`;
  // gezicht
  s+=`<circle cx="${x-9}" cy="${hy-1}" r="2.8" fill="${C.ink}"/><circle cx="${x+9}" cy="${hy-1}" r="2.8" fill="${C.ink}"/>`;
  s+=`<path d="M${x-7} ${hy+10} Q${x} ${hy+15} ${x+7} ${hy+10}" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`;
  s+=`<circle cx="${x-15}" cy="${hy+7}" r="4.5" fill="#E0796A" opacity=".22"/><circle cx="${x+15}" cy="${hy+7}" r="4.5" fill="#E0796A" opacity=".22"/>`;
  if(L.glasses) s+=`<circle cx="${x-9}" cy="${hy-1}" r="8" fill="none" stroke="${C.ink}" stroke-width="1.8"/><circle cx="${x+9}" cy="${hy-1}" r="8" fill="none" stroke="${C.ink}" stroke-width="1.8"/><line x1="${x-1}" y1="${hy-1}" x2="${x+1}" y2="${hy-1}" stroke="${C.ink}" stroke-width="1.8"/>`;
  // armen op tafel
  s+=`<ellipse cx="${x-36}" cy="${tt-5}" rx="24" ry="9" fill="${L.shirt}"/><ellipse cx="${x+36}" cy="${tt-5}" rx="24" ry="9" fill="${L.shirt}"/>`;
  s+=`<circle cx="${x-16}" cy="${tt-5}" r="7" fill="${L.skin}"/><circle cx="${x+16}" cy="${tt-5}" r="7" fill="${L.skin}"/>`;
  return s;
}

function table(x,tt){
  return `<ellipse cx="${x}" cy="${tt+150}" rx="80" ry="12" fill="#000" opacity=".22"/>
  <rect x="${x-5}" y="${tt+12}" width="10" height="132" fill="${C.iron}"/>
  <ellipse cx="${x}" cy="${tt+146}" rx="34" ry="7" fill="${C.iron}"/>
  <ellipse cx="${x}" cy="${tt+5}" rx="76" ry="16" fill="${C.brass}"/>
  <ellipse cx="${x}" cy="${tt}" rx="76" ry="15" fill="${C.marble}"/>
  <path d="M${x-50} ${tt-4} q20 6 34 -2 t30 4" fill="none" stroke="${C.vein}" stroke-width="1.5"/>`;
}
function prop(kind,x,tt){
  const px=x+40;
  if(kind==="tea"||kind==="coffee") return `<ellipse cx="${px}" cy="${tt-2}" rx="16" ry="4" fill="#fff"/><path d="M${px-9} ${tt-18} h18 l-2 14 h-14z" fill="#fff"/><path d="M${px+9} ${tt-14} q8 0 6 6 q-2 4 -7 3" fill="none" stroke="#fff" stroke-width="2.5"/><path class="steam" d="M${px-2} ${tt-24} q-5 -8 0 -14 q5 -6 0 -14" fill="none" stroke="#fff" stroke-width="1.8" opacity=".6"/>`;
  if(kind==="beer") return `<rect x="${px-9}" y="${tt-38}" width="18" height="36" rx="3" fill="#E8A93A" opacity=".9"/><rect x="${px-9}" y="${tt-44}" width="18" height="9" rx="4" fill="#FFF7E6"/>`;
  if(kind==="wine") return `<path d="M${px-10} ${tt-46} h20 q0 20 -10 22 q-10 -2 -10 -22z" fill="#7A1F2A" opacity=".85"/><line x1="${px}" y1="${tt-24}" x2="${px}" y2="${tt-4}" stroke="#EEE" stroke-width="2.5"/><ellipse cx="${px}" cy="${tt-3}" rx="9" ry="3" fill="#EEE"/>`;
  if(kind==="sketch") return `<path d="M${px-26} ${tt-6} l28 -8 l22 8 l-28 8z" fill="#FFFDF7" stroke="#DDD5C6"/><path d="M${px-10} ${tt-4} l6 -5 l6 3 l6 -4" fill="none" stroke="#2F3A5A" stroke-width="1.4"/><line x1="${px+16}" y1="${tt-16}" x2="${px+30}" y2="${tt-2}" stroke="#2B2522" stroke-width="2.5"/>`;
  return "";
}
function dog(kind,x,tt){
  if(kind==="oreo"){ const dx=x-95, dy=tt+138;
    return `<ellipse cx="${dx}" cy="${dy}" rx="34" ry="14" fill="#1E1A18"/><circle cx="${dx-30}" cy="${dy-14}" r="15" fill="#1E1A18"/><path d="M${dx-40} ${dy-22} q-8 8 -2 18" fill="#1E1A18"/><path d="M${dx-38} ${dy-4} q8 6 16 0" fill="none" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round"/><circle cx="${dx-34}" cy="${dy-16}" r="2" fill="#fff"/><path class="tail" d="M${dx+32} ${dy-6} q14 -10 10 -22" fill="none" stroke="#1E1A18" stroke-width="6" stroke-linecap="round"/>`; }
  if(kind==="maltese"){ const dx=x+92, dy=tt+16;
    return `<path d="M${dx-46} ${dy+8} q46 -8 92 0" fill="none" stroke="${C.chair}" stroke-width="6"/><ellipse cx="${dx}" cy="${dy-4}" rx="18" ry="12" fill="#FBF8F2"/><circle cx="${dx-16}" cy="${dy-14}" r="10" fill="#FBF8F2"/><circle cx="${dx-19}" cy="${dy-15}" r="1.8" fill="${C.ink}"/><circle cx="${dx-24}" cy="${dy-12}" r="1.6" fill="${C.ink}"/>`; }
  return "";
}
function reserved(x,tt){
  return `<path d="M${x-10} ${tt-2} l10 -22 l10 22z" fill="#FFFDF7" stroke="#DDD5C6"/><text x="${x}" y="${tt-6}" font-size="6.5" text-anchor="middle" fill="${C.ink}" font-family="Georgia,serif">res.</text>`;
}

/* Bouw het hele café. opts.elias=true laat Elias aan zijn tafel zien. */
function svg(opts={}){
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Café iDruzen van binnen">`;
  s+=defs()+room()+bar();
  // Mo achter de bar
  s+=`<g data-who="mo">${person("mo",SPOTS.mo.x,SPOTS.mo.tt+10)}</g>`;
  s+=barFront()+lamps();
  ["niels","truus","sam","elias","noor"].forEach(id=>{
    const {x,tt}=SPOTS[id], L=LOOK[id];
    const show = id!=="elias" || opts.elias;
    s+=`<g data-who="${id}">`+chairBack(x,tt);
    if(show) s+=person(id,x,tt);
    else s+=`<g opacity=".42" style="filter:brightness(.45) saturate(.3)">${person(id,x,tt)}</g>`;
    s+=chairLegs(x,tt)+table(x,tt);
    if(show && L.prop) s+=prop(L.prop,x,tt);
    if(!show) s+=reserved(x,tt);
    if(L.dog) s+=dog(L.dog,x,tt);
    s+=`</g>`;
  });
  s+=`</svg>`;
  return s;
}
/* uitsnede rond één persoon, voor in de chat */
function viewFor(id){
  if(!id || id==="mo") return `0 0 ${W} ${H}`;
  if(id.includes("+")){
    const xs=id.split("+").map(k=>SPOTS[k].x), x0=Math.min(...xs)-240, x1=Math.max(...xs)+240;
    const w=Math.max(600,x1-x0), h=w*340/600;
    return `${x0} ${Math.max(0,TT-250-(h-340)*0.65)} ${w} ${h}`;
  }
  const {x,tt}=SPOTS[id];
  return `${x-300} ${tt-250} 600 340`;
}
function tagPos(id){ const {x,tt}=SPOTS[id]; return {left:(x/W*100), top:((tt-(id==="mo"?175:185))/H*100)}; }

window.Cafe={svg, viewFor, tagPos, SPOTS, W, H};
})();
