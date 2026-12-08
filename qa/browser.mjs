import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const base=process.env.DEMO_URL||'http://127.0.0.1:8765/';
const browser=await chromium.launch({headless:true});
try{
 for(const viewport of [{width:390,height:844},{width:320,height:740},{width:1280,height:900}]){
  const page=await browser.newPage({viewport});
  const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(new URL(r.url()).origin!==new URL(base).origin)external.push(r.url());});
  const response=await page.goto(base);
  assert.equal(response.status(),200);
  await page.locator('.tool').last().waitFor();
  assert.equal(await page.locator('.tool').count(),4);
  const form=key=>page.locator('article[aria-labelledby="title-'+key+'"] form');
  const fill=async(key,values)=>{for(const [name,v] of Object.entries(values))await form(key).locator('[name="'+name+'"]').fill(v);};
  const submit=async(key)=>{await form(key).locator('button[type=submit]').click();return form(key).locator('.result');};
  await fill('budget',{travelers:'2',flight:'200',visa:'100',personal:'0',hotel:'150',transport:'25'});
  const b=await submit('budget');assert.match(await b.textContent(),/775/);
  await fill('distance',{lat1:'0',lon1:'0',lat2:'0',lon2:'1'});assert.match(await (await submit('distance')).textContent(),/111/);
  await fill('stays',{in1:'2027-01-01',out1:'2027-01-11',in2:'2027-01-12',out2:'2027-01-15'});assert.match(await (await submit('stays')).textContent(),/14/);
  await fill('offers',{a:'800',b:'700',c:'650'});assert.match(await (await submit('offers')).textContent(),/^Offre C/);
  for(const lang of ['ar','en','fr']){
   await page.locator('[data-lang="'+lang+'"]').click();
   assert.equal(await page.locator('html').getAttribute('lang'),lang);
   assert.equal(await page.locator('html').getAttribute('dir'),lang==='ar'?'rtl':'ltr');
   assert.equal(await form('budget').locator('[name=flight]').inputValue(),'200');
   const headline={ar:'ميزانية السفر',en:'Travel budget',fr:'Budget du voyage'}[lang];
   assert.equal(await page.locator('#title-budget').textContent(),headline);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'horizontal overflow '+lang+' '+viewport.width);
   assert.ok((await b.textContent()).length>0);
  }
  await fill('budget',{flight:'-1'});assert.match(await (await submit('budget')).getAttribute('class'),/error/);
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  await page.close();console.log('PASS: calculators, languages, RTL, invalid inputs, privacy and viewport '+viewport.width);
 }
}finally{await browser.close();}
