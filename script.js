const $=i=>document.getElementById(i),d=document.querySelector('dialog');
document.querySelectorAll('button.zoom').forEach(b=>b.onclick=()=>{d.firstChild.src=b.firstChild.src;d.showModal()});d.onclick=()=>d.close();
const seguir=e=>document.body.style.setProperty('--y',(e.clientY-innerHeight/2)+'px');addEventListener('pointermove',seguir);addEventListener('pointerdown',seguir);
let zona='sin elegir',modo='',atras=false,c={x:100,y:115,r:14};const s=$('cuerpo'),p=$('p'),dib=$('dib');
function pt(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse())}
function circulo(){p.setAttribute('cx',c.x);p.setAttribute('cy',c.y);p.setAttribute('r',c.r);dib.setAttribute('x',c.x-c.r);dib.setAttribute('y',c.y-c.r);dib.setAttribute('width',2*c.r);dib.setAttribute('height',2*c.r)}
function libre(){const {x,y}=c;const z=y<56?'cabeza':y<68?'cuello':y>370?'pie':y>292?'pantorrilla':y>210?'muslo':(x<72||x>128)?'brazo':y<130?(atras?'espalda alta':'pecho'):(atras?'espalda baja':'abdomen');zona=z+(atras?' (de espalda)':' (de frente)')+', unos '+Math.round(c.r*2*.43)+' cm';$('res').textContent='Zona: '+zona}
function limpiar(){s.querySelectorAll('#piezas path').forEach(e=>e.style.fill='')}
s.onpointerdown=e=>{const q=pt(e);if(modo){limpiar();const izq=q.x<100;s.querySelectorAll('#piezas path').forEach(el=>{if([...modo].some(k=>el.classList.contains(k))&&el.classList.contains(izq?'a':'b'))el.style.fill='#3b6ea5'});const lado=(izq!==atras)?'derecho':'izquierdo';zona=document.querySelector('.chip[data-m="'+modo+'"]').textContent+', lado '+lado;$('res').textContent='Zona: '+zona;return}s.setPointerCapture(e.pointerId);c={x:q.x,y:q.y,r:8};circulo();libre()};
s.onpointermove=e=>{if(modo||!e.buttons)return;const q=pt(e);c.r=Math.min(70,Math.max(5,Math.hypot(q.x-c.x,q.y-c.y)));circulo();libre()};
document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{modo=b.dataset.m;document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));limpiar();p.style.display=dib.style.display=modo?'none':'';$('res').textContent=modo?'Tocá el lado del cuerpo que querés.':'Arrastrá sobre el cuerpo.'});
$('giro').onclick=()=>{atras=!atras;$('fr').style.display=atras?'none':'';$('es').setAttribute('display',atras?'inline':'none');limpiar();zona='sin elegir';$('res').textContent=atras?'Vista de espalda':'Vista de frente'};
$('arch').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>dib.setAttribute('href',r.result);r.readAsDataURL(f)};
circulo();
function horas(){const [a,b]={'tatuajes.maxink':[17,21],pollotattooartist:[10,14],fioritatts:[14,20],richard_tattoo:[11,18]}[$('art').value];let o='';for(let h=a;h<b;h++)o+='<option>'+h+':00</option>';$('hora').innerHTML=o}$('art').onchange=horas;horas();
$('dia').min=new Date().toLocaleDateString('en-CA');
$('f').onsubmit=e=>{e.preventDefault();const t='Hola! Quiero pedir un turno.\nDía: '+$('dia').value.split('-').reverse().join('/')+'\nHorario: '+$('hora').value+'\nIdea: '+$('idea').value+'\nZona: '+zona+'\nPago: '+$('pago').value;$('msg').value=t;$('ir').href='https://ig.me/m/'+$('art').value;$('out').hidden=false;
try{navigator.clipboard.writeText(t).then(()=>$('av').textContent='Mensaje copiado. Pegalo en el chat.',()=>{})}catch(x){}};