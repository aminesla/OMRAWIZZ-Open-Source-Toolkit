import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {copyFileSync,mkdirSync,mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const registry='https://registry.npmjs.org/';
const name='@omrawizz/umrah-toolkit';
const owner='omrawizz';
const args=process.argv.slice(2);
assert.ok(args.length===0||(args.length===1&&args[0]==='--stage'),'Only --stage is supported');
const stage=args.includes('--stage');
const npm=process.platform==='win32'?'npm.cmd':'npm';
const run=(argv,cwd=root)=>execFileSync(npm,argv,{cwd,stdio:'inherit'});
const capture=(argv,cwd=root)=>execFileSync(npm,argv,{cwd,encoding:'utf8',stdio:['ignore','pipe','inherit']}).trim();
const pkg=JSON.parse(readFileSync(join(root,'package.json'),'utf8'));
assert.equal(pkg.name,name);assert.equal(pkg.version,'0.1.0');assert.equal(pkg.private,true);
assert.equal(pkg.publishConfig.registry,registry);assert.equal(pkg.publishConfig.access,'public');
const publicFiles=['src/index.js','src/index.d.ts','docs/AR.md','docs/FR.md','docs/ROADMAP.md','docs/PAGES.md','docs/NPM.md','docs/COMMUNITY.md','examples/plan.js','LICENSE','README.md','CONTRIBUTING.md','SECURITY.md'];
run(['test']);run(['run','check:package']);
const dir=mkdtempSync(join(tmpdir(),'omrawizz-release-'));
try{
 for(const path of publicFiles){mkdirSync(dirname(join(dir,path)),{recursive:true});copyFileSync(join(root,path),join(dir,path));}
 // Keep private:true in the repository; remove it only from the disposable release copy.
 delete pkg.private;
 delete pkg.scripts;
 writeFileSync(join(dir,'package.json'),JSON.stringify(pkg,null,2)+'\n');
 const [pack]=JSON.parse(capture(['pack','--dry-run','--json','--ignore-scripts'],dir));
 assert.equal(pack.name,name);assert.equal(pack.version,'0.1.0');
 const allowed=new Set([...publicFiles,'package.json']);
 assert.deepEqual(pack.files.map(f=>f.path).sort(),[...allowed].sort());
 console.log('Verified public release files:',pack.files.map(f=>f.path).join(', '));
 if(!stage){console.log('Dry run only: no upload or login.');}
 else {
  const [major,minor]=capture(['--version']).split('.').map(Number);
  assert.ok(major>11||(major===11&&minor>=15),'npm 11.15.0 or later is required for staging');
  const [nodeMajor,nodeMinor]=process.versions.node.split('.').map(Number);
  assert.ok(nodeMajor>22||(nodeMajor===22&&nodeMinor>=14),'Node.js 22.14.0 or later required');
  let account;
  try{account=capture(['whoami','--registry',registry]);}catch{run(['login','--auth-type=web','--registry',registry]);account=capture(['whoami','--registry',registry]);}
  assert.equal(account,owner,'Wrong npm account. Stop and authenticate as omrawizz.');
  run(['stage','publish','--access','public','--registry',registry,'--ignore-scripts'],dir);
  console.log('Staged for review. Sign into npmjs.com and approve with 2FA; not a live release yet.');
 }
}finally{rmSync(dir,{recursive:true,force:true});}
