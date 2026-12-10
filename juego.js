const Pokino = (() => {
const key='mipokino-v1';
const baraja=['oros','copas','espadas','bastos'].flatMap(p=>Array.from({length:12},(_,i)=>({id:(i+1)+'_'+p,numero:i+1,palo:p})));
let estado={historial:[],extraidas:[],modo:'equilibrado'};
try {const s=JSON.parse(localStorage.getItem(key));if(s)estado=s;}catch{}
function guardar(){localStorage.setItem(key,JSON.stringify(estado));}
function azar(){return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;}
function pendientes(){return baraja.filter(c=>!estado.extraidas.includes(c.id));}
function mezclar(){const lista=pendientes().map(c=>c.id);for(let i=lista.length-1;i>0;i--){const j=Math.floor(azar()*(i+1));[lista[i],lista[j]]=[lista[j],lista[i]];}estado.orden=lista;guardar();return lista.length;}
function ordenadas(){const lista=pendientes();if(!Array.isArray(estado.orden)||estado.orden.length!==lista.length||new Set(estado.orden).size!==lista.length||!lista.every(c=>estado.orden.includes(c.id)))mezclar();return estado.orden.map(id=>baraja.find(c=>c.id===id));}
function sacar(){
const disponibles=ordenadas();if(!disponibles.length)return null;
const pesos=disponibles.map(c=>{
if(estado.modo==='puro')return 1;
let carta=0,numero=0;
estado.historial.forEach((h,i)=>{
const recencia=Math.pow(.94,estado.historial.length-1-i);
h.forEach((id,j)=>{
const peso=recencia/(1+j/12);
if(id===c.id)carta+=peso;
if(Number(id.split('_')[0])===c.numero)numero+=peso;
});
});
const recientes=estado.extraidas.slice(-3).filter(id=>Number(id.split('_')[0])===c.numero).length;
return Math.max(.25,1/(1+.08*carta+.025*numero+.15*recientes));
});
let r=azar()*pesos.reduce((a,b)=>a+b,0),i=0;
while(i<pesos.length-1 && r>=pesos[i])r-=pesos[i++];
const c=disponibles[i];estado.extraidas.push(c.id);estado.orden=estado.orden.filter(id=>id!==c.id);guardar();return c;
}
function finalizar(){if(estado.extraidas.length)estado.historial.push([...estado.extraidas]);estado.historial=estado.historial.slice(-50);estado.extraidas=[];estado.orden=[];guardar();}
function modo(m){if(['puro','equilibrado'].includes(m)){estado.modo=m;guardar();}}
function borrarHistorial(){estado.historial=[];guardar();}
return {baraja,pendientes,sacar,mezclar,finalizar,modo,borrarHistorial,estado:()=>JSON.parse(JSON.stringify(estado))};
})();