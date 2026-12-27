const T={
es:{otro:"English",saltar:"Ir al formulario",marca:"Guía de empleo tech",titulo:"Un plan claro para trabajar en tecnología",
intro:"Cuéntanos dónde estás. Te damos una guía gratuita para que ChatGPT, Claude o Gemini te acompañe paso a paso.",
situacion:"Tu situación",puesto:"Puesto que te interesa",horas:"Horas libres por semana",ingles:"Nivel de inglés",etapa:"Lo que necesitas ahora",pais:"País donde buscas (opcional)",sabe:"Lo que ya sabes hacer (opcional)",
ejpais:"México…",ejsabe:"Atender clientes, Excel, un poco de Python…",crear:"Crear mi guía",
privado:"Tus respuestas no salen de esta página. No escribas teléfono, dirección, documentos ni datos de tu empresa.",
planT:"Así se vería tu plan",planN:"Es un ejemplo. Tu IA lo ajustará contigo.",hoyT:"Tu acción de hoy",porSemana:"horas por semana",
listoT:"Tu guía está lista",p1:"Copia la guía. Si tu chat dice que es muy larga, descárgala y adjúntala.",copiar:"Copiar guía",bajar:"Descargar",p2:"Abre un chat nuevo en la IA que uses.",p3:"Pega la guía y envíala. Tu IA te hará unas preguntas y te dará una acción para hoy.",
ver:"Ver el texto de la guía",texto:"Texto de tu guía",copiado:"Guía copiada. Ahora pégala en tu chat.",nocopia:"No se pudo copiar. Descarga la guía o copia el texto de abajo.",bajado:"Guía descargada. Adjúntala en tu chat y escribe: «Sigue esta guía conmigo».",
skillsT:"¿Programas con ayuda de IA?",skills:"Con Node.js instalado, este comando agrega las siete skills a Claude Code, Codex, Cursor, Gemini CLI y otras herramientas.",
appT:"¿Usas la app de Claude?",app:"Descarga las skills y sube cada archivo por separado. Empieza con empleo-tech.",ver7:"Ver las siete skills",
pie:"Gratis y de código abierto. Orienta, pero no garantiza un empleo.",codigo:"Ver el código",todo:"Descargar la guía completa",
persona:"Sobre mí",msg:"Hola. Quiero que sigas esta guía conmigo. Usa mis respuestas, pregúntame solo lo que falte y dame una acción para hoy.",vacio:"sin responder",
op:{situacion:["Empiezo de cero","Quiero cambiar de carrera","Estudio o acabo de egresar","Perdí mi trabajo y necesito ingresos","Tengo trabajo y quiero algo mejor","Quiero subir de nivel","Busco trabajo remoto para otro país","Vuelvo después de una pausa"],
puesto:["Todavía no sé","Backend","Frontend","IA (AI engineer)","Análisis de datos","QA","DevOps y nube","Otro puesto"],horas:["2 a 4","5 a 10","15 o más"],ingles:["Casi no entiendo","Leo textos técnicos","Puedo conversar","Puedo trabajar en inglés"],
etapa:["Empezar: diagnóstico y plan","Elegir puesto","Aprender o repasar","Crear un proyecto","Mejorar mi CV y perfiles","Buscar vacantes","Preparar entrevistas","Todo el proceso"]},
bases:"Estudiar sus bases",
probar:p=>`Probar ${p} con una tarea corta`,
pasos:[["Probar dos puestos con tareas cortas","Estudiar las bases del que elijas","Un proyecto pequeño y luego uno mediano","CV, vacantes junior y prácticas","Simulacros de entrevista"],
["Listar lo que ya haces bien","Buscar puestos donde eso sume","Estudiar solo lo que te falta","Un proyecto sobre la industria que conoces","Un CV que una tus dos carreras"],
["Convertir una tarea o tesis en proyecto público","CV de una página","Prácticas y programas para egresados","Practicar entrevistas de fundamentos"],
["Revisar tus ahorros y los apoyos por desempleo","Actualizar tu CV y avisar a tus contactos","Postularte primero a puestos parecidos","Buscar ingresos cortos en paralelo","Estudiar solo lo que piden esas vacantes"],
["Definir qué debe cambiar","Reunir logros que puedas medir","Comparar tu perfil con 10 vacantes","Cerrar una o dos brechas","Buscar con discreción y practicar entrevistas"],
["Leer vacantes del siguiente nivel","Identificar qué te falta demostrar","Conseguirlo en tu trabajo o en un proyecto","Practicar diseño de sistemas y entrevistas"],
["Confirmar que acepten tu país","Practicar inglés hablado para el puesto","CV en inglés y muestras de tu trabajo","Revisar horario, contrato, impuestos y pago"],
["Distinguir lo que olvidaste de lo nuevo","Un proyecto corto para actualizarte","Explicar la pausa en pocas palabras","Programas de regreso y vacantes de tu nivel"]],
hoyPuesto:["Elige dos puestos que te den curiosidad y lee tres vacantes de cada uno.","Abre una API pública y resume tres datos de su respuesta.","Crea una tarjeta de perfil con HTML y CSS.","Prueba 10 casos con una misma instrucción y anota los fallos.","Responde tres preguntas con una hoja de datos.","Escribe 10 pruebas para un formulario.","Usa la terminal para buscar errores en un registro.","Lee tres vacantes de ese puesto y anota lo que se repite."],
hoyEtapa:[,,"Elige un tema y resuelve un ejercicio sin ayuda.","Escribe quién usará tu proyecto y sus tres funciones.","Escribe tres logros reales, con números si los tienes.","Guarda tres vacantes y marca qué requisitos cumples.","Grábate presentándote en un minuto."]},
en:{otro:"Español",saltar:"Skip to the form",marca:"Tech career guide",titulo:"A clear plan for working in tech",
intro:"Tell us where you are. You'll get a free guide so ChatGPT, Claude or Gemini can help you step by step.",
situacion:"Your situation",puesto:"Role you're interested in",horas:"Free hours per week",ingles:"English level",etapa:"What you need now",pais:"Country where you're looking (optional)",sabe:"What you can already do (optional)",
ejpais:"Canada…",ejsabe:"Customer service, Excel, a little Python…",crear:"Create my guide",
privado:"Your answers never leave this page. Don't include your phone, address, ID numbers or company data.",
planT:"What your plan could look like",planN:"This is an example. Your AI will adjust it with you.",hoyT:"Your action for today",porSemana:"hours per week",
listoT:"Your guide is ready",p1:"Copy the guide. If your chat says it's too long, download it and attach it.",copiar:"Copy guide",bajar:"Download",p2:"Open a new chat in the AI you use.",p3:"Paste the guide and send it. It's written in Spanish, but your AI will reply in English, ask a few questions and give you one action for today.",
ver:"See the guide text",texto:"Your guide text",copiado:"Guide copied. Now paste it into your chat.",nocopia:"Couldn't copy. Download the guide or copy the text below.",bajado:"Guide downloaded. Attach it to your chat and write: “Follow this guide with me in English.”",
skillsT:"Do you code with AI?",skills:"With Node.js installed, this command adds the seven skills to Claude Code, Codex, Cursor, Gemini CLI and other tools.",
appT:"Do you use the Claude app?",app:"Download the skills and upload each file separately. Start with empleo-tech.",ver7:"See the seven skills",
pie:"Free and open source. It offers guidance, but can't guarantee a job.",codigo:"See the code",todo:"Download the full guide",
persona:"About me",msg:"Hi. I want you to follow this guide with me, in English. Use my answers, ask only for what's missing and give me one action for today.",vacio:"not answered",
op:{situacion:["I'm starting from zero","I want to change careers","I'm a student or recent graduate","I lost my job and need income","I have a job and want a better one","I want to reach the next level","I want a remote job in another country","I'm returning after a break"],
puesto:["I don't know yet","Backend","Frontend","AI engineer","Data analysis","QA","DevOps and cloud","Another role"],horas:["2 to 4","5 to 10","15 or more"],ingles:["I know very little","I read technical texts","I can hold a conversation","I can work in English"],
etapa:["Get started: diagnosis and plan","Choose a role","Learn or review","Build a project","Improve my resume and profiles","Find jobs","Prepare for interviews","The whole process"]},
bases:"Learn the basics",
probar:p=>`Try ${p} with a short task`,
pasos:[["Try two roles with short tasks","Learn the basics of the one you choose","A small project, then a medium one","Resume, junior jobs and internships","Mock interviews"],
["List what you already do well","Look for roles where it counts","Study only what's missing","A project about the industry you know","A resume that connects both careers"],
["Turn an assignment or thesis into a public project","A one-page resume","Internships and graduate programs","Practice interviews on the fundamentals"],
["Check your savings and unemployment support","Update your resume and tell your contacts","Apply to similar roles first","Look for short-term income alongside","Study only what those jobs ask for"],
["Decide what needs to change","Gather results you can measure","Compare your profile with 10 job ads","Close one or two gaps","Search discreetly and practice interviews"],
["Read job ads for the next level","Work out what you still need to show","Get it at work or through a project","Practice system design and interviews"],
["Confirm they hire in your country","Practice spoken English for the role","A resume in English and work samples","Check hours, contract, taxes and payment"],
["Separate what you forgot from what's new","A short project to catch up","Explain the break in a few words","Return programs and jobs at your level"]],
hoyPuesto:["Pick two roles you're curious about and read three job ads for each.","Open a public API and summarize three facts from its response.","Build a profile card with HTML and CSS.","Try 10 cases with the same prompt and note what fails.","Answer three questions using a spreadsheet.","Write 10 tests for a form.","Use the terminal to find errors in a log file.","Read three job ads for that role and note what repeats."],
hoyEtapa:[,,"Pick a topic and solve one exercise without help.","Write down who will use your project and its three features.","Write three real achievements, with numbers if you have them.","Save three job ads and mark which requirements you meet.","Record yourself giving a one-minute introduction."]}};
// Mismo orden que T.op.puesto y T.op.etapa.
const PUESTOS=[null,"backend","frontend","ai-engineer","analisis-de-datos","qa","devops",null];
const ETAPAS=[["elegir-puesto-tech","plan-de-estudio-tech"],["elegir-puesto-tech"],["plan-de-estudio-tech"],["proyecto-portafolio-tech"],["cv-y-perfil-tech"],["buscar-vacantes-tech"],["entrevistas-tech"],GUIA.orden.slice(1)];
// Con experiencia, la primera acción es el CV (4) o leer vacantes (5), no un ejercicio básico.
const HOY_SITUACION=[,,,4,4,5,5];
const LISTAS=["situacion","puesto","horas","ingles","etapa"];
const $=s=>document.querySelector(s),f=$("#f");
let L=(navigator.language||"es").startsWith("en")?"en":"es";

$("#zips").append(...GUIA.orden.map(s=>{const li=document.createElement("li"),a=document.createElement("a");a.href=`descargas/${s}.zip`;a.textContent=s;a.download="";li.append(a);return li}));

function pintar(){
  const t=T[L];
  document.documentElement.lang=L;document.title=t.marca;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll("[data-l]").forEach(e=>e.setAttribute("aria-label",t[e.dataset.l]));
  document.querySelectorAll("[data-p]").forEach(e=>e.placeholder=t[e.dataset.p]);
  for(const c of LISTAS){const i=Math.max(0,f[c].selectedIndex);f[c].replaceChildren(...t.op[c].map((x,n)=>new Option(x,n)));f[c].selectedIndex=i}
  $("#idioma").textContent=t.otro;$("#idioma").lang=L==="es"?"en":"es";
  plan();
}
function plan(){
  const t=T[L],p=+f.puesto.value,pasos=[...t.pasos[f.situacion.value]];
  if(f.situacion.value==="0"&&PUESTOS[p]){pasos[0]=t.probar(t.op.puesto[p]);pasos[1]=t.bases}
  $("#resumen").textContent=`${p?t.op.puesto[p]+", ":""}${t.op.horas[f.horas.value]} ${t.porSemana}`;
  $("#pasos").replaceChildren(...pasos.map(x=>{const li=document.createElement("li");li.textContent=x;return li}));
  $("#hoy").textContent=t.hoyEtapa[f.etapa.value]||f.etapa.value!=="1"&&t.hoyEtapa[HOY_SITUACION[f.situacion.value]]||t.hoyPuesto[p];
  $("#plan").hidden=false;$("#res").hidden=true;$("#estado").textContent="";
}
function guia(){
  const t=T[L],p=PUESTOS[f.puesto.value],elegidas=["empleo-tech",...ETAPAS[f.etapa.value]];
  const linea=(n,v)=>`- ${t[n]}: ${v.trim()||t.vacio}`;
  const yo=[...LISTAS.map(c=>linea(c,t.op[c][f[c].value])),linea("pais",f.pais.value),linea("sabe",f.sabe.value)];
  const arch=Object.entries(GUIA.archivos).filter(([r])=>elegidas.includes(r.split("/")[0])&&(!r.includes("/puesto-")||r.endsWith(`/puesto-${p}.md`)));
  return `${t.msg}\n\n## ${t.persona}\n\n${yo.join("\n")}\n\n${GUIA.intro}`+arch.map(([r,x])=>`\n\n===== ARCHIVO: ${r} =====\n\n${x.trim()}\n`).join("");
}
f.addEventListener("submit",e=>{e.preventDefault();$("#salida").value=guia();$("#estado").textContent="";$("#plan").hidden=true;$("#res").hidden=false;$("#listo").focus({preventScroll:true});$("#res").scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
f.addEventListener("input",plan);
$("#idioma").addEventListener("click",()=>{L=L==="es"?"en":"es";pintar()});
$("#copiar").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#salida").value);$("#estado").textContent=T[L].copiado}catch{$("#res details").open=true;$("#salida").select();$("#estado").textContent=T[L].nocopia}});
$("#bajar").addEventListener("click",()=>{const a=document.createElement("a"),u=URL.createObjectURL(new Blob([$("#salida").value],{type:"text/markdown"}));a.href=u;a.download=L==="es"?"mi-guia-tech.md":"my-tech-guide.md";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$("#estado").textContent=T[L].bajado});
pintar();
