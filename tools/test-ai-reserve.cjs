const fs=require('node:fs'),assert=require('node:assert/strict');
const m=JSON.parse(fs.readFileSync('version.json','utf8')),a=fs.readFileSync(m.assembler,'utf8');
const extract=(name,next)=>{const start=a.indexOf('function '+name+'('),end=a.indexOf('function '+next+'(',start);assert.ok(start>=0&&end>start);return a.slice(start,end)};
const fn=new Function(extract('stAI1751Decision','stAI1751State')+extract('st1752Policy','st1752State')+'return st1752Policy')();
const s={wave:15,lives:9,healthy:8,damaged:0,count:10,max:30,lateThreat:false,active:0,gold:2000};
assert.equal(fn(s).reserve,0);assert.equal(fn(s).hold,false);assert.equal(fn({...s,lives:100}).reserve,300);assert.equal(fn({...s,wave:25,lives:100,damaged:2}).reserve,0);assert.equal(fn({...s,lives:100,gold:-1}).reserve,0);
console.log('AI reserve policy regression passed');
