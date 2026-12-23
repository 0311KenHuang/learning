const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const elements = new Map();
const element = (selector) => {
  if (!elements.has(selector)) elements.set(selector, {
    innerHTML:'', value:'', classList:{contains:()=>false},
    querySelector:()=>element('form'), showModal(){}, close(){}
  });
  return elements.get(selector);
};
const ctx = vm.createContext({
  document:{querySelector:element}, localStorage:{},
  confirm:()=>true, alert:()=>{}
});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../docs/app.js'),'utf8'),ctx);
const run = s=>vm.runInContext(s,ctx);
assert.match(element('main').innerHTML,/数学/);
assert.match(element('main').innerHTML,/英语/);
assert.match(element('main').innerHTML,/自动控制原理/);
assert.match(element('main').innerHTML,/导入备份/);
run("data.logs.push({s:2,d:today(),m:45,n:'稳定性分析',course:data.course});save();render(0)");
assert.match(element('main').innerHTML,/50%/);
assert.match(element('#list').innerHTML,/稳定性分析/);
assert.equal(JSON.parse(ctx.localStorage.yanji).logs.length,1);
run('render(2)');
assert.match(element('#list').innerHTML,/共 10 个专业条目/);
element('#q').value='江汉大学';run('schools()');
assert.match(element('#list').innerHTML,/共 3 个专业条目/);
run('star(0)');
assert.deepEqual(JSON.parse(ctx.localStorage.yanji).fav,[0]);
assert.equal(run('validateBackup(JSON.parse(localStorage.yanji)).logs.length'),1);
assert.throws(()=>run('validateBackup({logs:[],goal:[0,60,90],course:"自控",fav:[]})'));
assert.throws(()=>run('validateBackup({logs:[{s:0,d:"2020-02-31",m:30,n:""}],goal:[120,60,90],course:"自控",fav:[]})'));
assert.throws(()=>run('validateBackup({logs:[],goal:[120,60,90],course:"自控",fav:[999]})'));
(async()=>{
  await run('importBackup({files:[{size:100,text:async()=>JSON.stringify({logs:[],goal:[60,40,80],course:"自动控制原理",fav:[1]})}],value:"x"})');
  assert.deepEqual(JSON.parse(ctx.localStorage.yanji).goal,[60,40,80]);
  assert.deepEqual(JSON.parse(ctx.localStorage.yanji).fav,[1]);
  console.log('PASS: dashboard, statistics, school search, favorites, backup validation and import');
})().catch(e=>{console.error(e);process.exitCode=1});
