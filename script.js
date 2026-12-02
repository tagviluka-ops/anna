/* ====== EDIT HERE ====== */
const NAME = "Anna";
const DOG = "your dog", CAT = "your cat";   /* put their real names here */

/* Snacks: symbol id (defined in index.html), label, what the hippo says */
const SNACKS = [
  {id:"tofu",label:"Lunter teriyaki tofu",say:"TERIYAKI?? my favorite"},
  {id:"almond",label:"Alpro Barista Almond",say:"barista hippo reporting for duty"},
  {id:"vanilla",label:"Alpro Subtly Smooth Vanilla",say:"sooo smooooth"},
  {id:"avocado",label:"avocado",say:"avo-cuddle time"},
  {id:"berry",label:"strawberry",say:"berry cuteee"}
];
const BOOPS = ["hehe","nose. booped.","again plzzz","that tickles","ok but I love it"];

/* Notebook lines: tap the title to reveal the text */
const LINES = [
  {q:"hippos",a:`you love hippos and it makes SO much sense. round, loyal, secretly fast, dramatic about snacks. same energy as you, honestly.`},
  {q:"vegan, no dairy",a:`no meat, no dairy, no "but it's only a little cheese." you actually mean it and i love that. Lunter teriyaki tofu is apparently a whole personality (respect), Alpro Barista Almond for coffee, Subtly Smooth Vanilla for everything else. and your face when you meet another vegan?? the cutest.`},
  {q:"yandere simulator",a:`i'd sit through the whole lore with both hands in the air. i have eyes for exactly one person on this site. (look at the hippo's eyes after you feed it. it agrees.)`},
  {q:"the crew",a:`${DOG} and ${CAT} run this place and i just pay rent. tap them by the pond. they have opinions.`},
  {q:"peace & family",a:`family, quiet, peace, being curious about Buddhism and Shinto... you're a calm person to be around and i really like that. no rush on anything. tap the lantern.`, lantern:true}
];
const LANTERN = ["breathe in. breathe out. nothing to fix right now.","calm pond, warm lantern, tiny hippo. you're okay.","peace starts with a snack and a deep breath."];

/* Jar of notes: sweet + a little Yandere-Sim goofy */
const NOTES = [
  `${NAME}, you're my favorite person to be silly with.`,
  `if you were a hippo i'd still pick you. even a grumpy one.`,
  `oat milk in my coffee, you in my day. perfect. (almond's fine too, ily Alpro)`,
  `you're SO good with kids and it's the cutest thing. i'm not even exaggerating.`,
  `senpai noticed you. senpai is me. hi.`,
  `rivals found: ZERO. you win by default.`,
  `my heart has ONE save file and it's yours. nooo don't overwrite it.`,
  `reminder: you're loved by me, a dog, a cat, and probably several hippos.`
];

/* Tiny kid: what each button does */
const KID = {
  feed:{say:["nom nom (dairy-free, obvs)","mmm cookie. more plzzz"],face:"chew",d:1,ms:1800,pop:"🍪"},
  peek:{say:["where'd you go...","...THERE you are!! hehehe"],face:"peek",d:1,ms:2200,pop:"🙈"},
  plush:{say:["a HIPPO plushie?? best day EVER","hugging it so hard rn"],face:"happy",d:1,ms:1800,pop:"🧸"},
  play:{say:["wheeee!! again again","i'm a rocket. you can't catch me"],face:"play",d:1,ms:1600,pop:"🎈"},
  nap:{say:["tucked in. zzz... (shhh)"],face:"sleep",d:1,ms:3500,pop:"🌙"}
};

/* ====== LOGIC ====== */
const $ = id => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pick = a => a[Math.floor(Math.random()*a.length)];
document.title = `For ${NAME}`;
document.querySelectorAll(".anna").forEach(e => e.textContent = NAME);

/* floaty emoji */
function pop(sym,x,y){
  const s = document.createElement("span"); s.className = "float"; s.textContent = sym; s.style.left = x+"px"; s.style.top = y+"px"; document.body.appendChild(s);
  if(reduced) return setTimeout(()=>s.remove(),700);
  s.animate([{transform:"translate(0,0) scale(.6)",opacity:1},{transform:`translate(${Math.random()*70-35}px,-110px) scale(1.2)`,opacity:0}],{duration:1100,easing:"ease-out"}).onfinish = ()=>s.remove();
}
/* sakura petals */
function petal(){
  if(document.hidden) return;
  const p = document.createElement("i"); p.className = "pt";
  p.style.left = Math.random()*100+"vw"; p.style.setProperty("--d",(10+Math.random()*7)+"s"); p.style.setProperty("--dx",(Math.random()*120-60)+"px");
  document.body.appendChild(p); p.onanimationend = ()=>p.remove();
}
if(!reduced) setInterval(petal,1500);

/* hippo */
const hippo = $("hippo"), say = $("say"); let boops = 0, loveT, chompT;
const speak = t => say.textContent = t;
hippo.addEventListener("click",()=>{
  hippo.classList.remove("boop"); void hippo.getBoundingClientRect(); hippo.classList.add("boop");
  boops++; speak(boops===10 ? "senpai noticed you. (ok it was me. hi.)" : boops%5===0 ? `${boops} boops. relentless.` : pick(BOOPS));
  const r = hippo.getBoundingClientRect(); pop("🫧",r.left+r.width/2,r.top+r.height/2);
});
addEventListener("pointermove",e=>{
  const r = hippo.getBoundingClientRect(), dx = e.clientX-(r.left+r.width/2), dy = e.clientY-(r.top+r.height*.35), d = Math.hypot(dx,dy)||1, m = Math.min(5,d/40);
  $("pupils").style.transform = `translate(${dx/d*m}px,${dy/d*m}px)`;
});
/* dog & cat */
[["dog","dogSay",["woof!!","WOOF (hi!!)","*tail wags*"]],["cat","catSay",["mrrp.","mew?","*slow blink*"]]].forEach(([id,sid,lines])=>{
  $(id).onclick = () => { const b = $(id); $(sid).textContent = pick(lines); b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop");
    const r = b.getBoundingClientRect(); pop("💗",r.left+r.width/2,r.top); setTimeout(()=>b.classList.remove("hop"),1500); };
});
/* snack shelf: snack flies into the hippo's mouth, then heart eyes */
SNACKS.forEach(s=>{
  const b = document.createElement("button"); b.className = "snack"; b.setAttribute("aria-label","Toss "+s.label+" to the hippo");
  b.innerHTML = `<svg viewBox="0 0 60 60"><use href="#${s.id}"/></svg>`;
  b.onclick = () => {
    const a = b.getBoundingClientRect(), h = hippo.getBoundingClientRect();
    const t = document.createElement("div"); t.className = "float"; t.style.cssText = `left:${a.left}px;top:${a.top}px;width:54px;height:54px`;
    t.innerHTML = `<svg viewBox="0 0 60 60" width="54" height="54"><use href="#${s.id}"/></svg>`; document.body.appendChild(t);
    const eat = () => { t.remove(); hippo.classList.add("chomp","love"); speak(s.say);
      pop("🌱",h.left+h.width/2,h.top+h.height*.6);
      clearTimeout(chompT); chompT = setTimeout(()=>hippo.classList.remove("chomp"),700);
      clearTimeout(loveT); loveT = setTimeout(()=>hippo.classList.remove("love"),2600); };
    if(reduced) return eat();
    const dx = h.left+h.width/2-a.left-14, dy = h.top+h.height*.75-a.top;
    t.animate([{transform:"translate(0,0) rotate(0)"},{transform:`translate(${dx/2}px,${dy-110}px) rotate(180deg)`,offset:.5},{transform:`translate(${dx}px,${dy}px) rotate(360deg) scale(.4)`}],{duration:650,easing:"ease-in"}).onfinish = eat;
  };
  $("tray").appendChild(b);
});

/* notebook lines */
LINES.forEach((l,i)=>{
  const li = document.createElement("li"), id = "ans"+i;
  li.innerHTML = `<button class="q" aria-expanded="false" aria-controls="${id}">${l.q}</button><div class="a" id="${id}"><div>${l.a}${l.lantern?`<button class="lantern" aria-label="Light the lantern"><svg viewBox="0 0 120 150"><rect x="46" y="116" width="28" height="26" rx="3" fill="#9a97a8"/><rect x="36" y="140" width="48" height="8" rx="3" fill="#7e7b8f"/><rect x="52" y="86" width="16" height="32" fill="#aeabbc"/><rect x="30" y="52" width="60" height="38" rx="3" fill="#b9b6c8"/><rect class="glow" x="40" y="60" width="40" height="22" rx="3" fill="#ffd98a"/><rect x="40" y="60" width="40" height="22" rx="3" fill="#34304a" fill-opacity=".25"/><path d="M14 52q46-30 92 0z" fill="#8a879c"/><circle cx="60" cy="24" r="6" fill="#7e7b8f"/><circle class="glow" cx="60" cy="71" r="38" fill="#ffd98a" fill-opacity=".3"/></svg></button><span class="lsay"></span>`:""}</div></div>`;
  const q = li.querySelector(".q"); q.onclick = () => q.setAttribute("aria-expanded", q.getAttribute("aria-expanded")!=="true");
  if(l.lantern){ let n = 0; const lb = li.querySelector(".lantern"); lb.onclick = () => { lb.classList.add("lit"); li.querySelector(".lsay").textContent = " "+LANTERN[n++%3];
    for(let k=0;k<5;k++) setTimeout(petal,k*250); }; }
  $("list").appendChild(li);
});

/* tiny kid */
const kid = $("kid"); let joy = 1, faceT, napT;
const FACES = ["happy","sleep","chew","peek","pop","play"];
function setFace(c,ms){ clearTimeout(faceT); kid.classList.remove(...FACES); if(c) kid.classList.add(c); if(ms) faceT = setTimeout(()=>kid.classList.remove(...FACES),ms); }
function hearts(){ document.querySelectorAll("#hearts span").forEach((s,i)=>s.classList.toggle("on",i<joy)); }
document.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{
  const k = b.dataset.act, a = KID[k]; clearTimeout(napT);
  if(k==="plush") kid.classList.add("has-plush");
  setFace(a.face,a.ms); $("kidSay").textContent = pick(a.say);
  const r = kid.getBoundingClientRect(); pop(a.pop,r.left+r.width/2,r.top+30);
  if(k==="peek") setTimeout(()=>kid.classList.add("pop","happy"),1000);
  if(k==="nap") napT = setTimeout(()=>{ $("kidSay").textContent = "that was a GOOD nap. hi again!!"; setFace("happy",1500); },3500);
  joy = Math.min(5,joy+a.d); hearts();
  if(joy===5){ setTimeout(()=>{ $("kidSay").textContent = "everybody is SO happy right now. (you did that.)"; ["💖","✨","💖"].forEach((s,i)=>setTimeout(()=>pop(s,r.left+30+i*55,r.top+10),i*150)); joy = 3; setTimeout(hearts,1500); },k==="nap"?3600:900); }
});
hearts();

/* note jar */
let ni = Math.floor(Math.random()*NOTES.length);
$("jar").onclick = () => { const s = $("slip"); s.textContent = NOTES[ni++%NOTES.length]; s.classList.remove("new"); void s.offsetWidth; s.classList.add("new"); };

/* envelope */
$("envBtn").onclick = () => {
  const o = $("letter").classList.toggle("open"); $("envBtn").setAttribute("aria-expanded",o);
  $("envBtn").textContent = o ? "close it up" : "open this, "+NAME;
  if(o) setTimeout(()=>$("letter").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"}),300);
};
