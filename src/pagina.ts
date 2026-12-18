// pagina.ts — trilingual bracket-tree-wall dashboard (EN default, PT, ES).
export const DICIONARIOS = {
  "en": {
    "title": "Tournament Bracket Builder",
    "slogan": "Seeded brackets and group stages on a bracket tree wall",
    "wall": "BRACKET TREE WALL",
    "entrants": "Entrants (one per line, seed order)",
    "format": "Format",
    "single": "Single elimination",
    "groups": "Groups + knockout",
    "groupsize": "Group size",
    "advance": "Advance per group",
    "build": "Build bracket",
    "reset": "Reset demo",
    "champion": "Champion",
    "byes": "byes",
    "bracket": "bracket",
    "played": "matches played",
    "bye": "bye",
    "tbd": "TBD",
    "clickhint": "Click a name to advance it as the match winner; click again to undo.",
    "group": "Group",
    "pts": "pts",
    "qualifiers": "Qualifiers",
    "fixtures": "fixtures",
    "footer": "Local and private · 127.0.0.1:17970 · zero dependencies · fictional demo data",
    "error": "Could not build: ",
    "round_final": "Final",
    "round_semifinals": "Semifinals",
    "round_quarterfinals": "Quarterfinals",
    "round_of": "Round of {n}",
    "seed": "seed",
    "winner": "winner"
  },
  "pt": {
    "title": "Construtor de Chaveamento",
    "slogan": "Chaves semeadas e fase de grupos numa parede de chaveamento",
    "wall": "PAREDE DE CHAVEAMENTO",
    "entrants": "Participantes (um por linha, ordem de cabeça de chave)",
    "format": "Formato",
    "single": "Eliminatória simples",
    "groups": "Grupos + mata-mata",
    "groupsize": "Tamanho do grupo",
    "advance": "Classificam por grupo",
    "build": "Montar chave",
    "reset": "Restaurar demo",
    "champion": "Campeão",
    "byes": "folgas",
    "bracket": "chave",
    "played": "jogos disputados",
    "bye": "folga",
    "tbd": "a definir",
    "clickhint": "Clique num nome para avançá-lo como vencedor do jogo; clique de novo para desfazer.",
    "group": "Grupo",
    "pts": "pts",
    "qualifiers": "Classificados",
    "fixtures": "jogos",
    "footer": "Local e privado · 127.0.0.1:17970 · zero dependências · dados fictícios de demonstração",
    "error": "Não foi possível montar: ",
    "round_final": "Final",
    "round_semifinals": "Semifinais",
    "round_quarterfinals": "Quartas de final",
    "round_of": "Oitavas/rodada de {n}",
    "seed": "cabeça",
    "winner": "vencedor"
  },
  "es": {
    "title": "Constructor de Cuadros",
    "slogan": "Cuadros sembrados y fase de grupos en un muro de llaves",
    "wall": "MURO DE LLAVES",
    "entrants": "Participantes (uno por línea, orden de cabeza de serie)",
    "format": "Formato",
    "single": "Eliminación simple",
    "groups": "Grupos + eliminatorias",
    "groupsize": "Tamaño del grupo",
    "advance": "Clasifican por grupo",
    "build": "Crear cuadro",
    "reset": "Restablecer demo",
    "champion": "Campeón",
    "byes": "descansos",
    "bracket": "cuadro",
    "played": "partidos jugados",
    "bye": "descanso",
    "tbd": "por definir",
    "clickhint": "Haz clic en un nombre para avanzarlo como ganador del partido; clic otra vez para deshacer.",
    "group": "Grupo",
    "pts": "pts",
    "qualifiers": "Clasificados",
    "fixtures": "partidos",
    "footer": "Local y privado · 127.0.0.1:17970 · cero dependencias · datos ficticios de demostración",
    "error": "No se pudo crear: ",
    "round_final": "Final",
    "round_semifinals": "Semifinales",
    "round_quarterfinals": "Cuartos de final",
    "round_of": "Ronda de {n}",
    "seed": "cabeza",
    "winner": "ganador"
  }
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1797 — Tournament Bracket Builder</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 12% -10%,#3d1620 0,transparent 60%),radial-gradient(800px 480px at 95% 0,#12202e 0,transparent 55%),#100809;color:#f7ecec}
.wrap{max-width:1360px;margin:0 auto;padding:26px 20px 40px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:0}
.logo{width:68px;height:68px;border-radius:18px;background:linear-gradient(145deg,#f87171,#991b1b);display:grid;place-items:center;font-weight:800;font-size:20px;color:#2a0808;box-shadow:0 10px 30px rgba(248,113,113,.35)}
h1{margin:0;font-size:clamp(24px,4vw,38px);letter-spacing:-.02em}
.slogan{color:#cbb3b3;margin-top:4px}
.langs{display:flex;gap:8px;flex-wrap:wrap}
.langs button{border:1px solid #6b3a3a;background:rgba(255,255,255,.05);color:#f0dede;border-radius:999px;padding:9px 16px;font-weight:700;cursor:pointer}
.langs button.on{background:#f87171;color:#2a0808;border-color:#f87171}
.pills{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0}
.pill{background:rgba(255,255,255,.06);border:1px solid rgba(248,113,113,.4);border-radius:999px;padding:10px 18px;font-weight:700}
.pill b{color:#f87171}
.card{background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(248,113,113,.28);border-radius:24px;padding:20px;backdrop-filter:blur(8px);margin-bottom:18px}
.card h2{margin:0 0 14px;font-size:13px;letter-spacing:.16em;color:#f87171}
.wall{display:flex;gap:26px;overflow-x:auto;padding-bottom:10px}
.col{display:flex;flex-direction:column;justify-content:space-around;gap:14px;min-width:230px;flex:1}
.col h3{margin:0;text-align:center;font-size:13px;letter-spacing:.14em;color:#cbb3b3;text-transform:uppercase}
.match{background:rgba(0,0,0,.32);border:1px solid rgba(248,113,113,.35);border-radius:16px;padding:8px;position:relative}
.match::after{content:"";position:absolute;right:-27px;top:50%;width:26px;height:2px;background:rgba(248,113,113,.45)}
.col:last-child .match::after{display:none}
.slot{display:flex;gap:9px;align-items:center;width:100%;text-align:left;background:transparent;border:0;color:#f7ecec;font:inherit;padding:9px 10px;border-radius:11px;cursor:pointer}
.slot:hover{background:rgba(248,113,113,.14)}
.slot .seed{background:#f87171;color:#2a0808;font-weight:800;border-radius:8px;min-width:30px;text-align:center;padding:2px 0;font-size:13px}
.slot.win{background:rgba(248,113,113,.2);font-weight:800}
.slot.dim{color:#a98f8f;cursor:default}
.grid{display:grid;grid-template-columns:minmax(300px,1fr) minmax(300px,1.4fr);gap:18px}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
label{font-size:13px;color:#cbb3b3;display:grid;gap:6px;margin-bottom:12px}
textarea,select,input{background:rgba(0,0,0,.35);border:1px solid #6b3a3a;color:#f7ecec;border-radius:12px;padding:10px;font:inherit;min-width:0;width:100%}
textarea{min-height:190px;resize:vertical}
.row{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}
.btns{display:flex;flex-wrap:wrap;gap:10px}
button.act{background:#f87171;color:#2a0808;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#f87171;border:1px solid #f87171;border-radius:999px;padding:11px 22px;font-weight:700;cursor:pointer}
.groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.group{background:rgba(0,0,0,.28);border-radius:16px;padding:14px}
.group h3{margin:0 0 10px;color:#f87171}
.group .line{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.07)}
.hint{color:#cbb3b3;font-size:14px}
.err{color:#fca5a5;font-weight:700;margin-top:10px}
footer{color:#a98f8f;margin-top:8px;font-size:13px}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="logo">1797</div>
    <div><h1 data-i18n="title"></h1><div class="slogan" data-i18n="slogan"></div></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
  </nav>
</header>
<div class="pills" id="pills"></div>
<section class="card"><h2 data-i18n="wall"></h2>
  <p class="hint" data-i18n="clickhint"></p>
  <div class="wall" id="wall"></div>
</section>
<div id="groups"></div>
<div class="grid">
  <section class="card">
    <label><span data-i18n="entrants"></span><textarea id="entrants"></textarea></label>
    <div class="row">
      <label><span data-i18n="format"></span><select id="format">
        <option value="single"></option><option value="groups"></option></select></label>
      <label><span data-i18n="groupsize"></span><input id="groupsize" type="number" min="3" max="8" value="4"></label>
      <label><span data-i18n="advance"></span><input id="advance" type="number" min="1" max="7" value="2"></label>
    </div>
    <div class="btns"><button class="act" id="buildbtn" data-i18n="build"></button>
    <button class="ghost" id="resetbtn" data-i18n="reset"></button></div>
    <div class="err" id="err"></div>
  </section>
  <section class="card"><h2 data-i18n="qualifiers"></h2><div id="quals" class="hint"></div></section>
</div>
<footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const I18N=JSON.parse(document.getElementById("i18n-data").textContent);
let lang=localStorage.getItem("ara1797-lang") || "en";
let report=null;
function t(k){return I18N[lang][k]||k}
function roundLabel(name){
  if(name==="Final")return t("round_final");
  if(name==="Semifinals")return t("round_semifinals");
  if(name==="Quarterfinals")return t("round_quarterfinals");
  const m=name.match(/Round of (\\d+)/);return m?t("round_of").replace("{n}",m[1]):name;
}
function slotHtml(m,s,isBye){
  if(isBye)return '<button class="slot dim" disabled><span class="seed">–</span>'+t("bye")+"</button>";
  if(!s)return '<button class="slot dim" disabled><span class="seed">?</span>'+t("tbd")+"</button>";
  const win=m.winner===s.name;
  return '<button class="slot'+(win?" win":"")+'" data-match="'+m.id+'" data-name="'+s.name.replace(/"/g,"&quot;")+'"><span class="seed">'+s.seed+"</span>"+s.name+(win?" ★":"")+"</button>";
}
function render(){
  if(!report)return;const r=report;
  document.getElementById("pills").innerHTML=
    '<span class="pill">'+r.title+"</span>"+
    '<span class="pill">'+r.entrants.length+" · "+t("bracket")+" "+r.bracketSize+" · "+r.byes+" "+t("byes")+"</span>"+
    '<span class="pill">'+t("played")+": <b>"+r.matchesPlayed+"/"+r.matchesTotal+"</b></span>"+
    (r.champion?'<span class="pill">★ '+t("champion")+": <b>"+r.champion+"</b></span>":"");
  document.getElementById("wall").innerHTML=r.rounds.map(function(round){
    return '<div class="col"><h3>'+roundLabel(round.name)+"</h3>"+round.matches.map(function(m){
      return '<div class="match">'+slotHtml(m,m.a,false)+slotHtml(m,m.b,m.bye)+"</div>"}).join("")+"</div>"}).join("");
  document.querySelectorAll(".slot[data-match]").forEach(function(b){
    b.addEventListener("click",function(){toggleWinner(b.dataset.match,b.dataset.name)})});
  const g=document.getElementById("groups");
  if(r.groups&&r.groups.length){
    g.innerHTML='<section class="card"><h2>'+t("group")+'s</h2><div class="groups">'+r.groups.map(function(gr){
      return '<div class="group"><h3>'+t("group")+" "+gr.name+"</h3>"+gr.standings.map(function(s,i){
        return '<div class="line"><span>'+(i+1)+". "+s.name+"</span><b>"+s.points+" "+t("pts")+"</b></div>"}).join("")+
        '<div class="hint">'+gr.fixtures.length+" "+t("fixtures")+"</div></div>"}).join("")+"</div></section>";
  } else g.innerHTML="";
  document.getElementById("quals").textContent=(r.qualifiers&&r.qualifiers.length)?
    r.qualifiers.map(function(q){return q.seed+". "+q.name}).join(" · "):"—";
  document.querySelectorAll("#format option").forEach(function(o){o.textContent=t(o.value)});
}
function post(input){
  return fetch("/api/bracket",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(input)})
    .then(function(x){return x.json().then(function(j){return{ok:x.ok,j:j}})})
    .then(function(res){
      if(res.ok){report=res.j;document.getElementById("err").textContent="";render()}
      else document.getElementById("err").textContent=t("error")+(res.j.error||"");
    });
}
function toggleWinner(matchId,name){
  if(!report)return;
  const input=JSON.parse(JSON.stringify(report.input));
  input.results=input.results||{};
  if(input.results[matchId]===name){
    // Undo this and every later round that depended on it.
    const round=parseInt(matchId.slice(1),10);
    Object.keys(input.results).forEach(function(k){
      if(parseInt(k.slice(1),10)>=round)delete input.results[k]});
  } else input.results[matchId]=name;
  post(input);
}
function applyLang(l){
  lang=l;localStorage.setItem("ara1797-lang",l);document.documentElement.lang=l==="pt"?"pt-BR":l;
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.dataset.i18n)});
  document.querySelectorAll(".langs button").forEach(function(b){b.classList.toggle("on",b.dataset.lang===l)});
  render();
}
document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){applyLang(b.dataset.lang)})});
function loadDemo(){
  fetch("/api/demo").then(function(x){return x.json()}).then(function(r){
    report=r;
    document.getElementById("entrants").value=r.entrants.map(function(e){return e.name}).join("\\n");
    document.getElementById("format").value=r.format;
    document.getElementById("err").textContent="";render();
  });
}
document.getElementById("buildbtn").addEventListener("click",function(){
  const names=document.getElementById("entrants").value.split("\\n").map(function(s){return s.trim()}).filter(Boolean);
  post({title:report?report.title:"Tournament",format:document.getElementById("format").value,
    entrants:names,groupSize:parseInt(document.getElementById("groupsize").value,10)||4,
    advancePerGroup:parseInt(document.getElementById("advance").value,10)||2,results:{}});
});
document.getElementById("resetbtn").addEventListener("click",loadDemo);
applyLang(lang);loadDemo();
</script>
</body>
</html>
`;
}
