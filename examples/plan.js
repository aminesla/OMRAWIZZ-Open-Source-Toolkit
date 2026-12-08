import {calculateBudget,planStays,compareOffers} from '../src/index.js';
// Synthetic example: no real prices, bookings or personal data.
console.log(calculateBudget({travelers:2,currency:'EUR',perPerson:[{label:'Example flight',amount:20000}],group:[{label:'Example lodging',amount:15000}]}));
console.log(planStays([{city:'Makkah',checkIn:'2027-01-01',checkOut:'2027-01-11'},{city:'Madinah',checkIn:'2027-01-11',checkOut:'2027-01-14'}]));
console.log(compareOffers([{id:'sample-a',currency:'EUR',travelers:2,total:55000},{id:'sample-b',currency:'EUR',travelers:2,total:62000}]));
