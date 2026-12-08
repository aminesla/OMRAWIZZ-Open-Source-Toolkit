import {calculateBudget,distanceKm,planStays,compareOffers} from '../src/index.js';
export const currencies=Object.freeze(['EUR','MAD','SAR','USD','GBP']);
// All supported currencies have two decimal places. Never round floating-point prices.
export function minor(value){
  if(typeof value!=='string'||!/^\d+(?:[.,]\d{1,2})?$/.test(value.trim()))throw new RangeError('amount');
  const [whole,frac='']=value.trim().replace(',','.').split('.');
  const n=Number(whole)*100+Number(frac.padEnd(2,'0'));
  if(!Number.isSafeInteger(n)||n<0)throw new RangeError('amount');
  return n;
}
function number(value){if(typeof value!=='string'||!value.trim())throw new RangeError('number');const n=Number(value);if(!Number.isFinite(n))throw new RangeError('number');return n;}
function currency(v){if(!currencies.includes(v))throw new RangeError('currency');return v;}
export function budget(v){return calculateBudget({travelers:number(v.travelers),currency:currency(v.currency),perPerson:['flight','visa','personal'].map(label=>({label,amount:minor(v[label])})),group:['hotel','transport'].map(label=>({label,amount:minor(v[label])}))});}
export function distance(v){return distanceKm({lat:number(v.lat1),lon:number(v.lon1)},{lat:number(v.lat2),lon:number(v.lon2)});}
export function stays(v){const s=[{city:'Makkah',checkIn:v.in1,checkOut:v.out1}];if(v.in2||v.out2)s.push({city:'Madinah',checkIn:v.in2,checkOut:v.out2});return planStays(s);}
export function offers(v){const c=currency(v.currency), travelers=number(v.travelers);const list=[{id:'A',total:minor(v.a)},{id:'B',total:minor(v.b)}];if(v.c.trim())list.push({id:'C',total:minor(v.c)});return compareOffers(list.map(o=>({...o,currency:c,travelers})));}
