const portugueseChapters=[
{stage:"NÍVEL 1 · ENTREGADOR",title:"Tudo começa com uma bicicleta.",text:"Aceite pequenos pedidos no comércio local. Encare ladeiras, controle sua energia e economize para manter a bicicleta funcionando. Antes de pensar em crescer, você precisa garantir o próximo dia.",goal:"Concluir as primeiras entregas e montar uma reserva."},
{stage:"PROGRESSÃO · SOBREVIVÊNCIA",title:"Cada real tem um destino.",text:"Seu aluguel vence, a corrente da bicicleta precisa de manutenção e a bateria do celular está acabando. Decida entre investir em equipamentos, descansar ou aceitar mais um pedido, cuidando do seu bem-estar.",goal:"Melhorar os equipamentos e equilibrar as contas."},
{stage:"PROGRESSÃO · NOVAS ROTAS",title:"A cidade é maior do que parece.",text:"Com uma bicicleta mais preparada e experiência nas ruas, você conquista contratos em Santo Amaro, Morumbi e nos centros comerciais. Portarias, trânsito, endereços complexos e clientes exigentes mudam a rotina.",goal:"Aumentar o alcance de trabalho e a reputação."},
{stage:"PROGRESSÃO · NOVAS PROFISSÕES",title:"O caminho é seu.",text:"Escolha aprofundar sua carreira como ciclista, migrar para a moto ou economizar para um carro. Viaje com passageiros, cuide do veículo e construa sua própria trajetória, sem deixar para trás as lições das primeiras entregas.",goal:"Consolidar sua profissão e construir estabilidade."}];
const tabs=[...document.querySelectorAll('.chapter-tab')];
const languagePicker=document.getElementById('language');
let language='pt-BR';
let activeChapter=0;
const languages=['pt-BR','en','es'];
const chapterSets={'pt-BR':portugueseChapters,...localizedChapters};
function t(key){return translations[language][key]??translations['pt-BR'][key]??key}
function applyLanguage(value,remember=false){
  language=languages.includes(value)?value:'pt-BR';
  document.documentElement.lang=language;
  languagePicker.value=language;
  document.title=t('pageTitle');
  document.querySelector('meta[name="description"]').content=t('description');
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
  // HTML entries contain only static, author-written formatting and text.
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=t(el.dataset.i18nHtml)});
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el=>{el.setAttribute('aria-label',t(el.dataset.i18nAriaLabel))});
  toggle.setAttribute('aria-label',t(nav.classList.contains('open')?'menuClose':'menuOpen'));
  selectChapter(activeChapter);
  if(remember){
    try{localStorage.setItem('dwd.language',language)}catch{}
  }
}

function selectChapter(i,focus=false){activeChapter=i;const data=chapterSets[language][i];tabs.forEach((tab,j)=>{const active=j===i;tab.classList.toggle('chosen',active);tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1});document.getElementById('chapter-detail').setAttribute('aria-labelledby',tabs[i].id);for(const key of ['stage','title','text','goal'])document.getElementById('chapter-'+key).textContent=data[key];if(focus)tabs[i].focus()}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectChapter(i));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectChapter(next,true)}})});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label',t('menuOpen'))}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',t(open?'menuClose':'menuOpen'))});
const links=[...document.querySelectorAll('.nav-link')];links.forEach(a=>a.addEventListener('click',()=>{links.forEach(l=>l.classList.toggle('active',l===a));closeMenu()}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus()}});
// Track the last section even when the footer is shorter than the viewport.
const sections=links.map(link=>document.querySelector(link.hash));
function updateActiveLink(){
  const atBottom=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;
  const line=Math.max(90,window.innerHeight*0.25);
  let active=0;
  sections.forEach((section,i)=>{if(section.getBoundingClientRect().top<=line) active=i});
  if(atBottom) active=links.length-1;
  links.forEach((link,i)=>{
    link.classList.toggle('active',i===active);
    if(i===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
let framePending=false;
function syncNavigation(){
  if(framePending)return;
  framePending=true;
  requestAnimationFrame(()=>{updateActiveLink();framePending=false});
}
window.addEventListener('scroll',syncNavigation,{passive:true});
window.addEventListener('resize',syncNavigation);
window.addEventListener('load',syncNavigation);

let savedLanguage;
try{savedLanguage=localStorage.getItem('dwd.language')}catch{}
applyLanguage(savedLanguage);
languagePicker.addEventListener('change',()=>{applyLanguage(languagePicker.value,true);syncNavigation()});
syncNavigation();
