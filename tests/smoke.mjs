import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
globalThis.fetch=async p=>({ok:true,json:()=>read(String(p).replace(/^\.\.\/\.\.\//,'').split('?')[0])});
class Node {
 constructor(tag='div',id=''){this.tag=tag;this.id=id;this.dataset={};this.children=[];this.handlers={};this.attributes={};this.style={};this.textContent='';this.innerHTML='';this.value='';this.hidden=false;this.checked=true;this.open=false;this.classes=new Set();this.classList={add:(x)=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:(x,b)=>{if(b===undefined)b=!this.classes.has(x);if(b)this.classes.add(x);else this.classes.delete(x);return b}};this.selectors=new Map();}
 append(...x){this.children.push(...x)} addEventListener(name,fn){(this.handlers[name]??=[]).push(fn)}
 setAttribute(name,val){this.attributes[name]=String(val)} getAttribute(name){return this.attributes[name]}
 focus(){this.focused=true} showModal(){this.open=true} close(){this.open=false}
 getBoundingClientRect(){return{left:0,top:0,width:1400,height:900}} setPointerCapture(){} releasePointerCapture(){}
 querySelector(s){if(!this.selectors.has(s))this.selectors.set(s,new Node());return this.selectors.get(s)}
 querySelectorAll(s){return this.selectors.get(s)||[]}
 emit(n,event={}){for(const fn of this.handlers[n]||[])fn({target:this,stopPropagation(){},preventDefault(){},clientX:0,clientY:0,...event})}
}
const ids=new Map();
const get=id=>{if(!ids.has(id))ids.set(id,new Node('div',id));return ids.get(id)}
const tabs=['carto','griefs','vigilance','timeline','evolution'].map(x=>{const n=new Node('button','tab-button-'+x);n.dataset.tab=x;return n});
const panels=['carto','griefs','vigilance','timeline','evolution'].map(x=>get('tab-'+x));
const closer=new Node('button'),doc=new Node('document');
doc.getElementById=get;
doc.querySelector=s=>s==='.close'?closer:new Node();
doc.querySelectorAll=s=>s==='[role="tab"]'?tabs:s==='[role="tabpanel"]'?panels:[];
doc.createElementNS=(_,tag)=>new Node(tag);
globalThis.document=doc;
const evo=get('evolution-root');
evo.selectors.set('[data-scope]',['direct','all'].map(scope=>{let n=new Node('button');n.dataset.scope=scope;return n}));
evo.selectors.set('[data-mode]',['new','cumulative','stance'].map(mode=>{let n=new Node('button');n.dataset.mode=mode;return n}));
await import('../assets/js/cards.js');
assert.match(get('count').textContent,/53 acteurs affichés sur 53/);
assert.match(get('grid').innerHTML,/Éclairion/);
get('search').emit('input',{target:{value:'VIVANTES'}});
assert.match(get('grid').innerHTML,/ViVantes/);
assert(!get('grid').innerHTML.includes('Patrice Cavalier'));
get('reset').onclick();assert.match(get('count').textContent,/53 acteurs affichés sur 53/);
const target=(sel,key,value)=>({closest:s=>s===sel?{dataset:{[key]:value}}:null});
doc.emit('click',{target:target('[data-stance]','stance','opposed')});
assert.match(get('grid').innerHTML,/Clément Jourdain/); assert(!get('grid').innerHTML.includes('Patrice Cavalier'));
get('reset').onclick();
doc.emit('click',{target:target('.card','id','eclairion')});
assert(get('dialog').open);assert.match(get('detail').innerHTML,/Preuves et sources/);assert.match(get('detail').innerHTML,/HPC/);
closer.onclick();assert(!get('dialog').open);
for(const tab of tabs){tab.emit('click');assert(tabs.every(x=>x.getAttribute('aria-selected')===String(x===tab)));assert(panels.every(p=>p.hidden===(p.id!=='tab-'+tab.dataset.tab)))}
assert.match(get('griefs-grid').innerHTML,/Électricité et dimensionnement/);assert.match(get('vigilance-list').innerHTML,/État des autorisations/);assert.match(get('sources-list').innerHTML,/sarthe.gouv.fr/);assert.match(get('timelineGrid').innerHTML,/2026-10-02/);assert.match(get('timelineGrid').innerHTML,/PRÉVISION/);
assert.match(evo.querySelector('[data-chart]').innerHTML,/Histogramme/);assert.equal(Number(evo.querySelector('[data-metric="total"]').textContent),22);
evo.emit('click',{target:target('[data-scope]','scope','all')});assert.equal(Number(evo.querySelector('[data-metric="total"]').textContent),26);
for(const mode of ['new','cumulative','stance']){evo.emit('click',{target:target('[data-mode]','mode',mode)});assert.match(evo.querySelector('[data-chart]').innerHTML,/<rect/)}
assert(evo.querySelector('[data-roster]').innerHTML.includes('Acteur'));
console.log('Cartes : filtres, recherche, fiche, sources, cinq onglets, chronologie et trois modes d’évolution OK.');
const raf=[];globalThis.requestAnimationFrame=fn=>raf.push(fn);globalThis.innerWidth=1400;globalThis.innerHeight=900;globalThis.window=new Node('window');
ids.clear();
await import('../assets/js/network.js');
const svg=get('svg'), g=svg.children[0], links=g.children[0].children,nodes=g.children[1].children;
assert.equal(nodes.length,54);assert.equal(links.length,69);assert.match(get('count').textContent,/54 nœuds affichés sur 54/);
for(let i=0;i<60;i++){let fn=raf.shift();assert(fn);fn()}
for(const n of nodes){assert.match(n.getAttribute('transform'),/^translate\(-?[\d.]+,-?[\d.]+\)$/)}
const azur=nodes.find(x=>x.dataset.id==='eclairion');azur.emit('click');assert.match(get('details').innerHTML,/Éclairion/);assert(get('panel').classList.contains('active'));
get('close').emit('click');assert(!get('panel').classList.contains('active'));
links[0].emit('click');assert.match(get('details').innerHTML,/Justification du lien/);assert.match(get('details').innerHTML,/Preuves/);
get('search').value='Éclairion';get('search').oninput();assert(nodes.some(n=>n.classList.contains('hidden')));
get('search').value='';get('search').oninput();get('filters').onchange({target:{checked:false,value:'medias'}});assert(nodes.some(n=>n.classList.contains('hidden')));
svg.emit('wheel',{deltaY:-1,clientX:600,clientY:200});assert.match(g.getAttribute('transform'),/scale\(/);
get('center').onclick();assert.equal(g.getAttribute('transform'),'');
console.log('Réseau : nœuds, liens, 60 itérations, panneaux, recherche, filtres, zoom et recentrage OK (DOM simulé).');
