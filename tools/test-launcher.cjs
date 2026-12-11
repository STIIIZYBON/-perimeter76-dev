const {readFileSync}=require('node:fs');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const js=readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const m=JSON.parse(readFileSync('version.json','utf8'));
async function test(manifest,hang=false){
 const status={},retry={},scripts=[];let replaced,timeout;
 const controller=class{signal={aborted:false};abort(){this.signal.aborted=true}};
 vm.runInNewContext(js,{document:{getElementById:id=>id==='status'?status:retry,createElement:()=>({}),body:{append:s=>scripts.push(s)}},location:{href:'https://example.com/-perimeter76-dev/?vaultbench=1&attempts=50#test',replace:s=>replaced=s},URL,AbortController:controller,setTimeout:fn=>{timeout=fn;return 1},clearTimeout:()=>{},fetch:async()=>{if(hang){timeout();throw Error('aborted')}return {ok:true,json:async()=>manifest}}});
 await new Promise(setImmediate);retry.onclick();
 return {status:status.textContent,scripts,replaced};
}
(async()=>{const good=await test(m),bad=await test({...m,accounts:true}),hang=await test(m,true);
 assert.ok(good.scripts[0].src.startsWith(m.assembler+'?'));
 assert.equal(bad.scripts.length,0);
 assert.match(hang.status,/timed out/);
 const url=new URL(good.replaced);assert.equal(url.searchParams.get('vaultbench'),'1');assert.equal(url.searchParams.get('attempts'),'50');assert.equal(url.hash,'#test');assert.ok(url.searchParams.has('fresh'));
 console.log('Launcher recovery regression passed');
})().catch(e=>{console.error(e);process.exitCode=1});
