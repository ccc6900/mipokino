const Voces=(()=>{
const perfiles=[{id:'masculina',nombre:'Masculina (sistema)',pitch:.8},{id:'femenina',nombre:'Femenina (sistema)',pitch:1.2}];
// Añadir perfiles grabados: {id:'locutor',nombre:'Locutor',carpeta:'voces/locutor',extension:'mp3'}
let config={voz:'masculina',volumen:1,silencio:false};try{Object.assign(config,JSON.parse(localStorage.getItem('mipokino-voz')||'{}'));}catch{}
let audio=null,turno=0;
function parar(){turno++;if(audio){audio.pause();audio=null;}window.speechSynthesis?.cancel();}
function ajustar(c){Object.assign(config,c);parar();try{localStorage.setItem('mipokino-voz',JSON.stringify(config));}catch{}}
function sintetizar(t,p){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.volume=config.volumen;u.pitch=p.pitch||1;u.rate=.95;const lista=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('es'));const patron=p.id==='masculina'?/male|jorge|pablo|diego|álvaro|alvaro|carlos/i:/female|monica|mónica|helena|laura|lucia|lucía|elvira/i;const v=lista.find(v=>patron.test(v.name)&&!(p.id==='masculina'&&/female/i.test(v.name)))||lista.find(v=>v.lang==='es-ES')||lista[0];if(v)u.voice=v;speechSynthesis.speak(u);}
function decir(t,id){parar();if(config.silencio||config.voz==='sin')return;const p=perfiles.find(p=>p.id===config.voz)||perfiles[0];const token=turno;if(p.carpeta&&id){audio=new Audio(p.carpeta+'/'+id+'.'+(p.extension||'mp3'));audio.volume=config.volumen;audio.play().catch(()=>{if(token===turno)sintetizar(t,p);});}else sintetizar(t,p);}
return {perfiles,ajustar,decir,parar,config:()=>({...config})};
})();