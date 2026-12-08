import {calculateBudget,countNights,distanceKm,planStays,compareOffers,type BudgetResult,type StayPlan,type Offer} from '../src/index.js';
const b: BudgetResult=calculateBudget({travelers:2,currency:'EUR',group:[{label:'lodging',amount:15000}]});
const n:number=countNights('2027-01-01','2027-01-11');
const d:number=distanceKm({lat:0,lon:0},{lat:0,lon:1});
const s:StayPlan=planStays([{city:'Example',checkIn:'2027-01-01',checkOut:'2027-01-11'}]);
const o:Offer[]=compareOffers([{id:'A',currency:'EUR',travelers:2,total:100}]);
// @ts-expect-error amounts must be numbers
calculateBudget({travelers:2,currency:'EUR',group:[{label:'x',amount:'10'}]});
// @ts-expect-error longitude is required
distanceKm({lat:0},{lat:0,lon:1});
void [b,n,d,s,o];
