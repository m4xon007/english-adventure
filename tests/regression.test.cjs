'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'app.js'),'utf8').replace(/\nstart\(\);\s*$/,'');
const worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const catalogs=['content/worlds.json','content/grammar.json','content/expeditions.json','content/grammar-exercises.json','content/context-exercises.json','vocabulary.json'];
const assets=Object.fromEntries(catalogs.map(p=>['./'+p,JSON.parse(fs.readFileSync(path.join(root,p),'utf8'))]));
function profile(){return {id:'kid',name:'Nina',avatar:'🐼',grade:2,points:100,missions:[{id:'historic',world:'forest',points:100}],stickers:[],wordStats:{},rewardDays:[],worldProgress:{},settings:{difficulty:'normal'},progressionVersion:2,grammarPlan:{can:'learning'}}}
function fixture(){return {activeId:'kid',profiles:[profile()]}}
function makeHarness(saved=JSON.stringify(fixture())){
 let html='',writes=0,uuidCounter=0,allowConfirm=true;
 const app={addEventListener(){},set innerHTML(value){html=value},get innerHTML(){return html}};
 const storage={raw:saved,getItem(){return this.raw},setItem(key,value){this.raw=value;writes++}};
 const document={querySelector(q){return q==='#app'?app:null},querySelectorAll(){return []},createElement(){return {textContent:'',remove(){},click(){},append(){}}},body:{classList:{toggle(){}},append(){}}};
 const sandbox={document,localStorage:storage,fetch:async p=>({ok:!!assets[p],json:async()=>assets[p]}),navigator:{},window:{speechSynthesis:{}},setTimeout(){},confirm(){return allowConfirm},crypto:{randomUUID:()=>String(++uuidCounter)}};
 const exposure='\nglobalThis.audit={init:loadEducationalCatalog,load,save,person,render,renderResult,renderJournal,importData,resetRecovery,recovery:()=>storageRecovery,validateStoredState,startMiniLesson,newMission,mark,finishMission,recordLearningEvidence,game:()=>game,setVocab:value=>vocab=value,openStory,storyFor,storyWords,chapterSizes,chapterReady,learningReady,worldVocabulary,stageFor,nextStory,discoverStoryWord,openPuzzle,puzzleState:()=>puzzleState,puzzleCell,crossCheck,puzzleHint,puzzleItem,makeAdvancedQuestion,teachUnknownWord,prepareSentence,renderGame,makeCross,makeSearch,wordTranslations:()=>SENTENCE_PL,sentenceSources:()=>SENTENCES};';
 vm.runInNewContext(source+exposure,sandbox,{filename:'app.js'});
 return {api:sandbox.audit,storage,html:()=>html,writes:()=>writes,confirm:v=>allowConfirm=v,async init(){await sandbox.audit.init();sandbox.audit.setVocab(assets['./vocabulary.json'])}};
}

function finishChapter(h,id='forest'){
 const p=h.api.person();
 h.api.openStory(id);
 const st=h.api.storyFor(p,id);
 if(st.step===0)h.api.nextStory();
 const words=h.api.storyWords(p,id,st.activeStage);
 for(let i=0;i<words.length;i+=5){
  for(const w of words.slice(i,i+5))h.api.discoverStoryWord(w.id);
  h.api.nextStory();
 }
 assert.equal(st.step,2,'story clue after vocabulary');
 h.api.nextStory();
 assert.equal(st.step,3,'story completion');
 assert.equal(h.api.chapterReady(p,id,st.activeStage),true,'chapter ready');
}

test('old profile and rewards load without losing points',async()=>{const h=makeHarness();await h.init();h.api.load();assert.equal(h.api.person().points,100);assert.equal(h.api.person().missions[0].id,'historic')});
test('damaged storage is never overwritten automatically',async()=>{const raw='{"activeId":"broken"';const h=makeHarness(raw);await h.init();h.api.load();assert.ok(h.api.recovery());assert.throws(()=>h.api.save());h.api.render();assert.match(h.html(),/Odzyskiwanie postępów/);assert.equal(h.storage.raw,raw);assert.equal(h.writes(),0)});
test('explicit reset is required to discard corrupt storage',async()=>{const raw='{broken';const h=makeHarness(raw);await h.init();h.api.load();h.confirm(false);h.api.resetRecovery();assert.equal(h.storage.raw,raw);h.confirm(true);h.api.resetRecovery();assert.equal(JSON.parse(h.storage.raw).profiles.length,0);assert.equal(h.writes(),1)});
test('invalid imported numeric field is rejected without changing profiles',async()=>{const h=makeHarness();await h.init();h.api.load();const bad=fixture();bad.profiles[0].points='<img src=x onerror=alert(1)>';await h.api.importData({size:1000,text:async()=>JSON.stringify(bad)});assert.equal(h.api.person().points,100);assert.equal(h.writes(),0)});
test('valid import can restore recovered state',async()=>{const h=makeHarness('{corrupt');await h.init();h.api.load();await h.api.importData({size:1000,text:async()=>JSON.stringify(fixture())});assert.equal(h.api.recovery(),null);assert.equal(h.api.person().points,100);assert.equal(h.writes(),1)});
test('owl explanation is free but never counts as independent first answer',async()=>{const h=makeHarness();await h.init();h.api.load();h.api.startMiniLesson('can');const g=h.api.game(),q=g.questions[0];q.explanationUsed=true;h.api.mark(q.correct);assert.equal(g.points,10);assert.equal(g.first,0);assert.equal(g.withHint,1);const reward={id:'lesson',world:'mini',mini:true,quick:true,date:'2026-12-05'};h.api.recordLearningEvidence(h.api.person(),reward,g.answers);assert.equal(h.api.person().learningJournal[0].independent,0);assert.ok(h.api.person().learningJournal[0].exerciseIds.includes(q.exerciseId))});
test('normal missions retain world progress and sticker rewards',async()=>{const h=makeHarness();await h.init();h.api.load();finishChapter(h);h.api.newMission('forest');const g=h.api.game();assert.equal(g.questions.length,25);assert.ok(g.questions.every(q=>!q.wordId||h.api.person().introducedWords[q.wordId]||h.api.person().wordStats[q.wordId]?.seen),'no unintroduced vocabulary');g.correct=22;g.first=19;g.points=220;g.answers=g.questions.slice(0,22).map(q=>({wordId:q.wordId,topicId:q.topicId||null,exerciseId:q.exerciseId||null,correct:true,attempts:1,usedHint:false,explanationUsed:false,points:10}));h.api.finishMission();assert.equal(h.api.person().worldProgress['2:forest'],1);assert.equal(h.api.person().stickers.length,1);assert.equal(h.api.person().learningJournal.length,1)});
test('malicious avatar is HTML-escaped on result page',async()=>{const h=makeHarness();await h.init();h.api.load();const p=h.api.person();p.avatar='<img src=x onerror=alert(1)>';p.lastReward={record:{quick:false,stage:0,correct:20,points:200,first:18,second:2,withHint:0,hintsUsed:0,total:25,world:'forest',stagePassed:true},sticker:'🌟',extraTime:false};h.api.renderResult();assert.doesNotMatch(h.html(),/<img src=x onerror=alert\(1\)>/);assert.match(h.html(),/&lt;img/)});
function makeWorker(){const handlers={},deleted=[],caches={keys:async()=>['foreign-app-cache','english-adventure-v2.5.0-20261204','english-adventure-v2.6.1-20261205','english-adventure-v2.7.0-20261205','english-adventure-v2.7.1-20261205'],delete:async key=>{deleted.push(key);return true},match:async q=>q==='./index.html'?new Response('<!doctype html>',{headers:{'Content-Type':'text/html'}}):null,open:async()=>({put:async()=>{}})};const self={addEventListener:(name,fn)=>handlers[name]=fn,clients:{claim:async()=>{}},skipWaiting:async()=>{}};vm.runInNewContext(worker,{self,caches,fetch:async()=>{throw Error('offline')},URL,Response,location:{origin:'https://example.test'}},{filename:'sw.js'});return {handlers,deleted}}
test('service worker only removes its own older caches',async()=>{const w=makeWorker();await new Promise((resolve,reject)=>w.handlers.activate({waitUntil:p=>p.then(resolve,reject)}));assert.deepEqual(w.deleted,['english-adventure-v2.5.0-20261204','english-adventure-v2.6.1-20261205','english-adventure-v2.7.0-20261205'])});
test('offline missing JSON never falls back to HTML',async()=>{const w=makeWorker();const result=await new Promise((resolve,reject)=>w.handlers.fetch({request:{method:'GET',url:'https://example.test/english-adventure/content/grammar.json',mode:'cors'},respondWith:p=>p.then(resolve,reject)}));assert.equal(result.status,503);assert.doesNotMatch(await result.text(),/doctype/i)});
test('offline navigation may fall back to app shell',async()=>{const w=makeWorker();const result=await new Promise((resolve,reject)=>w.handlers.fetch({request:{method:'GET',url:'https://example.test/english-adventure/',mode:'navigate'},respondWith:p=>p.then(resolve,reject)}));assert.equal(result.status,200);assert.match(await result.text(),/doctype/i)});

test('every one of the 171 sentence templates has a Polish translation',async()=>{const h=makeHarness();await h.init();const src=h.api.sentenceSources(),pl=h.api.wordTranslations();assert.equal(Object.keys(src).length,171);assert.deepEqual(Object.keys(src).filter(key=>!pl[key]),[])});
test('all world stories offer ten introductory words and real puzzles',async()=>{const h=makeHarness();await h.init();h.api.load();for(const world of assets['./content/worlds.json']){const words=h.api.storyWords(h.api.person(),world.id);assert.equal(words.length,10,world.id);assert.ok(h.api.makeCross(words).placed.length>=2,world.id);assert.ok(h.api.makeSearch(words).placed.length>=3,world.id)}});
test('forest story introduces ten words on two screens before the hero disappears',async()=>{const h=makeHarness();await h.init();h.api.load();h.api.openStory('forest');assert.match(h.html(),/Lisek Felek/);h.api.nextStory();assert.match(h.html(),/Odkrywamy słówka/);h.api.nextStory();assert.equal(h.api.storyFor(h.api.person(),'forest').step,1);const words=h.api.storyWords(h.api.person(),'forest');for(let i=0;i<words.length;i+=5){for(const w of words.slice(i,i+5))h.api.discoverStoryWord(w.id);h.api.nextStory()}assert.match(h.html(),/zaginął/);h.api.nextStory();assert.equal(h.api.storyFor(h.api.person(),'forest').introDone,true);assert.equal(Object.keys(h.api.person().introducedWords).length,10)});
test('word search gives optional clue without extra tablet time',async()=>{const h=makeHarness();await h.init();h.api.load();finishChapter(h);h.api.openPuzzle('search');const z=h.api.puzzleState();for(const w of z.placed){h.api.puzzleCell(w.cells[0]);h.api.puzzleCell(w.cells.at(-1))}assert.equal(h.api.storyFor(h.api.person(),'forest').puzzles.search,true);assert.equal(h.api.person().points,100)});
test('crossword is solvable from known words',async()=>{const h=makeHarness();await h.init();h.api.load();finishChapter(h);h.api.openPuzzle('cross');const z=h.api.puzzleState();assert.ok(z.placed.length>=2);for(const w of z.placed){z.active=w.id;h.api.crossCheck(w.word)}assert.equal(h.api.storyFor(h.api.person(),'forest').puzzles.cross,true)});
test('crystal and feather help but are consumed only when used',async()=>{const h=makeHarness();await h.init();h.api.load();h.api.person().inventory={crystal:1,feather:1};finishChapter(h);h.api.openPuzzle('search');h.api.puzzleItem('crystal');assert.equal(h.api.person().inventory.crystal,0);h.api.puzzleItem('crystal');assert.equal(h.api.person().inventory.crystal,0);h.api.openPuzzle('cross');h.api.puzzleItem('feather');assert.equal(h.api.person().inventory.feather,0);assert.equal(h.api.puzzleState().revealed,1)});
test('unknown typed word becomes a guided choice with no lost attempt',async()=>{const h=makeHarness();await h.init();h.api.load();const w=assets['./vocabulary.json'].find(v=>v.en==='rabbit');const q=h.api.makeAdvancedQuestion(w,'type-en');h.api.startMiniLesson('can');const g=h.api.game();g.questions=[q];g.index=0;h.api.teachUnknownWord();assert.equal(q.type,'pl-en');assert.equal(q.attempts,0);assert.equal(q.usedHint,true);h.api.mark(q.correct);assert.equal(g.first,0);assert.equal(g.withHint,1)});
test('sentence ordering has Polish instruction and assisted starter words',async()=>{const h=makeHarness();await h.init();h.api.load();const w=assets['./vocabulary.json'].find(v=>v.en==='butterfly'),q=h.api.makeAdvancedQuestion(w,'sentence-order');h.api.startMiniLesson('can');const g=h.api.game();g.questions=[q];g.index=0;h.api.renderGame();assert.match(h.html(),/Kolorowy motyl lata nad kwiatami/);assert.ok(q.sentenceFixed.length>0);assert.equal(q.usedHint,true)});

test('chapters cover all 25–55 vocabulary words without duplication at every grade',async()=>{
 const h=makeHarness();await h.init();h.api.load();const p=h.api.person();
 for(const grade of [1,2,3]){
  p.grade=grade;
  for(const world of assets['./content/worlds.json']){
   const all=h.api.worldVocabulary(p,world.id);
   const groups=Array.from({length:4},(_,stage)=>h.api.storyWords(p,world.id,stage));
   assert.equal(groups[0].length,10,world.id+' prologue');
   assert.equal(groups.flat().length,all.length,world.id+' covers whole curriculum');
   assert.equal(new Set(groups.flat().map(w=>w.id)).size,all.length,world.id+' words unique');
   assert.ok(groups.slice(1).every(g=>g.length<=15),world.id+' no oversized later chapter');
  }
 }
});
test('completed chapter leads to next story and ultimately covers all 33 words before final test',async()=>{
 const h=makeHarness();await h.init();h.api.load();
 const p=h.api.person();assert.equal(h.api.stageFor(p,'forest'),0);
 for(let stage=0;stage<4;stage++){
  finishChapter(h,'forest');
  assert.equal(h.api.stageFor(p,'forest'),stage);
  assert.equal(h.api.learningReady(p,'forest'),true);
  h.api.newMission('forest');const g=h.api.game();
  assert.equal(g.questions.length,25);
  assert.ok(g.questions.every(q=>!q.wordId||p.introducedWords[q.wordId]||p.wordStats[q.wordId]?.seen),'no unseen word in mission');
  g.correct=25;g.first=25;g.points=250;
  g.answers=g.questions.map(q=>({wordId:q.wordId,topicId:q.topicId||null,exerciseId:q.exerciseId||null,contextId:q.contextId||null,type:q.type,correct:true,attempts:1,usedHint:false,explanationUsed:false,points:10}));
  h.api.finishMission();
  assert.equal(h.api.stageFor(p,'forest'),stage+1);
  if(stage<3)assert.equal(h.api.learningReady(p,'forest'),false,'new chapter necessary');
 }
 assert.equal(Object.keys(p.introducedWords).length,33,'all grade 2 words introduced');
});
test('incomplete chapter never starts a normal mission',async()=>{
 const h=makeHarness();await h.init();h.api.load();
 h.api.newMission('forest');assert.equal(h.api.game(),null);assert.match(h.html(),/Lisek Felek/);
 h.api.nextStory();const words=h.api.storyWords(h.api.person(),'forest');for(const w of words.slice(0,5))h.api.discoverStoryWord(w.id);
 h.api.newMission('forest');assert.equal(h.api.game(),null);assert.equal(h.api.learningReady(h.api.person(),'forest'),false);
});
test('v2.7.0 six-word partial prologue can resume without resetting historical progress',async()=>{
 const input=fixture();input.profiles[0].storyProgress={forest:{step:3,seen:assets['./vocabulary.json'].filter(w=>w.world==='forest'&&w.grade<=2&&/^[a-z]{3,8}$/i.test(w.en)).slice(0,6).map(w=>w.id),introDone:true,puzzles:{search:true}}};input.profiles[0].introducedWords=Object.fromEntries(input.profiles[0].storyProgress.forest.seen.map(id=>[id,'2026-12-05']));
 const h=makeHarness(JSON.stringify(input));await h.init();h.api.load();h.api.openStory('forest');
 assert.equal(h.api.learningReady(h.api.person(),'forest'),false);
 assert.match(h.html(),/Odkrywamy słówka/);
 assert.equal(h.api.person().points,100);
});
