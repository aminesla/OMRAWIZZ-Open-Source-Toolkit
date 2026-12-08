import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const dir=mkdtempSync(join(tmpdir(),'omrawizz-pack-'));
try {
 const npm=process.platform==='win32'?'npm.cmd':'npm';
 const run=(args,opts={})=>execFileSync(npm,args,{encoding:'utf8',...opts});
 const [pack]=JSON.parse(run(['pack','--json','--ignore-scripts','--pack-destination',dir]));
 const allowed=/^(?:src\/index\.(?:js|d\.ts)|docs\/(?:AR|FR|ROADMAP|PAGES|NPM|COMMUNITY)\.md|examples\/plan\.js|(?:LICENSE|README\.md|CONTRIBUTING\.md|SECURITY\.md|package\.json))$/;
 assert.ok(pack.files.every(f=>allowed.test(f.path)),JSON.stringify(pack.files));
 assert.ok(pack.files.some(f=>f.path==='src/index.js'));
 assert.ok(pack.files.some(f=>f.path==='src/index.d.ts'));
 run(['install','--prefix',dir,'--ignore-scripts','--no-audit','--no-fund','--offline',join(dir,pack.filename)]);
 const script="import {calculateBudget,countNights,distanceKm,planStays,compareOffers} from '@omrawizz/umrah-toolkit'; import assert from 'node:assert/strict'; assert.equal(calculateBudget({travelers:2,currency:'EUR',group:[{label:'hotel',amount:15000}]}).total,15000); assert.equal(countNights('2027-01-01','2027-01-11'),10); assert.equal(typeof distanceKm,'function'); assert.equal(typeof planStays,'function'); assert.equal(typeof compareOffers,'function');";
 execFileSync(process.execPath,['--input-type=module','-e',script],{cwd:dir,stdio:'inherit'});
 console.log('PASS: package contents and offline consumer import',pack.files.map(x=>x.path).join(', '));
} finally {rmSync(dir,{recursive:true,force:true});}
