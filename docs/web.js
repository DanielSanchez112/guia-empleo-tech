const T={
es:{otro:"English",saltar:"Ir al cartel",titulo:"Busco trabajo en tecnología: tu guía gratis para usar con IA",
lema:"Llena tu cartel y llévate una guía hecha para ti.",
como:"La pegas en ChatGPT, Claude o Gemini y tu IA te acompaña: qué estudiar, qué proyecto hacer, cómo mejorar tu CV, dónde buscar y cómo practicar entrevistas. Es gratis y no pide cuenta.",
busco:"Busco trabajo en",pista:"¿No sabes qué puesto? Deja «tecnología» y tu IA te ayudará a elegir.",
s1:"Hoy",s2:". Tengo",s3:"horas libres por semana. Busco en",s4:", y en inglés",
puesto:"Puesto que te interesa",situacion:"Tu situación",horas:"Horas libres por semana",pais:"País donde buscas (opcional)",ingles:"Nivel de inglés",etapa:"Lo que necesitas ahora",sabe:"Lo que sabes hacer",
ejpais:"mi país…",ejsabe:"atender clientes, Excel, un poco de Python…",sabeT:"Sé hacer esto (también cuentan otros trabajos):",etapaT:"Arranca la tira de lo que necesitas ahora",
crear:"Crear mi guía",privado:"Tus respuestas no salen de esta página. No escribas teléfono, dirección, documentos ni datos de tu empresa.",
h2:"Tu guía está lista",p1:"Copia la guía. Si tu chat dice que es muy larga, descárgala y adjúntala.",copiar:"Copiar guía",bajar:"Descargar guía",p2:"Abre un chat nuevo en la IA que uses.",p3:"Pega la guía y envíala. Tu IA te hará unas preguntas y te dará una acción para hoy.",
ver:"Ver el texto de la guía",texto:"Texto de tu guía",copiado:"Guía copiada. Ahora pégala en tu chat.",nocopia:"No se pudo copiar. Usa «Descargar guía» o copia el texto de abajo.",bajado:"Guía descargada. Adjúntala en tu chat y escribe: «Sigue esta guía conmigo».",
h3:"¿Usas herramientas de programación con IA?",skills:"Con Node.js instalado, este comando agrega las siete skills a Claude Code, Codex, Cursor, Gemini CLI y otras:",
zip:"Descargar las skills para la app de Claude",zipT:"Sube cada archivo por separado. Empieza con empleo-tech.",
pie:"Gratis y de código abierto. Orienta, pero no garantiza un empleo.",codigo:"Ver el código",todo:"Descargar la guía completa",
persona:"Sobre mí",msg:"Hola. Quiero que sigas esta guía conmigo. Usa mis respuestas, pregúntame solo lo que falte y dame una acción para hoy.",vacio:"sin responder",nose:"todavía no sé qué puesto",
op:{puesto:["tecnología","backend","frontend","IA","análisis de datos","QA","DevOps y nube","otro puesto"],
situacion:["empiezo de cero","quiero cambiar de carrera","estudio o acabo de egresar","perdí mi trabajo y necesito ingresos","tengo trabajo y quiero algo mejor","quiero subir de nivel","busco trabajo remoto para otro país","vuelvo después de una pausa"],
horas:["2 a 4","5 a 10","15 o más"],ingles:["casi no entiendo","leo textos técnicos","puedo conversar","puedo trabajar"],
etapa:["Empezar","Elegir puesto","Aprender","Hacer proyecto","Mejorar mi CV","Ver vacantes","Entrevistas","Todo"]}},
en:{otro:"Español",saltar:"Skip to the poster",titulo:"Looking for work in tech: your free guide to use with AI",
lema:"Fill in your poster and take home a guide made for you.",
como:"Paste it into ChatGPT, Claude or Gemini and your AI will help you work out what to study, what to build, how to improve your resume, where to look and how to practice interviews. It's free, with no account.",
busco:"Looking for work in",pista:"Not sure which role? Leave “tech” and your AI will help you choose.",
s1:"Right now",s2:". I have",s3:"free hours a week. I'm looking in",s4:", and in English",
puesto:"Role you're interested in",situacion:"Your situation",horas:"Free hours per week",pais:"Country where you're looking (optional)",ingles:"English level",etapa:"What you need now",sabe:"What you can do",
ejpais:"my country…",ejsabe:"customer service, Excel, a little Python…",sabeT:"I can do this (other kinds of work count too):",etapaT:"Tear off what you need now",
crear:"Create my guide",privado:"Your answers never leave this page. Don't include your phone, address, ID numbers or company data.",
h2:"Your guide is ready",p1:"Copy the guide. If your chat says it's too long, download it and attach it.",copiar:"Copy guide",bajar:"Download guide",p2:"Open a new chat in the AI you use.",p3:"Paste the guide and send it. It's written in Spanish, but your AI will reply in English, ask a few questions and give you one action for today.",
ver:"See the guide text",texto:"Your guide text",copiado:"Guide copied. Now paste it into your chat.",nocopia:"Couldn't copy. Use “Download guide” or copy the text below.",bajado:"Guide downloaded. Attach it to your chat and write: “Follow this guide with me in English.”",
h3:"Do you use AI coding tools?",skills:"With Node.js installed, this command adds the seven skills to Claude Code, Codex, Cursor, Gemini CLI and others:",
zip:"Download the skills for the Claude app",zipT:"Upload each file separately. Start with empleo-tech.",
pie:"Free and open source. It offers guidance, but can't guarantee a job.",codigo:"See the code",todo:"Download the full guide",
persona:"About me",msg:"Hi. I want you to follow this guide with me, in English. Use my answers, ask only for what's missing and give me one action for today.",vacio:"not answered",nose:"I don't know which role yet",
op:{puesto:["tech","backend","frontend","AI","data analysis","QA","DevOps & cloud","another role"],
situacion:["I'm starting from zero","I want to change careers","I'm a student or recent graduate","I lost my job and need income","I have a job and want a better one","I want to reach the next level","I want a remote job in another country","I'm returning after a break"],
horas:["2 to 4","5 to 10","15 or more"],ingles:["I know very little","I read technical texts","I can hold a conversation","I can work"],
etapa:["Get started","Choose a role","Learn","Build a project","Fix my resume","Find jobs","Interviews","Everything"]}}};
// Mismo orden que T.op.puesto y T.op.etapa.
const PUESTOS=[null,"backend","frontend","ai-engineer","analisis-de-datos","qa","devops",null];
const ETAPAS=[["elegir-puesto-tech","plan-de-estudio-tech"],["elegir-puesto-tech"],["plan-de-estudio-tech"],["proyecto-portafolio-tech"],["cv-y-perfil-tech"],["buscar-vacantes-tech"],["entrevistas-tech"],GUIA.orden.slice(1)];
const LISTAS=["puesto","situacion","horas","ingles"];
const $=s=>document.querySelector(s),f=$("#f");
let L=(navigator.language||"es").startsWith("en")?"en":"es";

$("#tiras").append(...ETAPAS.map((_,i)=>{const l=document.createElement("label"),r=document.createElement("input");r.type="radio";r.name="etapa";r.value=i;r.checked=!i;l.append(r,document.createElement("span"));return l}));
$("#zips").append(...GUIA.orden.map(s=>{const li=document.createElement("li"),a=document.createElement("a");a.href=`descargas/${s}.zip`;a.textContent=s;a.download="";li.append(a);return li}));

function pintar(){
  const t=T[L];
  document.documentElement.lang=L;document.title=t.titulo;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll("[data-l]").forEach(e=>e.setAttribute("aria-label",t[e.dataset.l]));
  document.querySelectorAll("[data-p]").forEach(e=>e.placeholder=t[e.dataset.p]);
  for(const c of LISTAS){const i=Math.max(0,f[c].selectedIndex);f[c].replaceChildren(...t.op[c].map((x,n)=>new Option(x,n)));f[c].selectedIndex=i}
  document.querySelectorAll("#tiras span").forEach((e,i)=>e.textContent=t.op.etapa[i]);
  $("#idioma").textContent=t.otro;$("#idioma").lang=L==="es"?"en":"es";
  cambio();
}
function cambio(){$("#cartel").dataset.color=f.puesto.value%4;$("#res").hidden=true;$("#estado").textContent=""}
function guia(){
  const t=T[L],p=PUESTOS[f.puesto.value],elegidas=["empleo-tech",...ETAPAS[f.etapa.value]];
  const linea=(n,v)=>`- ${t[n]}: ${v.trim()||t.vacio}`;
  const yo=[linea("puesto",f.puesto.value==="0"?t.nose:t.op.puesto[f.puesto.value]),...["situacion","horas","etapa","ingles"].map(c=>linea(c,t.op[c][f[c].value])),linea("pais",f.pais.value),linea("sabe",f.sabe.value)];
  const arch=Object.entries(GUIA.archivos).filter(([r])=>elegidas.includes(r.split("/")[0])&&(!r.includes("/puesto-")||r.endsWith(`/puesto-${p}.md`)));
  return `${t.msg}\n\n## ${t.persona}\n\n${yo.join("\n")}\n\n${GUIA.intro}`+arch.map(([r,x])=>`\n\n===== ARCHIVO: ${r} =====\n\n${x.trim()}\n`).join("");
}
f.addEventListener("submit",e=>{e.preventDefault();$("#salida").value=guia();$("#estado").textContent="";$("#res").hidden=false;$("#listo").focus({preventScroll:true});$("#res").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
f.addEventListener("input",cambio);
$("#idioma").addEventListener("click",()=>{L=L==="es"?"en":"es";pintar()});
$("#copiar").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#salida").value);$("#estado").textContent=T[L].copiado}catch{$("#res details").open=true;$("#salida").select();$("#estado").textContent=T[L].nocopia}});
$("#bajar").addEventListener("click",()=>{const a=document.createElement("a"),u=URL.createObjectURL(new Blob([$("#salida").value],{type:"text/markdown"}));a.href=u;a.download=L==="es"?"mi-guia-tech.md":"my-tech-guide.md";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$("#estado").textContent=T[L].bajado});
pintar();
