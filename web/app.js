import {budget,distance,stays,offers,currencies} from './model.js';
import {strings} from './i18n.js';
let lang='fr';
const t=k=>strings[lang][k];
const el=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
const tx=(tag,key,cls)=>{const n=el(tag,cls);n.dataset.t=key;n.textContent=t(key);return n;};
const money=(minor,currency)=>new Intl.NumberFormat(lang,{style:'currency',currency}).format(minor/100);
const num=n=>new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(n);
const configs=[
{key:'budget',fields:[['travelers','number','2'],['currency','select','EUR'],['flight','money','0'],['visa','money','0'],['personal','money','0'],['hotel','money','0'],['transport','money','0']],fn:budget,format:r=>[t('total')+': '+money(r.total,r.currency),t('average')+': '+money(r.averagePerTravelerFloor,r.currency),t('remainder')+': '+money(r.remainder,r.currency)].join('\n')},
{key:'distance',fields:[['lat1','coord',''],['lon1','coord',''],['lat2','coord',''],['lon2','coord','']],fn:distance,format:r=>num(r)+' '+t('km')},
{key:'stays',fields:[['in1','date',''],['out1','date',''],['in2','date','',true],['out2','date','',true]],fn:stays,format:r=>[...r.segments.map(s=>t(s.city.toLowerCase())+': '+num(s.nights)),t('nights')+': '+num(r.lodgingNights),t('gaps')+': '+num(r.gapNights),t('trip')+': '+num(r.tripNights)].join('\n')},
{key:'offers',fields:[['travelers','number','2'],['currency','select','EUR'],['a','money',''],['b','money',''],['c','money','',true]],fn:offers,format:r=>r.map(o=>t('offer')+' '+o.id+': '+money(o.total,o.currency)+' · '+t('difference')+': '+money(o.total-r[0].total,o.currency)).join('\n')}
];
const views=[];
for(const [index,config] of configs.entries()){
  const card=el('article','tool'), badge=el('span','number');badge.textContent=String(index+1).padStart(2,'0');badge.setAttribute('aria-hidden','true');
  const h=tx('h2',config.key);h.id='title-'+config.key;card.setAttribute('aria-labelledby',h.id);card.append(badge,h,tx('p',config.key+'Hint','hint'));
  const form=el('form');form.noValidate=true;const fields=el('div','fields');
  for(const [name,type,value,optional] of config.fields){
    const label=el('label');label.append(tx('span',name));const input=el(type==='select'?'select':'input');input.name=name;input.required=!optional;input.autocomplete='off';
    if(type==='select'){for(const c of currencies){const o=el('option');o.value=c;o.textContent=c;input.append(o);}}
    else if(type==='money'){input.type='text';input.inputMode='decimal';input.maxLength=18;}
    else if(type==='coord'){input.type='number';input.step='any';input.min=name.startsWith('lat')?'-90':'-180';input.max=name.startsWith('lat')?'90':'180';}
    else{input.type=type;if(type==='number'){input.min='1';input.step='1';}}
    input.value=value;label.append(input);fields.append(label);
  }
  const button=tx('button',config.key==='offers'?'compare':'calculate','action');button.type='submit';const output=el('div','result');output.setAttribute('role','status');output.setAttribute('aria-live','polite');output.textContent=t('empty');form.append(fields,button,output);card.append(form);document.querySelector('#tools').append(card);
  const view={output,config,state:'empty',result:null};views.push(view);
  const render=()=>{output.classList.toggle('error',view.state==='error');output.textContent=view.state==='result'?config.format(view.result):t(view.state);};view.render=render;
  form.addEventListener('submit',event=>{event.preventDefault();try{if(!form.checkValidity())throw new RangeError('invalid');view.result=config.fn(Object.fromEntries(new FormData(form)));view.state='result';}catch{view.result=null;view.state='error';}render();});
  form.addEventListener('input',()=>{view.result=null;view.state='empty';render();});
}
function language(next){if(!Object.hasOwn(strings,next))return;lang=next;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelector('nav').setAttribute('aria-label',t('language'));document.querySelector('#tools').setAttribute('aria-label',t('tools'));for(const n of document.querySelectorAll('[data-t]'))n.textContent=t(n.dataset.t);for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',String(b.dataset.lang===lang));for(const v of views)v.render();}
for(const b of document.querySelectorAll('[data-lang]'))b.addEventListener('click',()=>language(b.dataset.lang));
language(lang);
