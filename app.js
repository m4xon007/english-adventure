/* English Adventure – Misja 25 | Offline, zero external services | v1.2.0 */
const APP_VERSION='2.7.1';
let WORLD=[
{id:'forest',name:'Magiczny Las',emoji:'🌳',desc:'Zwierzęta i przyroda'},
{id:'food',name:'Smakowita Wioska',emoji:'🍓',desc:'Jedzenie i smaki'},
{id:'school',name:'Akademia Czarów',emoji:'🎒',desc:'Szkoła i nauka'},
{id:'home',name:'Domowe Królestwo',emoji:'🏡',desc:'Dom i rodzina'},
{id:'sports',name:'Sportowa Wyspa',emoji:'🏅',desc:'Sport i ruch'},
{id:'weather',name:'Pogodowa Dolina',emoji:'🌈',desc:'Pogoda i pory roku'},
{id:'city',name:'Miasto Przygód',emoji:'🚂',desc:'Miasto i podróże'},
{id:'space',name:'Kosmiczna Misja',emoji:'🚀',desc:'Czas i kosmos'},
{id:'dragon',name:'Smocza Góra',emoji:'🐉',desc:'Emocje i przymiotniki'},
{id:'castle',name:'Zamek Mistrzów',emoji:'🏰',desc:'Wyzwania językowe'}];
let HEROES=[['🦊','Lisek Felek'],['👨‍🍳','Kucharz Karmel'],['🧙‍♀️','Czarodziejka Luna'],['🧸','Miś Bruno'],['🐯','Tygrysek Leo'],['🦋','Wróżka Tęcza'],['🚂','Konduktor Timi'],['👩‍🚀','Astronautka Maja'],['🐲','Smoczek Iskra'],['👸','Księżniczka Mira']];
let GRAMMAR=[['be','I am / You are / It is',1],['my','My / Your',1],['this','This is / It is',1],['article','A / An',1],['plural','Liczba mnoga -s',1],['like',"I like / I don't like",1],['what','What / Who',1],['commands','Polecenia',1],['can',"Can / Can't",2],['can-q','Can you...?',2],['have',"Have got / Haven't got",2],['has',"Has got / Hasn't got",2],['have-q','Have you got...?',2],['there','There is / There are',2],['prepositions','In / On / Under / Next to',2],['pronouns','He / She / It + is',2],['like-q','Do you like...?',2],['present-i','Present Simple – I / You / We',3],['present-he','Present Simple – He / She',3],['dont',"Don't / Doesn't",3],['does','Do / Does',3],['continuous','Present Continuous',3],['doing','What are you doing?',3],['how-many','How many / How much',3],['whose',"Whose / 's",3]];
let EXPEDITIONS=[{"id":"friends","title":"Zaginieni Przyjaciele","subtitle":"Wyprawa I","emoji":"🌈","description":"Ocal bohaterów dziesięciu magicznych krain!","worldIds":["forest","food","school","home","sports","weather","city","space","dragon","castle"],"status":"available"},{"id":"kingdom","title":"Tajemnica Zaginionego Królestwa","subtitle":"Wyprawa II","emoji":"🏝️","description":"Nowe krainy, więcej słów i trudniejsze zadania. Już wkrótce!","worldIds":[],"status":"coming_soon"}];
const GRAMMAR_STATES=['locked','learning','review','mastered'];
let GRAMMAR_EXERCISES=[];
let CONTEXT_EXERCISES=[];
const GRAMMAR_LESSONS={"be":["Am używamy z I, is z he/she/it, a are z you/we/they.","I am happy. — Jestem szczęśliwy."],"my":["My to „mój”, a your to „twój”.","My bag is blue. — Moja torba jest niebieska."],"this":["This is znaczy „to jest”.","This is a cat. — To jest kot."],"article":["A i an stawiamy przed jedną rzeczą. An przed dźwiękiem samogłoski.","A dog, an apple."],"plural":["Gdy rzeczy jest więcej, często dodajemy do słowa -s.","One cat, two cats."],"like":["I like to „lubię”. I don't like to „nie lubię”.","I like apples. — Lubię jabłka."],"what":["What pyta „co?”, a who pyta „kto?”.","What is it? Who is she?"],"commands":["Polecenia często zaczynają się od czasownika.","Open the book! — Otwórz książkę!"],"can":["Can znaczy „potrafię” lub „mogę”, can't — „nie potrafię” lub „nie mogę”.","A bird can fly. A penguin can't fly."],"can-q":["O umiejętność pytamy, zaczynając od Can.","Can you swim? — Czy umiesz pływać?"],"have":["Have got to „mam”, haven't got to „nie mam”.","I have got a bike."],"has":["He, she i it łączymy z has got: „ma”.","She has got a cat."],"have-q":["Have you got...? znaczy „Czy masz...?”.","Have you got a dog?"],"there":["There is to „jest”, a there are to „są”.","There is a ball. There are two balls."],"prepositions":["In to „w”, on „na”, under „pod”, next to „obok”.","The cat is under the table."],"pronouns":["He to on, she to ona, a it używamy do rzeczy.","He is happy. She is happy."],"like-q":["Do you like...? to „Czy lubisz...?”.","Do you like bananas?"],"present-i":["Z I, you i we używamy zwykłej formy czasownika.","We play football."],"present-he":["Z he i she do czasownika często dodajemy -s.","She plays football."],"dont":["Don't i doesn't pomagają powiedzieć „nie robi”.","I don't play. He doesn't play."],"does":["Do i does pomagają pytać. Does używamy przy he, she, it.","Do you play? Does she play?"],"continuous":["Gdy coś dzieje się teraz, używamy am/is/are i końcówki -ing.","I am reading. — Właśnie czytam."],"doing":["What are you doing? pyta, co teraz robisz.","I'm drawing. — Rysuję."],"how-many":["How many pyta o rzeczy, które liczymy. How much o ilość.","How many apples? How much water?"],"whose":["Whose pyta „czyj?”, a 's pokazuje właściciela.","Whose bag is it? It's Anna's."]};

const RPG_ITEMS=[{"id":"feather","emoji":"🪶","name":"Pióro Sówki","description":"Wstawia poprawne słowo podczas układania zdania."},{"id":"crystal","emoji":"🔍","name":"Kryształ Odkrywcy","description":"Usuwa dwie błędne odpowiedzi."},{"id":"hourglass","emoji":"⏳","name":"Klepsydra Czasu","description":"Daje trzecią próbę odpowiedzi."},{"id":"potion","emoji":"🧪","name":"Eliksir Pamięci","description":"Pokazuje krótkie przypomnienie i wskazówkę."}];
const OWL_COMMENTS={
 lesson:['🦉 Huuu! Zanim zaczniemy, pokażę Ci mały sekret!','🦉 Otwieramy magiczny podręcznik. Zobacz, jakie to proste!','🦉 Nauczymy się czegoś nowego. Bez pośpiechu!'],
 success:['🦉 Moje pióra zatańczyły z radości!','🦉 Świetna robota! Smok aż zgubił okulary!','🦉 Brawo! Wymyślę medal za takie skupienie!'],
 mistake:['🦉 Hop! To jeszcze nie ta odpowiedź. Poszukajmy wskazówki.','🦉 Nawet mądre sówki czasem się mylą. Spróbuj inaczej!','🦉 Spokojnie, każde zaklęcie wymaga praktyki.'],
 rescue:['🦉 Bohater uratowany! Co za wspaniała wyprawa!','🦉 A nie mówiłam? Razem potrafimy czynić cuda!'],
 loot:['🦉 Coś błyszczy w trawie! Trafia do Twojego plecaka!','🦉 Huuu! Znalazłam dla Ciebie magiczny skarb!']
};
function owlComment(kind){return rand(OWL_COMMENTS[kind]||OWL_COMMENTS.lesson)}
function itemCount(p,id){return Math.max(0,Math.min(9,Number(p.inventory?.[id])||0))}
function totalItems(p){return RPG_ITEMS.reduce((n,it)=>n+itemCount(p,it.id),0)}
function grantLoot(p,mission){p.inventory||={};p.lootDays||=[];if(mission.quick||mission.world==='mixed'||mission.correct<18||p.lootDays.includes(date())||totalItems(p)>=6)return null;const item=RPG_ITEMS[(p.lootDays.length+Math.max(0,mission.stage))%RPG_ITEMS.length];p.inventory[item.id]=itemCount(p,item.id)+1;p.lootDays.push(date());return item}
function backpackView(p,compact=false){return `<section class="rpg-bag"><div class="game-top"><b>🎒 Plecak Odkrywcy</b><span class="pill">${totalItems(p)}/6 przedmiotów</span></div><div class="rpg-bag-grid">${RPG_ITEMS.map(it=>`<div class="rpg-bag-item"><span class="rpg-icon">${it.emoji}</span><b>${esc(it.name)}</b><small>${esc(it.description)}</small><span class="pill">×${itemCount(p,it.id)}</span></div>`).join('')}</div>${compact?'':'<p class="muted small">Jeden przedmiot na misję. Przedmioty nie zastępują bezpłatnych wyjaśnień Sówki. Magiczny łup można zdobyć maksymalnie raz dziennie.</p>'}</section>`}
function eligibleItem(q,id){if(!q||q.finished)return false;if(id==='feather')return q.type==='sentence-order'&&(q.sentenceHintCount||0)<3;if(id==='crystal')return Array.isArray(q.options)&&q.options.length>=4&&!['order','sentence-order','grammar-type','type-en'].includes(q.type)&&q.options.filter(x=>x!==q.correct&&!q.hiddenOptions?.includes(x)).length>=2;if(id==='hourglass')return q.attempts<2&&!q.extraAttempt;if(id==='potion')return !q.potionUsed}
function useItem(id){const p=person(),q=current();if(!game||!q||!RPG_ITEMS.some(it=>it.id===id)||game.usedItem||itemCount(p,id)<1||!eligibleItem(q,id))return;
 if(id==='feather'&&!fillSentenceHint(q))return;
 if(id==='crystal'){q.hiddenOptions||=[];q.hiddenOptions.push(...q.options.filter(x=>x!==q.correct&&!q.hiddenOptions.includes(x)).slice(0,2));q.usedHint=true}
 if(id==='hourglass'){q.extraAttempt=true;q.usedHint=true}
 if(id==='potion'){q.potionUsed=true;q.usedHint=true;q.potionMessage=q.topicId?grammarLesson(q).join(' — '):'Pomyśl, jak połączyć angielskie słowo ze znaczeniem. Spróbuj przypomnieć sobie przykład z wcześniejszej misji.'}
 p.inventory[id]--;game.usedItem=id;persist();renderGame();
}

/* v2.6.0 — daily learning plan: advisory, never unlocks parent-locked material */
function activeLessonTopics(p){
 return GRAMMAR.filter(t=>grammarStatus(p,t[0])!=='locked'&&GRAMMAR_EXERCISES.some(e=>e.topic===t[0]));
}
function planDateOffset(day){if(!/^\d{4}-\d{2}-\d{2}$/.test(day||''))return null;const t=Date.parse(day+'T12:00:00Z');return Number.isFinite(t)?Math.floor(t/86400000):null}
function topicPlan(p,referenceDay=date()){
 const now=planDateOffset(referenceDay),recent=(p.learningJournal||[]).filter(e=>e.topics||e.kind==='mini');
 return activeLessonTopics(p).map(t=>{
  const id=t[0],status=grammarStatus(p,id);
  const logs=recent.filter(e=>e.topics?.[id]?.seen);
  const ev=topicEvidence(p,id),last=logs.at(-1),lastDay=last?.date||null;
  const elapsed=now!==null&&lastDay?Math.max(0,now-(planDateOffset(lastDay)??now)):null;
  const lastAttempts=logs.slice(-3).reduce((n,e)=>n+e.topics[id].seen,0);
  const lastIndependent=logs.slice(-3).reduce((n,e)=>n+e.topics[id].independent,0);
  const helped=logs.slice(-3).reduce((n,e)=>n+e.topics[id].hints+e.topics[id].explanations,0);
  const independentRatio=lastAttempts?lastIndependent/lastAttempts:null;
  const weak=lastAttempts>=3&&(independentRatio<.6||helped/lastAttempts>=.5);
  const newTopic=logs.length===0;
  let kind,reason,priority;
  if(newTopic){kind='new';reason='Nowy temat — Sówka zacznie od wyjaśnienia i przykładu.';priority=status==='learning'?75:50}
  else if(weak){kind='practice';reason='Ostatnio potrzebne były podpowiedzi. Poćwiczymy spokojniej.';priority=100}
  else if(elapsed!==null&&elapsed>=3){kind='review';reason='Minęły co najmniej trzy dni. Sprawdźmy, co zostało w pamięci.';priority=90+Math.min(elapsed,14)}
  else if(elapsed!==null&&elapsed>=1){kind='review';reason='Dobry moment na krótkie przypomnienie.';priority=68}
  else{kind='fresh';reason='Temat był już ćwiczony dzisiaj — możesz wrócić później.';priority=20}
  if(status==='mastered'&&!weak&&!newTopic)priority-=15;
  return {id,name:t[1],status,kind,reason,priority,lastDay,independent:ev.independent,days:ev.days,attempts:ev.attempts,help:ev.help};
 }).sort((a,b)=>b.priority-a.priority||a.name.localeCompare(b.name,'pl'));
}
function recommendedLesson(p,day=date()){return topicPlan(p,day)[0]||null}
function renderLearningPlan(){screen='plan';const p=person(),topics=topicPlan(p),best=topics[0];layout(`<section class="panel owl-plan"><div class="kicker">🦉 Sówka Mądralinka proponuje</div><h1>Twój plan nauki</h1><p>Proponuję krótką lekcję na podstawie ćwiczeń i podpowiedzi. Możesz wybrać inny temat. O tym, czego można się uczyć, decyduje rodzic.</p>${best?`<div class="owl-plan-hero"><span class="owl-plan-emoji">🦉📚</span><div><div class="kicker">${best.kind==='new'?'Poznaj nową sztuczkę':best.kind==='practice'?'Poćwiczmy razem':best.kind==='review'?'Czas przypomnieć':'Trening dla chętnych'}</div><h2>${esc(best.name)}</h2><p>${esc(best.reason)}</p><button class="button gold" data-action="recommended-lesson" data-topic="${esc(best.id)}">✨ Zacznij lekcję Sówki (do 6 pytań)</button></div></div><h2>📚 Wybierz inny temat</h2><div class="owl-plan-list">${topics.map(t=>`<div class="owl-plan-row"><div><b>${esc(t.name)}</b><p class="muted small">${esc(t.reason)}</p><small class="muted">Samodzielnie: ${t.independent} odpowiedzi · ${t.days} dni</small></div><button class="button secondary sm" data-action="lesson-topic" data-topic="${esc(t.id)}">Ćwicz</button></div>`).join('')}</div>`:'<div class="notice">🦉 Rodzic nie włączył jeszcze tematów gramatycznych. Możesz dalej poznawać słówka i krainy!</div>'}<p class="muted small">Lekcje nie cofają postępów, nie dają dodatkowych minut tabletu i nie zmieniają programu nauki rodzica.</p><div class="actions"><button class="button secondary" data-action="home">⬅️ Wróć do wypraw</button></div></section>`)}
function lessonTopic(p){return recommendedLesson(p)?.id||null}
function startMiniLesson(topic){const p=person();if(!GRAMMAR.some(t=>t[0]===topic)||grammarStatus(p,topic)==='locked')return notify('Najpierw odblokuj temat w Strefie rodzica');const pool=GRAMMAR_EXERCISES.filter(e=>e.topic===topic);if(pool.length<1)return notify('Brak ćwiczeń dla tematu');if(p.currentMission&&!confirm('Masz niedokończoną misję. Rozpocząć nową?'))return;
 const world=WORLD[0].id,base=vocab.find(w=>w.grade<=p.grade)||vocab[0];if(!base)return;
 const recent=(p.learningJournal||[]).filter(e=>e.topics?.[topic]?.seen),lastIds=new Set(recent.slice(-2).flatMap(e=>e.exerciseIds||[]));
 const ranked=[...pool].sort((a,b)=>{const sa=p.grammarExerciseStats?.[a.id],sb=p.grammarExerciseStats?.[b.id];const score=e=>{const stat=p.grammarExerciseStats?.[e.id];return (stat?.seen?10:20)+(stat?.seen&&stat.first/stat.seen<.7?12:0)-(lastIds.has(e.id)?5:0)};return score(b)-score(a)||a.id.localeCompare(b.id)});
 const limit=Math.min(6,ranked.length),selected=ranked.slice(0,limit);
 const questions=selected.map(e=>grammarQuestion(e,grammarStatus(p,topic),{wordId:base.id}));
 game={id:uuid(),world:'mini',mini:true,miniTopic:topic,stage:0,quick:true,index:0,questions,hints:3,points:0,correct:0,first:0,second:0,withHint:0,answers:[],recapCount:0,usedItem:null,createdAt:new Date().toISOString()};
 feedback=null;sequence=[];composing='';wrongChoice='';screen='game';persist();render();
}
function lessonNeeded(p,q){return !!q?.topicId&&!q.finished&&!q.lessonReady&&grammarStatus(p,q.topicId)==='learning'&&!p.taughtTopics?.[q.topicId]}
function finishIntroLesson(){const p=person(),q=current();if(!q?.topicId)return;p.taughtTopics||={};p.taughtTopics[q.topicId]=date();q.lessonReady=true;persist();renderGame()}
function grammarQuestion(e,status,base){
 const history=person()?.grammarStats?.[e.topic];const needsSupport=history?.seen>=3&&(history.first/history.seen<.6||((history.hints||0)+(history.explanations||0))/history.seen>.6);
 const type=status==='learning'||(needsSupport&&Math.random()<.85)||(status==='review'&&Math.random()<.55)||(status==='mastered'&&Math.random()<.25)?'grammar-choice':'grammar-type';
 const canTopic=e.topic==='can'||e.topic==='can-q';
 const hint=canTopic?(e.hint||'Can oznacza „potrafię” lub „mogę”, a can’t — „nie potrafię” lub „nie mogę”.'):e.hint||'Przeczytaj uważnie całe zdanie.';
 return {id:uuid(),wordId:base.wordId,topicId:e.topic,exerciseId:e.id,type,options:type==='grammar-choice'?shuffle(e.options):[],correct:e.correct,prompt:canTopic?(type==='grammar-type'?'✏️ CAN / CAN’T — uzupełnij zdanie bez podpowiedzi':'✨ CAN / CAN’T — wybierz właściwą formę'):(type==='grammar-type'?'Uzupełnij lukę samodzielnie':'Wybierz słowo pasujące do zdania'),display:e.display,hint,attempts:0,usedHint:false,finished:false,hiddenOptions:[],explanationOpen:false,explanationUsed:false};
}
function addContextQuestions(questions,p,world,stage){
 if(p.grade<2)return questions;
 const entries=shuffle(CONTEXT_EXERCISES.filter(e=>e.world===world&&e.grade<=p.grade)).slice(0,stage===0?1:2);
 const indices=shuffle(questions.map((q,i)=>({q,i})).filter(x=>!x.q.isRecap&&!x.q.topicId).map(x=>x.i));
 for(let k=0;k<Math.min(entries.length,indices.length);k++){
  const e=entries[k],base=questions[indices[k]],audio=e.kind==='dialogue'&&stage>=2&&'speechSynthesis' in window;
  questions[indices[k]]={id:uuid(),wordId:base.wordId,contextId:e.id,type:audio?'context-listen':e.kind==='dialogue'?'context-dialogue':'context-read',options:shuffle(e.options),correct:e.correct,prompt:e.prompt,display:audio?'🎧 Posłuchaj rozmowy i odpowiedz na pytanie.':e.text,audioText:audio?e.text:null,hint:e.hint,attempts:0,usedHint:false,finished:false,hiddenOptions:[],isRecap:false};
 }
 return questions;
}
function speakContext(q,rate=.78){
 if(!q||!q.audioText)return;
 if(!('speechSynthesis' in window))return notify('Brak dostępnego lektora');
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(q.audioText.replace(/^[AB]: /gm,''));
 u.lang='en-GB';u.rate=rate;speechSynthesis.speak(u);
}
function includeGrammarQuestions(questions,p,world,stage){
 const active=GRAMMAR.filter(t=>grammarStatus(p,t[0])!=='locked').map(t=>t[0]);
 if(!active.length)return questions;
 const quota=stage===3?8:stage===2?7:stage===1?5:3;
 const chosen=weightedGrammarExamples(p,active,world).slice(0,quota);
 if(!chosen.length)return questions;
 const indices=shuffle(questions.map((q,i)=>({q,i})).filter(x=>!x.q.isRecap).map(x=>x.i));
 for(let j=0;j<Math.min(chosen.length,indices.length);j++){
   const index=indices[j],e=chosen[j],status=grammarStatus(p,e.topic);
   questions[index]=grammarQuestion(e,status,questions[index]);
 }
 return questions;
}
function grammarStatus(p,id){return GRAMMAR_STATES.includes(p.grammarPlan?.[id])?p.grammarPlan[id]:'locked'}
function rescued(p,world){return stageFor(p,world)>=STAGES.length}
const AVATARS=['🐵','🦄','🦊','🐼','🐉','🐧','🐻','🐨','🐸','🐱','🦁','🐰'];
const STICKERS=["🦄","🐵","🐼","🐉","🦋","🦊","🐨","🐰","🐯","🐻","🐸","🐧","🦁","🦕","🐬","🦜","🦩","🐿️","🐢","🐳","🌈","⭐","🏆","👑","💎","🎨","🚀","🎈","🍀","🧁","🎯","🏅","🎉","🎁","🌻","🧸","🍉","🦉","🐝","🦖","🦔","🐙","🐞","🦒","🦓","🦘","🦚","🐲","🍭","🎠","🎪","🌟","💖","💫","🪄","🌺","🎀","🐣","☀️","🌙","🐵✨","🐵🌈","🐵💎","🐵👑","🐵🎀","🐵⭐","🦄✨","🦄🌈","🦄💎","🦄👑","🦄🎀","🦄⭐","🦊✨","🦊🌈","🦊💎","🦊👑","🦊🎀","🦊⭐","🐼✨","🐼🌈","🐼💎","🐼👑","🐼🎀","🐼⭐","🐉✨","🐉🌈","🐉💎","🐉👑","🐉🎀","🐉⭐","🐧✨","🐧🌈","🐧💎","🐧👑","🐧🎀","🐧⭐","🐻✨","🐻🌈","🐻💎","🐻👑","🐻🎀","🐻⭐","🐨✨","🐨🌈","🐨💎","🐨👑","🐨🎀","🐨⭐","🐸✨","🐸🌈","🐸💎","🐸👑","🐸🎀","🐸⭐","🐱✨","🐱🌈","🐱💎","🐱👑","🐱🎀","🐱⭐","🦁✨","🦁🌈","🦁💎","🦁👑","🦁🎀","🦁⭐","🐰✨","🐰🌈","🐰💎","🐰👑","🐰🎀","🐰⭐","🐯✨","🐯🌈","🐯💎","🐯👑","🐯🎀","🐯⭐","🐬✨","🐬🌈","🐬💎","🐬👑","🐬🎀","🐬⭐","🦜✨","🦜🌈","🦜💎","🦜👑","🦜🎀","🦜⭐","🐢✨","🐢🌈","🐢💎","🐢👑","🐢🎀","🐢⭐","🦋✨","🦋🌈","🦋💎","🦋👑","🦋🎀","🦋⭐","🦖✨","🦖🌈","🦖💎","🦖👑","🦖🎀","🦖⭐","🦔✨","🦔🌈","🦔💎","🦔👑","🦔🎀","🦔⭐","🐙✨","🐙🌈","🐙💎","🐙👑","🐙🎀","🐙⭐","🦒✨","🦒🌈","🦒💎","🦒👑","🦒🎀","🦒⭐","🦓✨","🦓🌈","🦓💎","🦓👑","🦓🎀","🦓⭐","🦘✨","🦘🌈","🦘💎","🦘👑","🦘🎀","🦘⭐","🦚✨","🦚🌈","🦚💎","🦚👑","🦚🎀","🦚⭐","🐲✨","🐲🌈","🐲💎","🐲👑","🐲🎀","🐲⭐","🐝✨","🐝🌈","🐝💎","🐝👑","🐝🎀","🐝⭐","🐞✨","🐞🌈","🐞💎","🐞👑","🐞🎀","🐞⭐","🦉✨","🦉🌈","🦉💎","🦉👑","🦉🎀","🦉⭐","🐣✨","🐣🌈","🐣💎","🐣👑","🐣🎀","🐣⭐","🐳✨","🐳🌈","🐳💎","🐳👑","🐳🎀","🐳⭐"];
const PRAISE=["Małpka aż zgubiła banana z wrażenia! 🍌","Jednorożec przesyła magiczne brawa! 🦄","Ale z Ciebie bystrzak! 🦊","Smok robi fikołka z radości! 🐉","Pingwin tańczy zwycięski taniec! 🐧","Znakomicie, odkrywco! 🌟","Panda podskakuje z zachwytu! 🐼","Fantastycznie! Tak trzymaj! 🎉","Wiedziałem, że dasz radę! 💜","Świetna robota, mistrzu słówek! 🏆","Czary-mary, odpowiedź doskonała! ✨","Brawo! Zasłużone brawa! 👏","Małpka tańczy z radości! ✨","Małpka bije Ci ogromne brawa! ✨","Małpka ogłasza Cię mistrzem słówek! ✨","Małpka robi fikołka z zachwytu! ✨","Małpka wysyła Ci magiczną piątkę! ✨","Małpka nie może uwierzyć, jak świetnie Ci idzie! ✨","Małpka zaprasza Cię na paradę zwycięzców! ✨","Małpka przynosi Ci złotą gwiazdkę! ✨","Panda tańczy z radości! ✨","Panda bije Ci ogromne brawa! ✨","Panda ogłasza Cię mistrzem słówek! ✨","Panda robi fikołka z zachwytu! ✨","Panda wysyła Ci magiczną piątkę! ✨","Panda nie może uwierzyć, jak świetnie Ci idzie! ✨","Panda zaprasza Cię na paradę zwycięzców! ✨","Panda przynosi Ci złotą gwiazdkę! ✨","Jednorożec tańczy z radości! ✨","Jednorożec bije Ci ogromne brawa! ✨","Jednorożec ogłasza Cię mistrzem słówek! ✨","Jednorożec robi fikołka z zachwytu! ✨","Jednorożec wysyła Ci magiczną piątkę! ✨","Jednorożec nie może uwierzyć, jak świetnie Ci idzie! ✨","Jednorożec zaprasza Cię na paradę zwycięzców! ✨","Jednorożec przynosi Ci złotą gwiazdkę! ✨","Smok tańczy z radości! ✨","Smok bije Ci ogromne brawa! ✨","Smok ogłasza Cię mistrzem słówek! ✨","Smok robi fikołka z zachwytu! ✨","Smok wysyła Ci magiczną piątkę! ✨","Smok nie może uwierzyć, jak świetnie Ci idzie! ✨","Smok zaprasza Cię na paradę zwycięzców! ✨","Smok przynosi Ci złotą gwiazdkę! ✨","Pingwin tańczy z radości! ✨","Pingwin bije Ci ogromne brawa! ✨","Pingwin ogłasza Cię mistrzem słówek! ✨","Pingwin robi fikołka z zachwytu! ✨","Pingwin wysyła Ci magiczną piątkę! ✨","Pingwin nie może uwierzyć, jak świetnie Ci idzie! ✨","Pingwin zaprasza Cię na paradę zwycięzców! ✨","Pingwin przynosi Ci złotą gwiazdkę! ✨","Lisek tańczy z radości! ✨","Lisek bije Ci ogromne brawa! ✨","Lisek ogłasza Cię mistrzem słówek! ✨","Lisek robi fikołka z zachwytu! ✨","Lisek wysyła Ci magiczną piątkę! ✨","Lisek nie może uwierzyć, jak świetnie Ci idzie! ✨","Lisek zaprasza Cię na paradę zwycięzców! ✨","Lisek przynosi Ci złotą gwiazdkę! ✨","Królik tańczy z radości! ✨","Królik bije Ci ogromne brawa! ✨","Królik ogłasza Cię mistrzem słówek! ✨","Królik robi fikołka z zachwytu! ✨","Królik wysyła Ci magiczną piątkę! ✨","Królik nie może uwierzyć, jak świetnie Ci idzie! ✨","Królik zaprasza Cię na paradę zwycięzców! ✨","Królik przynosi Ci złotą gwiazdkę! ✨","Sowa tańczy z radości! ✨","Sowa bije Ci ogromne brawa! ✨","Sowa ogłasza Cię mistrzem słówek! ✨","Sowa robi fikołka z zachwytu! ✨","Sowa wysyła Ci magiczną piątkę! ✨","Sowa nie może uwierzyć, jak świetnie Ci idzie! ✨","Sowa zaprasza Cię na paradę zwycięzców! ✨","Sowa przynosi Ci złotą gwiazdkę! ✨","Żółw tańczy z radości! ✨","Żółw bije Ci ogromne brawa! ✨","Żółw ogłasza Cię mistrzem słówek! ✨","Żółw robi fikołka z zachwytu! ✨","Żółw wysyła Ci magiczną piątkę! ✨","Żółw nie może uwierzyć, jak świetnie Ci idzie! ✨","Żółw zaprasza Cię na paradę zwycięzców! ✨","Żółw przynosi Ci złotą gwiazdkę! ✨","Krokodyl tańczy z radości! ✨","Krokodyl bije Ci ogromne brawa! ✨","Krokodyl ogłasza Cię mistrzem słówek! ✨","Krokodyl robi fikołka z zachwytu! ✨","Krokodyl wysyła Ci magiczną piątkę! ✨","Krokodyl nie może uwierzyć, jak świetnie Ci idzie! ✨","Krokodyl zaprasza Cię na paradę zwycięzców! ✨","Krokodyl przynosi Ci złotą gwiazdkę! ✨","Miś tańczy z radości! ✨","Miś bije Ci ogromne brawa! ✨","Miś ogłasza Cię mistrzem słówek! ✨","Miś robi fikołka z zachwytu! ✨","Miś wysyła Ci magiczną piątkę! ✨","Miś nie może uwierzyć, jak świetnie Ci idzie! ✨","Miś zaprasza Cię na paradę zwycięzców! ✨","Miś przynosi Ci złotą gwiazdkę! ✨","Delfin tańczy z radości! ✨","Delfin bije Ci ogromne brawa! ✨","Delfin ogłasza Cię mistrzem słówek! ✨","Delfin robi fikołka z zachwytu! ✨","Delfin wysyła Ci magiczną piątkę! ✨","Delfin nie może uwierzyć, jak świetnie Ci idzie! ✨","Delfin zaprasza Cię na paradę zwycięzców! ✨","Delfin przynosi Ci złotą gwiazdkę! ✨","Motyl tańczy z radości! ✨","Motyl bije Ci ogromne brawa! ✨","Motyl ogłasza Cię mistrzem słówek! ✨","Motyl robi fikołka z zachwytu! ✨","Motyl wysyła Ci magiczną piątkę! ✨","Motyl nie może uwierzyć, jak świetnie Ci idzie! ✨","Motyl zaprasza Cię na paradę zwycięzców! ✨","Motyl przynosi Ci złotą gwiazdkę! ✨","Robot tańczy z radości! ✨","Robot bije Ci ogromne brawa! ✨","Robot ogłasza Cię mistrzem słówek! ✨","Robot robi fikołka z zachwytu! ✨","Robot wysyła Ci magiczną piątkę! ✨","Robot nie może uwierzyć, jak świetnie Ci idzie! ✨","Robot zaprasza Cię na paradę zwycięzców! ✨","Robot przynosi Ci złotą gwiazdkę! ✨","Czarodziej tańczy z radości! ✨","Czarodziej bije Ci ogromne brawa! ✨","Czarodziej ogłasza Cię mistrzem słówek! ✨","Czarodziej robi fikołka z zachwytu! ✨","Czarodziej wysyła Ci magiczną piątkę! ✨","Czarodziej nie może uwierzyć, jak świetnie Ci idzie! ✨","Czarodziej zaprasza Cię na paradę zwycięzców! ✨","Czarodziej przynosi Ci złotą gwiazdkę! ✨","Tygrys tańczy z radości! ✨","Tygrys bije Ci ogromne brawa! ✨","Tygrys ogłasza Cię mistrzem słówek! ✨","Tygrys robi fikołka z zachwytu! ✨","Tygrys wysyła Ci magiczną piątkę! ✨","Tygrys nie może uwierzyć, jak świetnie Ci idzie! ✨","Tygrys zaprasza Cię na paradę zwycięzców! ✨","Tygrys przynosi Ci złotą gwiazdkę! ✨"];
const AGAIN=["Blisko! Spróbuj jeszcze raz! 💜","Pomyłki pomagają się uczyć! 🌱","Nie poddawaj się, masz drugą szansę! 🐼","Smok trzyma kciuki za drugą próbę! 🐉","Blisko! Spójrz jeszcze raz. 🔍","Panda mówi: spokojnie, spróbuj ponownie. 🐼","Sowa radzi: przeczytaj odpowiedzi jeszcze raz. 🦉","To dopiero pierwsza próba! 💜","Lisek trzyma kciuki. 🦊","Nie spieszymy się, czasu jest dużo. 🐢","Sprawdź litery jeszcze raz. 🧩","Może warto odsłuchać słówko? 🎧","Nawet smoki czasem się mylą! 🐉","Jeszcze jedna szansa! 🌟","Warto spróbować innej odpowiedzi. 🔎","Pomyśl chwilkę i spróbuj znów. 🧠","Pierwsze podejście to rozgrzewka! 🎯","Królik kibicuje Ci z całych sił! 🐰","Zagadka jeszcze nie została rozwiązana! 🗝️","Nie poddawaj się po jednej próbie. 🌻","Małpka liczy na Twój spryt! 🍌","Może pomoże Ci polskie znaczenie? 📖","Spokojny oddech i druga próba! 🌈","Już prawie! Spróbuj ponownie. ⭐"];
const FAIL=["To słówko wróci do ćwiczeń. Dasz radę! 💪","Teraz już wiesz! Zapamiętamy je razem. 🌱","Każdy odkrywca czasem się myli. 🧭","To słówko jeszcze wróci do powtórek. 📚","Nie każda zagadka udaje się od razu. 🧩","Teraz poznaliśmy dobrą odpowiedź! 🌟","Najważniejsze, że próbujesz! 💜","Sowa zapisuje to słówko do nauki. 🦉","Małpka mówi: następnym razem się uda! 🐵","To była dobra okazja do nauki. 🌱","Nie szkodzi, idziemy dalej. 🚀","Pamiętaj: każdy mistrz kiedyś ćwiczył! 🏆","Czasem trzeba powtórzyć słówko kilka razy. 🔁","Spróbujemy tego słówka później. 🐼","Znamy już poprawną odpowiedź! 🧠","To trudniejsze słówko, poćwiczymy je razem. 💪","W tej krainie uczymy się swoim tempem. 🐢","Dobrze, że spróbowaliśmy! 🌷","Panda też codziennie uczy się czegoś nowego. 🐼","Kolejne podejście będzie łatwiejsze. ☀️","Warto zapamiętać poprawną odpowiedź. 📖","Lisek dodaje słówko do swojej kolekcji. 🦊","Każda pomyłka to kolejna wskazówka. 🧭"];
function pickComment(pool,profile){profile.commentHistory||=[];const fresh=pool.filter(c=>!profile.commentHistory.includes(c));const chosen=rand(fresh.length?fresh:pool);profile.commentHistory.push(chosen);if(profile.commentHistory.length>12)profile.commentHistory.shift();return chosen}
function pickSticker(profile,special=false){const pool=special?STICKERS.filter(s=>s.includes('👑')||s.includes('💎')||s.includes('✨')):STICKERS;const owned=new Set(profile.stickers.map(s=>s.sticker));const fresh=pool.filter(s=>!owned.has(s));return rand(fresh.length?fresh:pool)}
const PIC={butterfly:'🦋',squirrel:'🐿️',hedgehog:'🦔',turtle:'🐢',dolphin:'🐬',whale:'🐳',penguin:'🐧',parrot:'🦜',crocodile:'🐊',giraffe:'🦒',rabbit:'🐰',hamster:'🐹',spider:'🕷️',insect:'🐞',forest:'🌳',river:'🏞️',mountain:'⛰️',island:'🏝️',breakfast:'🥞',sandwich:'🥪',pancake:'🥞',cheese:'🧀',yoghurt:'🥛',strawberry:'🍓',blueberry:'🫐',pineapple:'🍍',cucumber:'🥒',carrot:'🥕',potato:'🥔',tomato:'🍅',mushroom:'🍄',watermelon:'🍉',lemonade:'🍋',restaurant:'🍽️',dessert:'🍰',classroom:'🏫',playground:'🛝',homework:'📚',notebook:'📓',ruler:'📏',rubber:'🩹',scissors:'✂️',backpack:'🎒',library:'📚',teacher:'👩‍🏫',dictionary:'📖',bedroom:'🛏️',bathroom:'🛁',kitchen:'🍳',garden:'🌻',balcony:'🏠',stairs:'🪜',mirror:'🪞',pillow:'🛏️',blanket:'🧶',armchair:'🪑',carpet:'🧶',fridge:'🧊',cousin:'👧',swimming:'🏊',cycling:'🚴',running:'🏃',jumping:'🤸',dancing:'💃',climbing:'🧗',skating:'⛸️',skiing:'⛷️',gymnastics:'🤸',football:'⚽',basketball:'🏀',volleyball:'🏐',tennis:'🎾',stadium:'🏟️',sunny:'☀️',cloudy:'☁️',windy:'💨',rainy:'🌧️',snowy:'❄️',stormy:'⛈️',foggy:'🌫️',rainbow:'🌈',thunder:'🌩️',lightning:'⚡',spring:'🌷',summer:'🌞',autumn:'🍂',winter:'⛄',umbrella:'☂️',snowflake:'❄️',street:'🛣️',station:'🚉',airport:'✈️',supermarket:'🛒',pharmacy:'💊',hospital:'🏥',museum:'🏛️',cinema:'🎬',theatre:'🎭',bookshop:'📚',bakery:'🥖',ticket:'🎟️',bicycle:'🚲',scooter:'🛴',bridge:'🌉',morning:'🌅',evening:'🌇',calendar:'📅',birthday:'🎂',weekend:'🎉',holiday:'🏖️',astronaut:'👩‍🚀',planet:'🪐',spaceship:'🛸',galaxy:'🌌',star:'⭐',moon:'🌙',telescope:'🔭',rocket:'🚀',treasure:'💎',dragon:'🐉',castle:'🏰',kingdom:'🏰',knight:'🛡️',princess:'👸',wizard:'🧙',invitation:'💌',celebration:'🎊'};
const SENTENCES={"butterfly":"A colorful _____ is flying over the flowers.","squirrel":"A _____ is climbing a tree.","hedgehog":"A small _____ is hiding under the leaves.","rabbit":"The _____ has two long ears.","penguin":"The _____ cannot fly, but it can swim.","breakfast":"I eat _____ every morning before school.","sandwich":"I have a cheese _____ for lunch.","cucumber":"We put a _____ in the salad.","strawberry":"The red _____ tastes sweet.","classroom":"Our _____ has desks and a whiteboard.","homework":"I do my _____ after school.","backpack":"I put my books in my _____.","kitchen":"We cook dinner in the _____.","bedroom":"I sleep in my _____.","mirror":"I can see my face in the _____.","swimming":"I go _____ at the pool.","basketball":"We bounce the ball when we play _____.","windy":"It is _____ today, so hold your hat!","umbrella":"Take an _____ because it is raining.","rainbow":"After the rain, we saw a colorful _____.","airport":"We arrive at the _____ before our flight.","ticket":"You need a _____ to enter the cinema.","astronaut":"The _____ is travelling into space.","planet":"Earth is a _____ in our solar system.","telescope":"We look at the stars through a _____.","treasure":"The pirates are looking for hidden _____.","castle":"The king lives in a big _____.","brave":"The _____ firefighter helps people.","different":"These two pictures are _____.","careful":"Be _____ when you cross the street.","sea":"The _____ looks blue today.","ocean":"The _____ is very big.","shark":"The _____ swims quickly.","whale":"A _____ is a very large animal.","dolphin":"The _____ jumps out of the water.","octopus":"An _____ has eight arms.","crab":"A _____ walks across the sand.","shell":"I found a pretty _____ on the beach.","coral":"Colorful _____ grows under the sea.","wave":"A big _____ hits the rocks.","boat":"We travel in a small _____.","seal":"A _____ swims in the sea.","submarine":"The _____ moves under the water.","diver":"The _____ explores the ocean.","reef":"Fish live near the _____.","pirate":"The _____ looks for hidden treasure.","captain":"The _____ leads the crew.","sailor":"A _____ works on a ship.","parrot":"The _____ sits on the captain's shoulder.","map":"The _____ shows the way to the island.","compass":"A _____ helps us find north.","chest":"The _____ is full of gold coins.","flag":"The _____ flies above the ship.","rope":"The _____ is long and strong.","sail":"The white _____ catches the wind.","deck":"The _____ is wet after the storm.","bridge":"We cross the _____ over the river.","cave":"The _____ is dark and cold.","key":"The _____ opens the treasure chest.","cannon":"The _____ is on the ship.","barrel":"The _____ is full of water.","volcano":"The _____ is very tall.","lava":"Hot _____ flows down the mountain.","smoke":"Grey _____ rises into the sky.","rock":"A large _____ blocks the path.","jungle":"The _____ is full of animals.","vine":"A long _____ hangs from a tree.","monkey":"The _____ jumps between the trees.","snake":"A _____ hides in the grass.","tiger":"The _____ moves quietly.","waterfall":"The _____ is very noisy.","path":"We follow the _____ through the forest.","crater":"The _____ is at the top of the volcano.","valley":"The _____ lies between two mountains.","branch":"The bird sits on a _____.","shelter":"We find a safe _____ before the storm.","leaf":"A green _____ falls from the tree.","hill":"We climb the _____ in the morning.","robot":"The _____ helps us at home.","computer":"I use a _____ to do my homework.","tablet":"She plays a game on her _____.","phone":"My _____ is on the table.","screen":"The _____ shows a picture.","button":"Press the green _____ to start.","keyboard":"The _____ has many letters.","camera":"My _____ takes good photos.","photo":"We take a _____ of our family.","video":"I watch a funny _____ today.","music":"The _____ is loud.","light":"Turn on the _____ in the room.","lamp":"The _____ is next to my bed.","battery":"The _____ is almost empty.","clock":"The _____ shows the time.","shop":"The _____ opens at nine.","street":"We cross the _____ carefully.","traffic":"The _____ is busy in the morning.","train":"The _____ arrives at the station.","machine":"The _____ makes toys.","electric":"This is an _____ car.","cable":"The _____ connects two devices.","charger":"I need a _____ for my tablet.","headphones":"My _____ are on the desk.","printer":"The _____ prints our homework.","message":"I send a _____ to my friend.","factory":"The _____ makes new machines.","invent":"People _____ useful things.","technology":"Modern _____ changes our lives.","sensor":"The _____ detects movement.","snow":"The _____ covers the ground.","ice":"The _____ is very slippery.","winter":"We wear warm clothes in _____.","frost":"White _____ covers the grass.","wind":"The _____ blows through the trees.","cloud":"A grey _____ covers the sun.","sky":"The _____ is blue today.","storm":"A big _____ is coming.","lake":"The _____ freezes in winter.","bear":"The _____ sleeps in its cave.","fox":"A red _____ runs through the forest.","coat":"My _____ is warm and thick.","jacket":"Put on your _____ before going out.","hat":"My _____ keeps my head warm.","scarf":"She wears a yellow _____.","gloves":"I wear _____ to keep my hands warm.","boots":"My _____ are covered in snow.","socks":"My _____ are warm and dry.","sledge":"We ride a _____ down the hill.","ski":"I want to _____ in the mountains.","skate":"We can _____ on the frozen lake.","snowman":"The _____ has a carrot nose.","snowflake":"A _____ falls on my glove.","icicle":"An _____ hangs from the roof.","mittens":"My _____ are red and soft.","footprint":"I see a _____ in the snow.","snowball":"He throws a _____ at his friend.","glacier":"A _____ is a very large mass of ice.","temperature":"The _____ is below zero.","forecast":"The weather _____ says it will snow.","temple":"The old _____ stands on the hill.","tower":"The _____ is tall and strong.","wall":"The _____ is made of stone.","stairs":"We climb the _____ to the tower.","room":"The _____ is dark and quiet.","lock":"The _____ is hard to open.","box":"The _____ contains a small clue.","letter":"She reads a mysterious _____.","picture":"The _____ hangs on the wall.","torch":"We use a _____ in the dark.","candle":"A _____ lights the room.","shadow":"A long _____ moves across the floor.","stone":"The _____ has a strange symbol.","secret":"The _____ is hidden in the book.","clue":"A small _____ helps us solve the puzzle.","puzzle":"The _____ is difficult to solve.","riddle":"The _____ has a clever answer.","answer":"The _____ is written on the wall.","question":"I know the _____ but not the answer.","entrance":"The _____ is behind the statue.","exit":"Find the _____ before it gets dark.","passage":"A narrow _____ leads to another room.","statue":"The _____ is made of stone.","ancient":"The _____ building is very old.","pattern":"The _____ has three colours.","symbol":"The _____ means danger.","mystery":"We want to solve the _____.","artifact":"The _____ is kept in a museum.","knowledge":"Reading gives us new _____.","wisdom":"The old owl shares its _____.","sequence":"Complete the number _____.","challenge":"This _____ is not easy.","achievement":"Finishing the mission is a great _____."};
const TASKS=['en-pl','pl-en','missing','order','image-en','en-image','listen','sentence'];

const ADVANCED_TYPES=['type-en','sentence-order','spot-typo'];
function normalizeEnglish(s){return String(s||'').normalize('NFKC').trim().toLocaleLowerCase('en').replace(/\s+/g,' ').replace(/\s+([.,!?])/g,'$1').replace(/[.!?]+$/,'')}
function sentenceFor(w){const s=SENTENCES[w.en];if(!s||!/_{3,}/.test(s))return null;return s.replace(/_{3,}/,w.en)}
function makeTypo(word){if(!/^[a-z]{4,}$/i.test(word))return null;const p=word.toLowerCase();for(let i=1;i<p.length-1;i++){if(p[i]!==p[i+1])return p.slice(0,i)+p[i+1]+p[i]+p.slice(i+2)}return null}

// Correct Polish meaning of each sentence-order example; teach meaning before word order.
const SENTENCE_PL=Object.fromEntries(`butterfly|Kolorowy motyl lata nad kwiatami.
squirrel|Wiewiórka wspina się na drzewo.
hedgehog|Mały jeż chowa się pod liśćmi.
rabbit|Królik ma dwoje długich uszu.
penguin|Pingwin nie potrafi latać, ale potrafi pływać.
breakfast|Jem śniadanie każdego ranka przed szkołą.
sandwich|Mam kanapkę z serem na lunch.
cucumber|Wkładamy ogórka do sałatki.
strawberry|Czerwona truskawka jest słodka.
classroom|W naszej klasie są ławki i tablica.
homework|Odrabiam lekcje po szkole.
backpack|Wkładam książki do plecaka.
kitchen|Gotujemy obiad w kuchni.
bedroom|Śpię w mojej sypialni.
mirror|Widzę swoją twarz w lustrze.
swimming|Chodzę pływać na basen.
basketball|Odbijamy piłkę, kiedy gramy w koszykówkę.
windy|Dzisiaj jest wietrznie, więc trzymaj kapelusz!
umbrella|Weź parasol, bo pada deszcz.
rainbow|Po deszczu zobaczyliśmy kolorową tęczę.
airport|Przyjeżdżamy na lotnisko przed lotem.
ticket|Potrzebujesz biletu, żeby wejść do kina.
astronaut|Astronauta podróżuje w kosmosie.
planet|Ziemia jest planetą w naszym Układzie Słonecznym.
telescope|Oglądamy gwiazdy przez teleskop.
treasure|Piraci szukają ukrytego skarbu.
castle|Król mieszka w wielkim zamku.
brave|Odważny strażak pomaga ludziom.
different|Te dwa obrazki są różne.
careful|Zachowaj ostrożność, kiedy przechodzisz przez ulicę.
sea|Morze wygląda dzisiaj na niebieskie.
ocean|Ocean jest bardzo duży.
shark|Rekin szybko pływa.
whale|Wieloryb jest bardzo dużym zwierzęciem.
dolphin|Delfin wyskakuje z wody.
octopus|Ośmiornica ma osiem ramion.
crab|Krab chodzi po piasku.
shell|Znalazłam ładną muszelkę na plaży.
coral|Kolorowy koral rośnie pod wodą.
wave|Duża fala uderza w skały.
boat|Podróżujemy małą łódką.
seal|Foka pływa w morzu.
submarine|Łódź podwodna porusza się pod wodą.
diver|Nurek odkrywa ocean.
reef|Ryby żyją niedaleko rafy.
pirate|Pirat szuka ukrytego skarbu.
captain|Kapitan dowodzi załogą.
sailor|Marynarz pracuje na statku.
parrot|Papuga siedzi na ramieniu kapitana.
map|Mapa pokazuje drogę na wyspę.
compass|Kompas pomaga nam znaleźć północ.
chest|Skrzynia jest pełna złotych monet.
flag|Flaga powiewa nad statkiem.
rope|Lina jest długa i mocna.
sail|Biały żagiel łapie wiatr.
deck|Pokład jest mokry po burzy.
bridge|Przechodzimy przez most nad rzeką.
cave|Jaskinia jest ciemna i zimna.
key|Klucz otwiera skrzynię ze skarbem.
cannon|Armata stoi na statku.
barrel|Beczka jest pełna wody.
volcano|Wulkan jest bardzo wysoki.
lava|Gorąca lawa spływa z góry.
smoke|Szary dym unosi się ku niebu.
rock|Duży głaz blokuje ścieżkę.
jungle|Dżungla jest pełna zwierząt.
vine|Długie pnącze zwisa z drzewa.
monkey|Małpa skacze między drzewami.
snake|Wąż chowa się w trawie.
tiger|Tygrys porusza się cicho.
waterfall|Wodospad jest bardzo głośny.
path|Idziemy ścieżką przez las.
crater|Krater znajduje się na szczycie wulkanu.
valley|Dolina leży między dwiema górami.
branch|Ptak siedzi na gałęzi.
shelter|Przed burzą znajdujemy bezpieczne schronienie.
leaf|Zielony liść spada z drzewa.
hill|Wspinamy się na wzgórze rano.
robot|Robot pomaga nam w domu.
computer|Używam komputera do odrabiania lekcji.
tablet|Ona gra na swoim tablecie.
phone|Mój telefon leży na stole.
screen|Ekran pokazuje obrazek.
button|Naciśnij zielony przycisk, aby zacząć.
keyboard|Klawiatura ma wiele liter.
camera|Mój aparat robi dobre zdjęcia.
photo|Robimy zdjęcie naszej rodziny.
video|Oglądam dziś zabawny film.
music|Muzyka jest głośna.
light|Włącz światło w pokoju.
lamp|Lampa stoi obok mojego łóżka.
battery|Bateria jest prawie pusta.
clock|Zegar pokazuje godzinę.
shop|Sklep otwiera się o dziewiątej.
street|Ostrożnie przechodzimy przez ulicę.
traffic|Ruch uliczny jest duży rano.
train|Pociąg przyjeżdża na stację.
machine|Maszyna robi zabawki.
electric|To jest samochód elektryczny.
cable|Kabel łączy dwa urządzenia.
charger|Potrzebuję ładowarki do tabletu.
headphones|Moje słuchawki leżą na biurku.
printer|Drukarka drukuje nasze zadanie domowe.
message|Wysyłam wiadomość do przyjaciela.
factory|Fabryka produkuje nowe maszyny.
invent|Ludzie wymyślają przydatne rzeczy.
technology|Nowoczesna technologia zmienia nasze życie.
sensor|Czujnik wykrywa ruch.
snow|Śnieg pokrywa ziemię.
ice|Lód jest bardzo śliski.
winter|Zimą nosimy ciepłe ubrania.
frost|Biały szron pokrywa trawę.
wind|Wiatr wieje między drzewami.
cloud|Szara chmura zasłania słońce.
sky|Niebo jest dziś niebieskie.
storm|Zbliża się wielka burza.
lake|Jezioro zamarza zimą.
bear|Niedźwiedź śpi w swojej jaskini.
fox|Rudy lis biegnie przez las.
coat|Mój płaszcz jest ciepły i gruby.
jacket|Załóż kurtkę przed wyjściem.
hat|Mój kapelusz ogrzewa mi głowę.
scarf|Ona nosi żółty szalik.
gloves|Noszę rękawiczki, żeby ogrzać dłonie.
boots|Moje buty są pokryte śniegiem.
socks|Moje skarpetki są ciepłe i suche.
sledge|Zjeżdżamy sankami ze wzgórza.
ski|Chcę jeździć na nartach w górach.
skate|Możemy jeździć na łyżwach po zamarzniętym jeziorze.
snowman|Bałwan ma nos z marchewki.
snowflake|Płatek śniegu spada na moją rękawiczkę.
icicle|Sopel zwisa z dachu.
mittens|Moje rękawiczki są czerwone i miękkie.
footprint|Widzę ślad stopy na śniegu.
snowball|On rzuca śnieżką w kolegę.
glacier|Lodowiec jest ogromną masą lodu.
temperature|Temperatura jest poniżej zera.
forecast|Prognoza pogody mówi, że będzie padał śnieg.
temple|Stara świątynia stoi na wzgórzu.
tower|Wieża jest wysoka i mocna.
wall|Ściana jest zrobiona z kamienia.
stairs|Wchodzimy po schodach na wieżę.
room|Pokój jest ciemny i cichy.
lock|Zamek trudno otworzyć.
box|Pudełko zawiera małą wskazówkę.
letter|Ona czyta tajemniczy list.
picture|Obraz wisi na ścianie.
torch|Używamy latarki w ciemności.
candle|Świeca oświetla pokój.
shadow|Długi cień przesuwa się po podłodze.
stone|Kamień ma dziwny symbol.
secret|Sekret jest ukryty w książce.
clue|Mała wskazówka pomaga nam rozwiązać zagadkę.
puzzle|Ta łamigłówka jest trudna.
riddle|Zagadka ma sprytną odpowiedź.
answer|Odpowiedź jest zapisana na ścianie.
question|Znam pytanie, ale nie znam odpowiedzi.
entrance|Wejście znajduje się za posągiem.
exit|Znajdź wyjście, zanim zrobi się ciemno.
passage|Wąskie przejście prowadzi do innego pokoju.
statue|Posąg jest zrobiony z kamienia.
ancient|Ten dawny budynek jest bardzo stary.
pattern|Wzór ma trzy kolory.
symbol|Ten symbol oznacza niebezpieczeństwo.
mystery|Chcemy rozwiązać tę tajemnicę.
artifact|Artefakt jest przechowywany w muzeum.
knowledge|Czytanie daje nam nową wiedzę.
wisdom|Stara sowa dzieli się swoją mądrością.
sequence|Uzupełnij ciąg liczb.
challenge|To wyzwanie nie jest łatwe.
achievement|Ukończenie misji to wielkie osiągnięcie.`.trim().split('\n').map(line=>{const i=line.indexOf('|');return [line.slice(0,i),line.slice(i+1)]}));
const SENTENCE_GLOSSARY={i:'ja',you:'ty/wy',we:'my',they:'oni/one',he:'on',she:'ona',it:'ono/to',a:'jakiś',an:'jakiś',the:'ten/ta/to',is:'jest',are:'są',am:'jestem',can:'potrafi/mogę',have:'mam/mamy',has:'ma',do:'robić',does:'robi',my:'mój',your:'twój',our:'nasz',in:'w',on:'na',under:'pod',to:'do',and:'i',with:'z'};
function makeAdvancedQuestion(w,type){
 if(type==='type-en')return {id:uuid(),wordId:w.id,type,options:[],correct:w.en,prompt:'Wpisz angielskie słowo samodzielnie',display:w.pl,hint:'Pierwsze dwie litery: '+w.en.slice(0,2).toUpperCase(),attempts:0,usedHint:false,finished:false};
 const sentence=sentenceFor(w);if(!sentence)return null;
 if(type==='sentence-order'){const tokens=sentence.match(/[\p{L}']+|[.,!?]/gu)||[];if(tokens.length<4||tokens.length>15)return null;return {id:uuid(),wordId:w.id,type,options:shuffle(tokens),correct:sentence,prompt:'Ułóż całe zdanie w poprawnej kolejności',display:SENTENCE_PL[w.en]||('Zdanie o: '+w.pl),hint:'Wstaw odpowiednie słowo.',attempts:0,usedHint:false,finished:false,sentenceSlots:Array(tokens.length).fill(null),sentenceFixed:[],sentenceHintCount:0};}
 if(type==='spot-typo'){const typo=makeTypo(w.en);if(!typo)return null;const wrongSentence=sentence.replace(new RegExp('\\b'+w.en+'\\b','i'),typo);const tokens=(wrongSentence.match(/[\p{L}']+/gu)||[]);if(tokens.length<4)return null;const options=[typo,...shuffle([...new Set(tokens.filter(t=>t.toLowerCase()!==typo.toLowerCase()&&t.length>2))]).slice(0,3)];if(options.length<3)return null;return {id:uuid(),wordId:w.id,type,options:shuffle(options),correct:typo,prompt:'Które słowo jest zapisane z błędem?',display:wrongSentence,hint:'Błędne słowo ma '+typo.length+' liter',attempts:0,usedHint:false,finished:false};}
 return null;
}
function assignAdvancedQuestions(words,grade,stage,difficulty,worldId){
 const isSecond=EXPEDITIONS.some(e=>e.id==='kingdom'&&e.worldIds.includes(worldId));const quota=isSecond?(stage===3?{typed:12,sentence:6,typo:4}:stage===2?{typed:10,sentence:5,typo:3}:stage===1?{typed:6,sentence:3,typo:2}:{typed:3,sentence:1,typo:0}):(stage===3?{typed:10,sentence:5,typo:3}:stage===2?{typed:7,sentence:4,typo:2}:stage===1?{typed:3,sentence:1,typo:0}:{typed:0,sentence:0,typo:0});
 const questions=words.map((w,i)=>createQuestion(w,grade,i,stage,difficulty));
 const eligible=shuffle(words.map((w,i)=>({w,i})));
 const picked=new Set();
 const choose=(type,count)=>{for(const {w,i} of eligible){if(count<=0)break;if(picked.has(i))continue;if(['type-en','spot-typo','sentence-order'].includes(type)&&(person()?.wordStats?.[w.id]?.seen||0)<2)continue;const q=makeAdvancedQuestion(w,type);if(q){questions[i]=q;picked.add(i);count--}}};
 choose('spot-typo',quota.typo);choose('sentence-order',quota.sentence);choose('type-en',quota.typed);
 return questions;
}
const STAGES=[{title:'Odkrywca',min:18,first:0,icon:'🌱'},{title:'Ekspert',min:21,first:0,icon:'🎯'},{title:'Mistrz Krainy',min:22,first:18,icon:'👑'},{title:'Wielki Sprawdzian',min:22,first:18,icon:'🏆'}];
const DEFAULT_SETTINGS={difficulty:'normal',largeText:false,reducedMotion:false,celebrations:true,threeChoices:false};
const AMBIGUOUS_PICTURES=new Set(['pillow','carpet','blanket','balcony','breakfast','pancake','yoghurt','cousin','gymnastics','jumping','library','bookshop','rubber']);
function migrateProfiles(){for(const p of db.profiles){if(p.progressionVersion!==2){p.previousMissions=p.missions?.length||0;p.worldProgress={};p.progressionVersion=2;p.currentMission=null;}p.worldProgress||={};p.settings={...DEFAULT_SETTINGS,...p.settings};p.missions||=[];p.stickers||=[];p.rewardDays||=[];p.wordStats||={};p.trainingCount||=0;p.selectedExpedition||='friends';p.grammarPlan||={};p.grammarStats||={};p.grammarExerciseStats||={};p.contextStats||={};p.inventory||={};p.lootDays||=[];p.taughtTopics||={};p.introducedWords||={};p.storyProgress||={};p.miniTopics||=[];p.learningJournal||=[];p.skillBadges||=[];p.rewardWorlds||=[];p.rescuedCharacters||=[];for(const w of WORLD)if(rescued(p,w.id)&&!p.rescuedCharacters.includes(w.id))p.rescuedCharacters.push(w.id)}}
function stageFor(p,id){return Math.max(0,Math.min(STAGES.length,p.worldProgress?.[p.grade+':'+id]||0))}
function effectiveDifficulty(p){const rec=p.missions.filter(m=>m.stage!==undefined&&!m.quick).slice(-3);return p.settings.difficulty==='normal'&&rec.length===3&&rec.every(m=>m.correct>=23&&m.first>=20)?'challenge':p.settings.difficulty}
function applySettings(){const p=person();if(!p)return;document.body.classList.toggle('large-text',!!p.settings.largeText);document.body.classList.toggle('reduced-motion',!!p.settings.reducedMotion)}

const app=document.querySelector('#app');
let vocab=[], db={version:1,profiles:[],activeId:null}, screen='start', game=null, selectedAvatar=AVATARS[0], selectedGrade=2, feedback=null, sequence=[], composing='', wrongChoice='', banner='';
const storeKey='english-adventure-state-v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rand=(a)=>a[Math.floor(Math.random()*a.length)];
const shuffle=(a)=>[...a].sort(()=>Math.random()-.5);
const uuid=()=>globalThis.crypto?.randomUUID?.()||`id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const localDate=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const date=()=>localDate(new Date());

let storageRecovery=null;
const emptyDatabase=()=>({version:1,profiles:[],activeId:null});
const plainObject=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)===Object.prototype;
const safeInt=(n,max=1000000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
function validateStoredState(data){
 if(!plainObject(data)||!Array.isArray(data.profiles)||data.profiles.length>100)throw Error('Nieprawidłowy format profili');
 if(data.activeId!=null&&typeof data.activeId!=='string')throw Error('Błędny aktywny profil');
 const profileIds=new Set();
 const arrays=['missions','stickers','rewardDays','lootDays','rewardWorlds','rescuedCharacters','miniTopics','learningJournal','skillBadges'];
 const objects=['wordStats','worldProgress','storyProgress','introducedWords','settings','grammarPlan','grammarStats','grammarExerciseStats','contextStats','inventory','taughtTopics'];
 const numberFields=['points','correct','first','second','withHint','seen','attempts','hints','hintsUsed','stage','index','trainingCount','grade','interval','streak','correctCount','independent','questions','helpUsed','vocabTotal','grammarTotal','grammarIndependent','vocabIndependent','vocabCorrect','recapCount','total'];
 const validateCounts=(obj,fields=numberFields)=>{for(const k of fields){if(Object.hasOwn(obj,k)&&!safeInt(obj[k]))throw Error('Nieprawidłowa liczba w danych: '+k)}};
 const validateStats=map=>{for(const st of Object.values(map)){if(!plainObject(st))throw Error('Uszkodzone statystyki');validateCounts(st,['seen','correct','first','streak','interval','wrong','hints','explanations']);if(st.types!==undefined){if(!plainObject(st.types))throw Error('Uszkodzone statystyki słówek');for(const sub of Object.values(st.types)){if(!plainObject(sub))throw Error('Uszkodzony typ ćwiczenia');validateCounts(sub,['correct','wrong'])}}}};
 for(const p of data.profiles){
  if(!plainObject(p)||typeof p.id!=='string'||!p.id||p.id.length>120||typeof p.name!=='string'||p.name.length>60||typeof p.avatar!=='string'||p.avatar.length>60||![1,2,3].includes(p.grade)||!safeInt(p.points))throw Error('Nieprawidłowy profil dziecka');
  if(profileIds.has(p.id))throw Error('Powtórzony identyfikator profilu');profileIds.add(p.id);
  for(const field of arrays)if(p[field]!==undefined&&(!Array.isArray(p[field])||p[field].length>10000))throw Error('Nieprawidłowa lista: '+field);
  for(const field of objects)if(p[field]!==undefined&&!plainObject(p[field]))throw Error('Nieprawidłowe dane: '+field);
  for(const field of ['grammarStats','grammarExerciseStats','wordStats','contextStats'])if(p[field])validateStats(p[field]);
  if(p.settings){if(p.settings.difficulty!==undefined&&!['easy','normal','challenge'].includes(p.settings.difficulty))throw Error('Nieprawidłowa trudność');for(const k of ['largeText','reducedMotion','celebrations','threeChoices'])if(p.settings[k]!==undefined&&typeof p.settings[k]!=='boolean')throw Error('Nieprawidłowe ustawienia')}
  if(p.storyProgress)for(const state of Object.values(p.storyProgress)){if(!plainObject(state)||!Array.isArray(state.seen)||state.seen.some(id=>typeof id!=='string')||!safeInt(state.step,3)||typeof state.introDone!=='boolean'||!plainObject(state.puzzles)||state.page!==undefined&&!safeInt(state.page,20)||state.activeStage!==undefined&&!safeInt(state.activeStage,3)||state.completedChapters!==undefined&&(!Array.isArray(state.completedChapters)||state.completedChapters.some(n=>!safeInt(n,3))))throw Error('Uszkodzona historia krainy')}
  if(p.introducedWords)for(const [id,day] of Object.entries(p.introducedWords))if(typeof id!=='string'||typeof day!=='string')throw Error('Uszkodzone słówka w opowieści');
  if(p.inventory)for(const v of Object.values(p.inventory))if(!safeInt(v,9))throw Error('Nieprawidłowy ekwipunek');
  if(p.missions)for(const mission of p.missions){if(!plainObject(mission))throw Error('Uszkodzona misja');validateCounts(mission)}
  if(p.stickers)for(const sticker of p.stickers)if(!plainObject(sticker)||typeof sticker.sticker!=='string'||sticker.sticker.length>100)throw Error('Uszkodzona naklejka');
  if(p.skillBadges)for(const badge of p.skillBadges){if(!plainObject(badge)||typeof badge.title!=='string'||typeof badge.id!=='string')throw Error('Uszkodzona odznaka')}
  if(p.learningJournal)for(const entry of p.learningJournal){
   if(!plainObject(entry)||typeof entry.id!=='string'||typeof entry.date!=='string')throw Error('Uszkodzony dziennik');
   validateCounts(entry);if(entry.topics!==undefined){if(!plainObject(entry.topics))throw Error('Uszkodzony dziennik gramatyki');for(const val of Object.values(entry.topics)){if(!plainObject(val))throw Error('Uszkodzony temat w dzienniku');validateCounts(val)}}if(entry.exerciseIds!==undefined&&(!Array.isArray(entry.exerciseIds)||entry.exerciseIds.some(id=>typeof id!=='string')))throw Error('Uszkodzony dziennik ćwiczeń');
  }
  if(p.lastReward!=null){if(!plainObject(p.lastReward))throw Error('Uszkodzona nagroda');if(p.lastReward.record!=null){if(!plainObject(p.lastReward.record))throw Error('Uszkodzony wynik');validateCounts(p.lastReward.record)}}
  if(p.currentMission!=null){const m=p.currentMission;if(!plainObject(m)||!Array.isArray(m.questions)||m.questions.length>100||!safeInt(m.index,100))throw Error('Uszkodzona rozpoczęta misja');validateCounts(m);for(const q of m.questions){if(!plainObject(q)||typeof q.wordId!=='string'||typeof q.type!=='string'||typeof q.correct!=='string'||!Array.isArray(q.options))throw Error('Uszkodzone pytanie w zapisanej misji');validateCounts(q,['attempts','sentenceHintCount']);}}
 }
 return data;
}
function renderRecovery(){
 const reason=storageRecovery?.message||'Nie można odczytać danych.';
 app.innerHTML=headerSafeRecovery()+`<section class="panel recovery-screen"><h1>🛟 Odzyskiwanie postępów</h1><p>Nie udało się bezpiecznie odczytać zapisanych danych. Nie zostały usunięte ani nadpisane.</p><p class="muted small">${esc(reason)}</p><div class="actions"><button class="button" data-action="recovery-export">⬇️ Pobierz uszkodzony zapis</button><button class="button secondary" data-action="recovery-import">⬆️ Wczytaj kopię zapasową</button><input id="recovery-file" class="hidden" type="file" accept=".json,application/json"><button class="button danger" data-action="recovery-reset">🗑️ Rozpocznij od nowa</button></div><p class="muted small">Reset usuwa dotychczasowe dane dopiero po Twoim potwierdzeniu. Zalecamy najpierw pobrać kopię.</p></section>`;
}
function headerSafeRecovery(){return '<header class="topbar"><strong>🦄 English Adventure · odzyskiwanie danych</strong></header>'}
function exportRecovery(){
 if(!storageRecovery)return;
 const b=new Blob([storageRecovery.raw],{type:'text/plain;charset=utf-8'}),a=document.createElement('a');
 a.href=URL.createObjectURL(b);a.download='english-adventure-recovery-'+date()+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200);
}
function resetRecovery(){
 if(!storageRecovery||!confirm('To nieodwracalnie zastąpi obecny zapis pustymi profilami. Czy wcześniej pobrano jego kopię?'))return;
 const fresh=emptyDatabase();try{localStorage.setItem(storeKey,JSON.stringify(fresh))}catch(e){return notify('Nie udało się zapisać nowych danych: '+e.message)}
 storageRecovery=null;db=fresh;screen='profiles';render();
}

function load(){
 const raw=localStorage.getItem(storeKey);storageRecovery=null;db=emptyDatabase();
 if(raw===null)return;
 try{const candidate=validateStoredState(JSON.parse(raw));db=candidate;migrateProfiles()}
 catch(e){storageRecovery={raw,message:e.message};db=emptyDatabase()}
}
function save(){if(storageRecovery)throw Error('Najpierw odzyskaj dane dziecka');localStorage.setItem(storeKey,JSON.stringify(db))}
function person(){return db.profiles.find(p=>p.id===db.activeId)}
function persist(){if(game&&person())person().currentMission=game;save()}
function notify(t){const prior=document.querySelector('#toast');prior?.remove();const el=document.createElement('div');el.id='toast';el.textContent=t;document.body.append(el);setTimeout(()=>el.remove(),2500)}
function header(){const p=person();return `<header class="topbar"><div class="logo" data-action="home"><div class="logo-icon">🦄</div><div><strong>English Adventure</strong><small>✨ MISJA 25 · NAUKA PRZEZ ZABAWĘ · v${APP_VERSION}</small></div></div><nav class="nav"><button data-action="home">🗺️ Wyprawy</button><button data-action="rank">🏆 Ranking</button><button data-action="album">🎁 Album</button><button data-action="parent">⚙️ Rodzic</button>${p?`<button data-action="profiles">${esc(p.avatar)} ${esc(p.name)} ▾</button>`:''}</nav></header>`}
function layout(content){app.innerHTML=header()+content+`<div class="footer">💜 English Adventure – Misja 25 · v${APP_VERSION} · Wyniki zapisane na tym urządzeniu · Bez reklam i kont</div>`}

/* v2.7 — world stories and optional known-word rescue puzzles */
let storyWorld=null,puzzleState=null;
const STORY_CLUES=['Pierwszy ślad na magicznej ścieżce!','Mapa prowadzi do zaczarowanej bramy.','W oddali słychać głos bohatera.','Wszystkie klucze zebrane! Przyjaciel jest bezpieczny!'];
const STORY_PAGE_SIZE=5;
function worldVocabulary(p,id){
 const words=vocab.filter(w=>w.world===id&&w.grade<=p.grade);
 // Keep the six v2.7.0 prologue words first for compatibility.
 return [...words.filter(w=>/^[a-z]{3,8}$/i.test(w.en)),...words.filter(w=>!/^[a-z]{3,8}$/i.test(w.en))];
}
function chapterSizes(total){
 // Ten words in the prologue, then three proportional chapters.
 // Longer realms get more 5-word screens instead of a huge final lesson.
 const first=Math.min(10,total),remaining=Math.max(0,total-first);
 return [first,...Array.from({length:3},(_,i)=>Math.floor(remaining/3)+(i<remaining%3?1:0))];
}
function storyWords(p,id,stage=stageFor(p,id)){
 const all=worldVocabulary(p,id),sizes=chapterSizes(all.length),chapter=Math.max(0,Math.min(3,stage));
 const offset=sizes.slice(0,chapter).reduce((a,b)=>a+b,0);
 return all.slice(offset,offset+sizes[chapter]);
}
function storyFor(p,id){
 p.storyProgress||={};
 const st=p.storyProgress[id]||=( {step:0,seen:[],introDone:false,puzzles:{}} );
 st.completedChapters||=[];st.page??=0;st.activeStage??=0;
 if(st.introDone&&!st.completedChapters.includes(0)&&(st.seen.length>=chapterSizes(worldVocabulary(p,id).length)[0]||stageFor(p,id)>0))st.completedChapters.push(0);
 return st;
}
function chapterReady(p,id,stage=stageFor(p,id)){
 const st=storyFor(p,id),chapter=Math.min(3,stage);
 return st.completedChapters.includes(chapter)&&storyWords(p,id,chapter).every(v=>st.seen.includes(v.id));
}
function firstUnlearnedChapter(p,id,stage=stageFor(p,id)){
 for(let i=0;i<=Math.min(3,stage);i++)if(!chapterReady(p,id,i))return i;
 return null;
}
function learningReady(p,id,stage=stageFor(p,id)){return firstUnlearnedChapter(p,id,stage)===null}
function chapterKnown(p,id,stage=stageFor(p,id)){
 const st=storyFor(p,id);return storyWords(p,id,stage).filter(w=>st.seen.includes(w.id));
}
function openStory(id,replay=false){
 const p=person(),wi=WORLD.findIndex(w=>w.id===id);
 if(wi<0||wi>unlocked(p)||!EXPEDITIONS.some(e=>e.worldIds.includes(id)&&expeditionReady(p,e)))return;
 storyWorld=id;puzzleState=null;
 const st=storyFor(p,id),stage=firstUnlearnedChapter(p,id)??Math.min(3,stageFor(p,id));
 if(st.activeStage!==stage){st.activeStage=stage;st.step=0;st.page=0}
 else if(replay){st.step=0;st.page=0}
 else if(chapterReady(p,id,stage))st.step=3;
 else if(st.step===3){st.step=1;st.page=0}
 screen='story';save();render();
}
function renderStory(){
 const p=person(),id=storyWorld,w=WORLD.find(x=>x.id===id);
 if(!p||!w){screen='expeditions';return render()}
 const hero=HEROES[WORLD.findIndex(x=>x.id===id)],st=storyFor(p,id),words=storyWords(p,id,st.activeStage);
 const pageCount=Math.max(1,Math.ceil(words.length/STORY_PAGE_SIZE)),page=Math.min(st.page,pageCount-1);
 const batch=words.slice(page*STORY_PAGE_SIZE,(page+1)*STORY_PAGE_SIZE);
 const stage=st.activeStage,doneWords=words.filter(v=>st.seen.includes(v.id)).length;
 const total=worldVocabulary(p,id).length,known=worldVocabulary(p,id).filter(v=>st.seen.includes(v.id)).length;
 let body='';
 if(st.step===0)body=stage===0?`<div class="quest-character">${esc(hero[0])}</div><h2>Cześć! Jestem ${esc(hero[1])}!</h2><p>Witaj w mojej krainie! Nauczymy się dziś nowych angielskich słówek w krótkich porcjach. Potem pokażę Ci tajną mapę.</p><p>🦉 Sówka: „Nie trzeba znać wszystkiego od razu. Odkrywamy słowa krok po kroku!”</p><button class="button gold" data-action="story-next">📖 Poznaj słówka</button>`:`<div class="quest-character">🦉🗝️</div><h2>Nowy trop w sprawie ${esc(hero[1])}!</h2><p>Zebraliśmy kolejny klucz, ale przed nami nowa część ${esc(w.name)}. Poznajmy nowe słówka, dzięki którym łatwiej rozwiążesz kolejną misję.</p><p>📚 Poznamy ${words.length} słówek, po ${STORY_PAGE_SIZE} na jedną krótką lekcję.</p><button class="button gold" data-action="story-next">📖 Odkryj następne słówka</button>`;
 else if(st.step===1)body=`<h2>📖 Odkrywamy słówka (${doneWords}/${words.length})</h2><p>Część ${page+1}/${pageCount}. Dotknij karty, poznaj znaczenie i posłuchaj wymowy. Każda porcja ma najwyżej sześć słówek.</p><div class="quest-word-grid">${batch.map(v=>`<button class="quest-word ${st.seen.includes(v.id)?'seen':''}" data-action="story-word" data-word="${esc(v.id)}"><span>${esc(PIC[v.en]||w.emoji)}</span><b>${esc(v.en)}</b><small>${esc(v.pl)}</small><em>${st.seen.includes(v.id)?'✓ Poznane':typeof SpeechSynthesisUtterance!=='undefined'?'🔊 Posłuchaj':'Poznaj'}</em></button>`).join('')}</div><button class="button gold" data-action="story-next" ${batch.every(v=>st.seen.includes(v.id))?'':'disabled'}>${page+1<pageCount?'📖 Kolejna porcja słówek':'✨ Odkryj nowy trop'}</button>`;
 else if(st.step===2)body=stage===0?`<div class="quest-character">✨🗺️</div><h2>Ojej! ${esc(hero[1])} zaginął!</h2><p>Gdy odkryliśmy ostatnie słowo, otworzyła się tajemnicza brama. Przewodnik zniknął i zostawił nam mapę!</p><p>🦉 Sówka: „Znajdziemy cztery magiczne klucze i uratujemy przyjaciela. Zagadki też mogą podpowiedzieć, gdzie szukać.”</p><button class="button gold" data-action="story-next">🗝️ Ruszamy na ratunek!</button>`:`<div class="quest-character">🔍🗺️</div><h2>Nowa wskazówka!</h2><p>🦉 Sówka: „${esc(STORY_CLUES[stage-1])} Dzięki nowym słówkom możemy wyruszyć na dalsze poszukiwania!”</p><button class="button gold" data-action="story-next">🗝️ Rozpocznij kolejny etap</button>`;
 else body=`<div class="quest-character">${rescued(p,id)?esc(hero[0])+'💜':'🦉🗝️'}</div><h2>${rescued(p,id)?'Bohater uratowany!':'Uratuj: '+esc(hero[1])}</h2><p>Każdy etap krainy odkrywa nową część słownictwa. Łącznie na tym poziomie dostępnych jest ${total} słówek. Poznaliśmy już ${known}. Zagadki są dobrowolne i bez limitu czasu.</p><div class="quest-key-row">${STAGES.map((x,i)=>`<span>${stageFor(p,id)>i?'🗝️':'🔒'}<small>${esc(x.title)}</small></span>`).join('')}</div><h3>🧩 Tajemnicze zagadki</h3><div class="actions"><button class="button secondary" data-action="puzzle-open" data-kind="search">🔎 Wykreślanka ${st.puzzles?.['search:'+st.activeStage]||st.activeStage===0&&st.puzzles?.search?'✓':''}</button><button class="button secondary" data-action="puzzle-open" data-kind="cross">✏️ Krzyżówka ${st.puzzles?.['cross:'+st.activeStage]||st.activeStage===0&&st.puzzles?.cross?'✓':''}</button></div><p class="muted small">🔍 Kryształ może wskazać ukryte słowo, a 🪶 Pióro odsłonić literę. Darmowa pomoc Sówki jest zawsze dostępna.</p><div class="actions"><button class="button gold" data-action="story-start-mission">🗝️ ${learningReady(p,id)?'Rozpocznij etap ratunkowy':'Poznaj następną porcję słówek'}</button><button class="button secondary" data-action="story-repeat-words">📖 Przypomnij słówka</button></div>`;
 layout(`<section class="quest-hero"><div class="kicker">📜 Opowieści Zaginionych Bohaterów</div><h1>${esc(w.emoji)} ${esc(w.name)}</h1></section><section class="panel quest-story">${body}<div class="actions"><button class="button secondary sm" data-action="home">⬅️ Mapa przygód</button></div></section>`);
}
function nextStory(){
 const p=person(),st=storyFor(p,storyWorld);
 if(st.step===1){
  const words=storyWords(p,storyWorld,st.activeStage),batch=words.slice(st.page*STORY_PAGE_SIZE,(st.page+1)*STORY_PAGE_SIZE);
  if(!batch.every(v=>st.seen.includes(v.id)))return;
  if((st.page+1)*STORY_PAGE_SIZE<words.length){st.page++;save();renderStory();return}
 }
 if(st.step<3){
  st.step++;
  if(st.step===3){st.completedChapters||=[];if(!st.completedChapters.includes(st.activeStage))st.completedChapters.push(st.activeStage);if(st.activeStage===0)st.introDone=true}
  save();renderStory();
 }
}
function discoverStoryWord(id){
 const p=person(),st=storyFor(p,storyWorld);
 const v=storyWords(p,storyWorld,st.activeStage).slice(st.page*STORY_PAGE_SIZE,(st.page+1)*STORY_PAGE_SIZE).find(w=>w.id===id);
 if(st.step!==1||!v)return;
 if(!st.seen.includes(id))st.seen.push(id);
 p.introducedWords||={};p.introducedWords[id]=date();save();
 try{if('speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined')speak(v)}catch{}
 renderStory();
}
function makeSearch(words){
 const size=9,grid=Array(size*size).fill(''),placed=[];
 for(const w of words.slice(0,4)){
  for(let tries=0;tries<400;tries++){
   const [dr,dc]=[[0,1],[1,0],[1,1]][Math.floor(Math.random()*3)];
   const r=Math.floor(Math.random()*(size-(w.en.length-1)*dr)),c=Math.floor(Math.random()*(size-(w.en.length-1)*dc));
   const cells=Array.from({length:w.en.length},(_,i)=>(r+dr*i)*size+c+dc*i);
   if(cells.every((cell,i)=>!grid[cell]||grid[cell]===w.en[i].toUpperCase())){
    cells.forEach((cell,i)=>grid[cell]=w.en[i].toUpperCase());
    placed.push({id:w.id,word:w.en.toUpperCase(),pl:w.pl,cells});break;
   }
  }
 }
 const abc='ABCDEFGHIKLMNOPRSTUWY';
 for(let i=0;i<grid.length;i++)if(!grid[i])grid[i]=abc[Math.floor(Math.random()*abc.length)];
 return {kind:'search',size,grid,placed,found:[],first:null,clue:null,message:'',usedItem:null};
}
function makeCross(words){
 const size=12,grid=Array(size*size).fill(''),first=words.find(w=>w.en.length<=9),placed=[];
 if(!first)return null;
 const anchor=Array.from({length:first.en.length},(_,i)=>6*size+1+i);
 anchor.forEach((c,i)=>grid[c]=first.en[i].toUpperCase());
 placed.push({id:first.id,word:first.en.toUpperCase(),pl:first.pl,cells:anchor});
 for(const w of words){if(w.id===first.id||placed.length>=4||w.en.length>9)continue;
  let cells=null;
  for(let j=0;j<first.en.length&&!cells;j++)for(let k=0;k<w.en.length&&!cells;k++){
   if(first.en[j].toUpperCase()!==w.en[k].toUpperCase()||6-k<0||6-k+w.en.length>size)continue;
   const candidate=Array.from({length:w.en.length},(_,i)=>(6-k+i)*size+1+j);
   if(candidate.every((cell,i)=>!grid[cell]||grid[cell]===w.en[i].toUpperCase())&&!placed.some(v=>v.cells[0]===candidate[0]))cells=candidate;
  }
  if(cells){cells.forEach((cell,i)=>grid[cell]=w.en[i].toUpperCase());placed.push({id:w.id,word:w.en.toUpperCase(),pl:w.pl,cells})}
 }
 return {kind:'cross',size,grid,placed,found:[],active:placed[1]?.id||first.id,revealed:0,message:'',usedItem:null};
}
function openPuzzle(kind){
 const p=person(),st=storyFor(p,storyWorld);if(!st.introDone||!['search','cross'].includes(kind))return;
 const current=storyWords(p,storyWorld,st.activeStage).filter(w=>st.seen.includes(w.id)&&/^[a-z]{3,8}$/i.test(w.en));
 const prior=worldVocabulary(p,storyWorld).filter(w=>st.seen.includes(w.id)&&/^[a-z]{3,8}$/i.test(w.en)&&!current.some(c=>c.id===w.id));
 const words=[...current,...prior];
 puzzleState=kind==='search'?makeSearch(words):makeCross(words);
 if(!puzzleState?.placed.length)return notify('Najpierw poznaj słówka');
 screen='puzzle';renderPuzzle();
}
function finishPuzzle(){
 const p=person(),z=puzzleState;if(!z||z.found.length!==z.placed.length)return;
 const st=storyFor(p,storyWorld);st.puzzles||={};st.puzzles[z.kind+':'+st.activeStage]=true;if(st.activeStage===0)st.puzzles[z.kind]=true;save();
}
function renderPuzzle(){
 const p=person(),z=puzzleState;if(!z){screen='story';return renderStory()}
 const done=z.found.length===z.placed.length,known=new Set(z.placed.filter(w=>z.found.includes(w.id)).flatMap(w=>w.cells));
 const cells=z.grid.map((c,i)=>{
  if(z.kind==='cross'&&!z.placed.some(w=>w.cells.includes(i)))return '<span class="puzzle-void"></span>';
  const classes='puzzle-cell '+(known.has(i)?'solved ':'')+(z.clue===i?'clue ':'')+(z.first===i?'selected':'');
  return z.kind==='search'?`<button class="${classes}" data-action="puzzle-cell" data-i="${i}">${esc(c)}</button>`:`<span class="${classes}">${known.has(i)?esc(c):'·'}</span>`;
 }).join('');
 const w=z.placed.find(v=>v.id===z.active)||z.placed[0];
 const content=z.kind==='search'?`<p>Dotknij pierwszej i ostatniej litery słowa — poziomo, pionowo lub ukośnie.</p><div class="puzzle-grid" style="--cells:${z.size}">${cells}</div><div class="puzzle-targets">${z.placed.map(v=>`<span class="${z.found.includes(v.id)?'done':''}">${z.found.includes(v.id)?'✓ ':''}${esc(v.word)} · ${esc(v.pl)}</span>`).join('')}</div><div class="actions"><button class="button secondary sm" data-action="puzzle-hint">🦉 Wskazówka</button><button class="button secondary sm" data-action="puzzle-item" data-item="crystal" ${z.usedItem||!itemCount(p,'crystal')||done?'disabled':''}>🔍 Kryształ ×${itemCount(p,'crystal')}</button></div>`:
 `<p>Uzupełnij angielskie wyrazy. Litery skrzyżowanych słów pojawią się w krzyżówce.</p><div class="puzzle-grid cross-grid" style="--cells:${z.size}">${cells}</div><div class="puzzle-targets">${z.placed.map((v,i)=>`<button class="button secondary sm" data-action="cross-select" data-word="${esc(v.id)}" ${z.found.includes(v.id)?'disabled':''}>${z.found.includes(v.id)?'✓ ':'✏️ '}${i+1}. ${esc(v.pl)} (${v.word.length})</button>`).join('')}</div>${done?'':`<div class="typed-answer"><label for="cross-answer">${esc(w.pl)} po angielsku:</label><input id="cross-answer" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="24" placeholder="${z.revealed?esc(w.word.slice(0,z.revealed))+'…':'Wpisz słowo'}"><button class="button" data-action="cross-check">Sprawdź</button></div><div class="actions"><button class="button secondary sm" data-action="puzzle-hint">🦉 Wskazówka</button><button class="button secondary sm" data-action="puzzle-item" data-item="feather" ${z.usedItem||!itemCount(p,'feather')?'disabled':''}>🪶 Pióro ×${itemCount(p,'feather')}</button></div>`}`;
 layout(`<section class="panel puzzle-story"><div class="kicker">🗝️ Ratowanie bohatera</div><h1>${z.kind==='search'?'🔎 Magiczna wykreślanka':'✏️ Krzyżówka'}</h1><p class="muted">Tylko poznane słówka · Bez kar i limitu czasu · ${z.found.length}/${z.placed.length}</p>${content}${z.message?`<p class="owl-comment" role="status">${esc(z.message)}</p>`:''}${done?'<div class="message good">✨ Brawo! Odkryto dodatkową wskazówkę do mapy!</div>':''}<div class="actions"><button class="button secondary" data-action="puzzle-back">⬅️ Wróć do historii</button></div></section>`);
}
function puzzleCell(i){
 const z=puzzleState;if(!z||z.kind!=='search'||!Number.isInteger(i)||i<0||i>=z.grid.length)return;
 if(z.first===null){z.first=i;z.message='Dotknij ostatniej litery wyrazu';return renderPuzzle()}
 const first=z.first;z.first=null;
 const r1=Math.floor(first/z.size),c1=first%z.size,r2=Math.floor(i/z.size),c2=i%z.size;
 if(!(r1===r2||c1===c2||Math.abs(r2-r1)===Math.abs(c2-c1))){z.message='Wybierz litery w jednej linii';return renderPuzzle()}
 const dr=Math.sign(r2-r1),dc=Math.sign(c2-c1),len=Math.max(Math.abs(r2-r1),Math.abs(c2-c1))+1;
 const cells=Array.from({length:len},(_,j)=>(r1+dr*j)*z.size+c1+dc*j);
 const match=z.placed.find(w=>!z.found.includes(w.id)&&(w.cells.join(',')===cells.join(',')||[...w.cells].reverse().join(',')===cells.join(',')));
 if(match){z.found.push(match.id);z.message='🦉 Brawo! '+match.word+' = '+match.pl;finishPuzzle()}
 else z.message='Jeszcze nie to słowo. Spróbuj spokojnie ponownie.';
 renderPuzzle();
}
function crossCheck(answer){
 const z=puzzleState;if(!z||z.kind!=='cross')return;
 const w=z.placed.find(v=>v.id===z.active);if(!w||z.found.includes(w.id))return;
 if(normalizeEnglish(answer)===normalizeEnglish(w.word)){z.found.push(w.id);z.active=z.placed.find(v=>!z.found.includes(v.id))?.id||null;z.revealed=0;z.message='🦉 Świetnie! '+w.word+' = '+w.pl;finishPuzzle()}
 else z.message='Spróbuj ponownie. Sówka jest obok.';
 renderPuzzle();
}
function puzzleHint(){
 const z=puzzleState;if(!z)return;
 const w=z.kind==='search'?z.placed.find(x=>!z.found.includes(x.id)):z.placed.find(x=>x.id===z.active);
 if(!w)return;
 z.message=z.kind==='search'?'🦉 Szukaj słowa '+w.word+'. Zaczyna się na '+w.word[0]+'.':'🦉 '+w.pl+' zaczyna się na '+w.word.slice(0,2)+'…';renderPuzzle();
}
function puzzleItem(id){
 const p=person(),z=puzzleState;if(!z||z.usedItem||itemCount(p,id)<1)return;
 if(z.kind==='search'&&id==='crystal'){
  const w=z.placed.find(x=>!z.found.includes(x.id));if(!w)return;z.clue=w.cells[0];z.message='🔍 Kryształ wskazał początek słowa '+w.word+'.';
 }else if(z.kind==='cross'&&id==='feather'){
  const w=z.placed.find(x=>x.id===z.active);if(!w)return;z.revealed++;z.message='🪶 Pióro odsłania: '+w.word.slice(0,z.revealed)+'…';
 }else return;
 p.inventory[id]--;z.usedItem=id;save();renderPuzzle();
}
function render(){if(storageRecovery){renderRecovery();return}const p=person();if(screen==='expeditions'){renderExpeditions();return}if(screen==='profiles'||!p){renderProfiles();return}if(screen==='new'){renderNew();return}if(screen==='game'&&game){renderGame();return}if(screen==='result'){renderResult();return}if(screen==='rank'){renderRank();return}if(screen==='album'){renderAlbum();return}if(screen==='parent'){renderParent();return}if(screen==='training'){renderTraining();return}if(screen==='bag'){renderBag();return}if(screen==='journal'){renderJournal();return}if(screen==='plan'){renderLearningPlan();return}if(screen==='story'){renderStory();return}if(screen==='puzzle'){renderPuzzle();return}renderHome()}
function renderProfiles(){screen='profiles';const entries=db.profiles.map(p=>`<button class="profilecard" data-action="choose-profile" data-id="${esc(p.id)}"><div class="face">${esc(p.avatar)}</div><strong>${esc(p.name)}</strong><div class="muted">Klasa ${esc(p.grade)} · ${esc(p.points)} pkt</div></button>`).join('');layout(`<section class="hero"><div><div class="kicker">Witaj w przygodzie!</div><h1>Kto dzisiaj odkrywa świat angielskiego?</h1><p>Wybierz swojego bohatera lub stwórz nowego odkrywcę.</p></div><div class="hero-art">🌈🦄</div></section><h2>Wybierz gracza</h2><div class="grid">${entries}<button class="profilecard" data-action="new"><div class="face">➕</div><strong>Nowy gracz</strong><div class="muted">Wybierz imię i bohatera</div></button></div>`)}
function renderNew(){screen='new';layout(`<section class="panel" style="max-width:700px;margin:auto"><div class="kicker">Twój bohater</div><h1>Stwórz odkrywcę ✨</h1><div class="formrow"><label for="player-name">Jak masz na imię?</label><input id="player-name" maxlength="24" placeholder="Wpisz imię lub pseudonim" autocomplete="off"></div><div class="formrow"><label for="player-grade">Którą klasę wybierasz?</label><select id="player-grade"><option value="1" ${selectedGrade===1?'selected':''}>Klasa 1 – Odkrywca</option><option value="2" ${selectedGrade===2?'selected':''}>Klasa 2 – Podróżnik</option><option value="3" ${selectedGrade===3?'selected':''}>Klasa 3 – Mistrz</option></select><div class="muted small">Dla dzieci uczących się już drugi rok polecamy rozpoczęcie od klasy 2. Poziom można później zmienić.</div></div><h3>Wybierz swojego bohatera</h3><div class="avatarrow">${AVATARS.map(a=>`<button class="avatar ${a===selectedAvatar?'selected':''}" data-action="avatar" data-avatar="${esc(a)}" aria-label="Bohater ${esc(a)}">${esc(a)}</button>`).join('')}</div><div class="actions"><button class="button" data-action="create">🚀 Ruszamy!</button><button class="button secondary" data-action="profiles">Wróć</button></div></section>`)}
function unlocked(p){let n=0;for(let i=0;i<WORLD.length-1;i++){if(stageFor(p,WORLD[i].id)<STAGES.length)break;n=i+1}return n}
function expeditionReady(p,e){if(e.status!=='available'||!e.worldIds.length)return false;const i=EXPEDITIONS.findIndex(x=>x.id===e.id);if(i<=0)return true;return EXPEDITIONS.slice(0,i).every(x=>x.worldIds.every(id=>rescued(p,id)))}
function renderExpeditions(){screen='expeditions';const p=person();applySettings();const entries=EXPEDITIONS.map(e=>{const assigned=e.worldIds.map(id=>WORLD.find(w=>w.id===id)).filter(Boolean);const done=assigned.filter(w=>rescued(p,w.id)).length;const disabled=!expeditionReady(p,e);return `<button class="expedition-card ${disabled?'coming':''}" data-action="expedition" data-expedition="${esc(e.id)}" ${disabled?'disabled':''}><span class="expedition-emoji">${esc(e.emoji)}</span><div><div class="kicker">${esc(e.subtitle)}</div><h2>${esc(e.title)}</h2><p>${esc(e.description)}</p><p class="muted small">${disabled?(e.status==='coming_soon'?'🔒 W przygotowaniu':'🔒 Ukończ poprzednią wyprawę'):(done===assigned.length?'🏅 Wyprawa ukończona!':`Uratowani bohaterowie: ${done}/${assigned.length}`)}</p>${disabled?'':`<div class="progress"><span style="width:${100*done/assigned.length}%"></span></div>`}</div></button>`}).join('');layout(`<section class="hero"><div><div class="kicker">Wielkie Wyprawy</div><h1>${esc(p.avatar)} Wybierz przygodę!</h1><button class="button secondary" data-action="plan">🦉 Co dziś proponuje Sówka?</button><p>Każda wyprawa to osobna mapa. Wszystkie dotychczasowe postępy zostają zachowane.</p>${p.currentMission?'<button class="button" data-action="resume">▶️ Wznów misję</button>':''}</div><div class="hero-art">🗺️🏰</div></section><div class="expedition-list">${entries}</div><p class="topnote">🎮 Dodatkowe +5 minut maksymalnie raz dziennie na profil. Bohaterów i naklejki można zdobywać dalej bez limitu.</p>`)}
function renderBag(){screen='bag';const p=person();layout(`<section class="panel"><div class="kicker">Magiczną pomoc masz zawsze pod ręką!</div><h1>🎒 Plecak Odkrywcy</h1>${backpackView(p)}<button class="button secondary" data-action="home">⬅️ Wróć do wypraw</button></section>`)}
function renderHome(){screen='home';const p=person(),u=unlocked(p);const chosen=EXPEDITIONS.find(e=>e.id===p.selectedExpedition)||EXPEDITIONS[0];const expedition=expeditionReady(p,chosen)?chosen:EXPEDITIONS[0];const localWorlds=expedition.worldIds.map(id=>WORLD.find(w=>w.id===id)).filter(Boolean);applySettings();const nodes=localWorlds.map((w,i)=>{const wi=WORLD.findIndex(x=>x.id===w.id);const stage=stageFor(p,w.id),locked=wi>u,done=stage===STAGES.length;return `<div class="trail-stop ${i%2?'right':'left'}"><button class="trail-card ${locked?'locked':''} ${done?'done':''}" data-action="world" data-world="${w.id}" ${locked?'disabled':''}><div class="trail-meta"><span>Przystanek ${i+1}</span><span>${locked?'🔒 Zablokowane':done?'🏆 Uratowano!':STAGES[stage].title}</span></div><div class="trail-scene"><span>${w.emoji}</span><span>${HEROES[wi][0]}</span></div><h3>${esc(w.name)}</h3><p>${esc(w.desc)}</p><p class="trail-character">${done?'💜 Uratowana postać:':'🗝️ Do uratowania:'} ${esc(HEROES[wi][1])}</p><div class="trail-steps">${STAGES.map((s,j)=>`<span class="trail-step ${j<stage?'complete':j===stage&&!locked?'current':''}">${j<stage?'✓':s.icon}</span>`).join('')}</div><div class="progress"><span style="width:${stage*100/STAGES.length}%"></span></div></button>${locked?'':`<button class="button secondary sm story-replay" data-action="story-replay" data-world="${esc(w.id)}">📜 Historia i zagadki</button>`}</div>`}).join('');
layout(`<section class="hero"><div><div class="kicker">Witaj, ${esc(p.name)}!</div><h1>${esc(p.avatar)} Wyprawa po zaginionych bohaterów!</h1><p>Przejdź cztery etapy krainy, uratuj bohatera i przejdź dalej. Na sprawdzianach wrócą też słowa ze starszych krain.</p><div class="actions"><button class="button gold" data-action="mixed">🌟 Wielka Przygoda – 25 pytań</button>${p.currentMission?'<button class="button secondary" data-action="resume">▶️ Wznów misję</button>':''}<button class="button secondary" data-action="quick">⚡ Rozgrzewka 10 pytań</button><button class="button secondary" data-action="album">📖 Księga Naklejek</button><button class="button secondary" data-action="bag">🎒 Plecak</button><button class="button secondary" data-action="journal">🦉 Dziennik Sówki</button><button class="button secondary" data-action="plan">🦉 Mój plan nauki</button></div></div><div class="hero-art">${esc(p.avatar)}🗺️</div></section><div class="stats"><div class="stat"><b>${p.points}</b><small>Punkty</small></div><div class="stat"><b>${p.missions.length}</b><small>Misje</small></div><div class="stat"><b>${p.stickers.length}</b><small>Naklejki</small></div><div class="stat"><b>${localWorlds.filter(w=>rescued(p,w.id)).length}/${localWorlds.length}</b><small>Uratowani bohaterowie</small></div></div><h2>🗺️ ${esc(expedition.title)}</h2><p class="muted">📜 Poznaj bohatera każdej krainy, sześć słówek i tajemnicę jego zniknięcia!</p><p class="muted small">🦉 ${esc(owlComment('lesson'))}</p>${localWorlds.every(w=>rescued(p,w.id))?'<div class="message good">🏅 Gratulacje! Uratowano wszystkich bohaterów tej wyprawy!</div>':''}<button class="button secondary sm" data-action="expeditions">⬅️ Wszystkie wyprawy</button><section class="adventure-board">${nodes}</section><p class="topnote">4 misje na krainę: Odkrywca 18/25, Ekspert 21/25, Mistrz 22/25, Wielki Sprawdzian 22/25 i minimum 18 poprawnych za pierwszym razem. Bonus +5 minut maksymalnie raz dziennie, bez limitu ratowania bohaterów.</p>`)}
function unique(list,key){const used=new Set();return list.filter(x=>{const v=typeof key==='function'?key(x):x[key];if(used.has(v))return false;used.add(v);return true})}
const SKILL_META=[
{id:'recognition',emoji:'👀',label:'Rozpoznawanie słówek'},
{id:'translation',emoji:'🔄',label:'Tłumaczenie na angielski'},
{id:'spelling',emoji:'✍️',label:'Pisownia i samodzielne odpowiedzi'},
{id:'sentences',emoji:'🧩',label:'Zdania i wyszukiwanie błędów'},
{id:'listening',emoji:'🎧',label:'Rozumienie ze słuchu'},
{id:'grammar',emoji:'📚',label:'Gramatyka'}];
function skillFor(type,topicId){if(topicId)return 'grammar';if(['en-pl','image-en','en-image'].includes(type))return 'recognition';if(type==='pl-en')return 'translation';if(['type-en','missing','order'].includes(type))return 'spelling';if(['sentence','sentence-order','spot-typo','context-read','context-dialogue'].includes(type))return 'sentences';if(['listen','context-listen'].includes(type))return 'listening';return 'recognition'}
function skillStats(p){
 const result=Object.fromEntries(SKILL_META.map(s=>[s.id,{seen:0,correct:0,first:0}]));
 for(const stat of Object.values(p.wordStats||{}))for(const [type,st] of Object.entries(stat.types||{})){
  const s=result[skillFor(type)];const correct=st.correct||0,wrong=st.wrong||0;
  s.seen+=correct+wrong;s.correct+=correct;
 }
 for(const stat of Object.values(p.contextStats||{})){const s=result[skillFor(stat.type)];s.seen+=stat.seen||0;s.correct+=stat.correct||0;s.first+=stat.first||0}for(const stat of Object.values(p.grammarStats||{})){const s=result.grammar;s.seen+=stat.seen||0;s.correct+=stat.correct||0;s.first+=stat.first||0}
 return result;
}
function weaknessPriority(stat){if(!stat)return 6;const seen=stat.seen||0,first=stat.first||0;const due=!stat.nextReviewAt||stat.nextReviewAt<=date();return Math.max(1,(due?8:2)+Math.min(7,Math.max(0,seen-first))*1.5+(seen&&first/seen<.65?5:0))}

// v2.5 — educational evidence is recorded only when a session is completed.
// Existing aggregate stats are preserved but cannot establish multi-day mastery.
const JOURNAL_LIMIT=180;
const BADGE_LEVELS=[{id:'learner',emoji:'🌱',title:'Odkrywca',required:5,days:2},{id:'master',emoji:'🏅',title:'Mistrz',required:12,days:3}];
function independentAnswer(a){return !!a.correct&&a.attempts===1&&!a.usedHint&&!a.explanationUsed}
function recordLearningEvidence(p,mission,answers){
 p.learningJournal||=[];p.skillBadges||=[];
 const topics={};let vocabIndependent=0,vocabTotal=0,vocabCorrect=0,grammarTotal=0,grammarIndependent=0,helpUsed=0;
 for(const a of answers){
  if(a.topicId){const t=topics[a.topicId]||(topics[a.topicId]={seen:0,correct:0,independent:0,hints:0,explanations:0});t.seen++;grammarTotal++;if(a.correct)t.correct++;if(independentAnswer(a)){t.independent++;grammarIndependent++}if(a.usedHint)t.hints++;if(a.explanationUsed)t.explanations++}
  else if(!a.contextId){vocabTotal++;if(a.correct)vocabCorrect++;if(independentAnswer(a))vocabIndependent++}
  if(a.usedHint||a.explanationUsed)helpUsed++;
 }
 const entry={exerciseIds:[...new Set(answers.map(a=>a.exerciseId).filter(Boolean))],id:mission.id,date:mission.date||date(),kind:mission.mini?'mini':mission.quick?'practice':mission.world==='mixed'?'mixed':'mission',world:mission.world,topic:mission.miniTopic||null,questions:answers.length,correct:answers.filter(a=>a.correct).length,independent:answers.filter(independentAnswer).length,helpUsed,grammarTotal,grammarIndependent,vocabTotal,vocabCorrect,vocabIndependent,topics};
 // Deduplication also protects profile imports and interrupted mission replays.
 if(!p.learningJournal.some(e=>e.id===entry.id))p.learningJournal.push(entry);
 p.learningJournal=p.learningJournal.slice(-JOURNAL_LIMIT);
 return awardSkillBadges(p);
}
function topicEvidence(p,id){
 const sessions=(p.learningJournal||[]).filter(e=>e.topics?.[id]?.seen);
 const clean=sessions.filter(e=>e.topics[id].independent>0);
 return {sessions:clean.length,days:new Set(clean.map(e=>e.date)).size,independent:clean.reduce((n,e)=>n+e.topics[id].independent,0),attempts:sessions.reduce((n,e)=>n+e.topics[id].seen,0),help:sessions.reduce((n,e)=>n+e.topics[id].hints+e.topics[id].explanations,0)};
}
function awardSkillBadges(p){
 p.skillBadges||=[];const fresh=[];
 for(const topic of GRAMMAR){if(grammarStatus(p,topic[0])==='locked')continue;const ev=topicEvidence(p,topic[0]);
  for(const level of BADGE_LEVELS){const key=topic[0]+':'+level.id;if(p.skillBadges.some(b=>b.id===key)||ev.independent<level.required||ev.days<level.days||ev.sessions<level.days)continue;
   const badge={id:key,topic:topic[0],level:level.id,emoji:level.emoji,title:level.title+' — '+topic[1],earnedAt:date()};p.skillBadges.push(badge);fresh.push(badge);
  }
 }
 return fresh;
}
function teacherReport(p){
 const entries=(p.learningJournal||[]),today=date(),recent=entries.filter(e=>{const delta=(new Date(today+'T12:00:00')-new Date(e.date+'T12:00:00'))/86400000;return delta>=0&&delta<7});
 const totals=recent.reduce((a,e)=>{a.sessions++;a.questions+=e.questions;a.correct+=e.correct;a.independent+=e.independent;a.help+=e.helpUsed;return a},{sessions:0,questions:0,correct:0,independent:0,help:0});
 const grammar=GRAMMAR.filter(t=>grammarStatus(p,t[0])!=='locked').map(t=>{const recentTopic=recent.map(e=>e.topics?.[t[0]]).filter(Boolean);const seen=recentTopic.reduce((n,x)=>n+x.seen,0),independent=recentTopic.reduce((n,x)=>n+x.independent,0),help=recentTopic.reduce((n,x)=>n+x.hints+x.explanations,0);return {id:t[0],name:t[1],seen,independent,help,evidence:topicEvidence(p,t[0])}}).filter(x=>x.seen>0);
 const strengths=grammar.filter(t=>t.seen>=3&&t.independent/t.seen>=.75).sort((a,b)=>b.independent-a.independent);
 const practice=grammar.filter(t=>t.seen>=3&&(t.independent/t.seen<.6||t.help/t.seen>=.5)).sort((a,b)=>a.independent/a.seen-b.independent/b.seen);
 return {recent,totals,grammar,strengths,practice,badges:p.skillBadges||[]};
}
function teacherJournalView(p){
 const r=teacherReport(p),t=r.totals;return `<section class="panel teacher-journal"><div class="kicker">🦉 Dziennik Sówki</div><h1>Jak idzie nauka ${esc(p.name)}?</h1><p class="muted">Podsumowanie ostatnich 7 dni na tym urządzeniu. Liczymy tylko ukończone sesje od wprowadzenia dziennika; brak danych nie oznacza braku umiejętności.</p><div class="stats"><div class="stat"><b>${t.sessions}</b><small>Sesje</small></div><div class="stat"><b>${t.questions}</b><small>Pytania</small></div><div class="stat"><b>${t.independent}</b><small>Samodzielnie</small></div><div class="stat"><b>${t.help}</b><small>Z pomocą</small></div></div><div class="teacher-panels"><div class="subtle"><h3>🌟 Mocne strony</h3>${r.strengths.length?r.strengths.map(x=>`<p>${esc(x.name)} — ${x.independent}/${x.seen} bez pomocy</p>`).join(''):'<p>Potrzebujemy więcej samodzielnych odpowiedzi, aby ocenić postęp.</p>'}</div><div class="subtle"><h3>🌱 Warto poćwiczyć</h3>${r.practice.length?r.practice.map(x=>`<p>${esc(x.name)} — ${x.independent}/${x.seen} samodzielnie; ${x.help} użyć pomocy</p>`).join(''):'<p>Na razie nie widać tematu wymagającego dodatkowej powtórki.</p>'}</div></div><h2>📚 Tematy gramatyczne</h2><div class="teacher-topic-grid">${r.grammar.length?r.grammar.map(x=>`<div class="subtle"><b>${esc(x.name)}</b><p class="small muted">Ostatnie 7 dni: ${x.independent}/${x.seen} samodzielnie, pomoc ${x.help} razy</p><p class="small muted">Łącznie: ${x.evidence.independent} samodzielnych odpowiedzi w ${x.evidence.days} dniach</p></div>`).join(''):'<p class="muted">Brak zakończonych ćwiczeń gramatycznych w ostatnich 7 dniach.</p>'}</div><h2>🏅 Odznaki umiejętności (${r.badges.length})</h2><p class="muted small">Odkrywca: 5 samodzielnych odpowiedzi w co najmniej 2 dniach. Mistrz: 12 w co najmniej 3 dniach. Wyjaśnienia i przedmioty nie liczą się jako odpowiedź samodzielna.</p>${renderSkillBadges(p)}<h2>🗓️ Ostatnie lekcje</h2>${r.recent.length?r.recent.slice(-10).reverse().map(e=>`<div class="teacher-log"><b>${esc(e.date)} · ${e.kind==='mini'?'Mini-lekcja':e.kind==='practice'?'Ćwiczenia':e.kind==='mixed'?'Wielka przygoda':'Misja'}</b><span>${e.correct}/${e.questions} poprawnie · ${e.independent} samodzielnie · ${e.helpUsed} z pomocą</span></div>`).join(''):'<p class="muted">Jeszcze nie ukończono lekcji zapisanej w Dzienniku Sówki.</p>'}<p class="muted small">To wskazówka edukacyjna, a nie ocena szkolna. Statusów ustawionych przez rodzica gra nie zmienia automatycznie.</p><button class="button secondary" data-action="parent">← Strefa rodzica</button></section>`
}
function renderSkillBadges(p){const badges=p.skillBadges||[];return badges.length?`<div class="skill-badge-grid">${badges.map(b=>`<div class="skill-badge"><span aria-hidden="true">${esc(b.emoji)}</span><b>${esc(b.title)}</b><small>Zdobyto ${esc(b.earnedAt)}</small></div>`).join('')}</div>`:'<p class="muted">Odznaki pojawią się za samodzielne odpowiedzi w różne dni. Możesz ćwiczyć bez pośpiechu.</p>'}
function renderJournal(){screen='journal';layout(teacherJournalView(person()))}
function reviewSummary(p){
 const stats=skillStats(p),due=Object.entries(p.wordStats||{}).filter(([id,s])=>s.nextReviewAt&&s.nextReviewAt<=date()&&vocab.some(w=>w.id===id)).length;
 const grammarWeak=Object.entries(p.grammarStats||{}).filter(([id,s])=>grammarStatus(p,id)!=='locked'&&s.seen>=2&&s.first/s.seen<.7).length;
 return {stats,due,grammarWeak};
}
function weightedGrammarExamples(p,active,world){
 const used=new Set();
 const ranked=GRAMMAR_EXERCISES.filter(e=>active.includes(e.topic)).map(e=>{
  const stat=p.grammarExerciseStats?.[e.id]||null,topic=p.grammarStats?.[e.topic]||null;
  const status=grammarStatus(p,e.topic);
  const priority=(e.worldIds.includes(world)?7:2)+weaknessPriority(stat)+(topic&&topic.seen>0&&topic.first/topic.seen<.7?3:0)+(status==='learning'?4:status==='review'?2:0);
  return {e,priority,roll:Math.random()};
 }).sort((a,b)=>b.priority-a.priority||a.roll-b.roll);
 return ranked.filter(x=>{if(used.has(x.e.id))return false;used.add(x.e.id);return true}).map(x=>x.e);
}
function weakWordsForReview(p,words,count){
 const remaining=[...words],selected=[];
 while(selected.length<count&&remaining.length){
  const ranked=remaining.map(w=>({w,priority:weaknessPriority(p.wordStats?.[w.id])*Math.max(.5,Math.random()+.5)})).sort((a,b)=>b.priority-a.priority);
  const next=ranked[0].w;selected.push(next);remaining.splice(remaining.findIndex(w=>w.id===next.id),1);
 }
 return selected;
}
function pickWord(pool,used,p){const available=pool.filter(w=>!used.has(w.id));const choices=available.length?available:pool;const weighted=choices.map(w=>{const s=p.wordStats[w.id];let weight=weaknessPriority(s);return {w,weight}});let roll=Math.random()*weighted.reduce((s,x)=>s+x.weight,0);for(const x of weighted){roll-=x.weight;if(roll<=0)return x.w}return rand(choices)}
function answerPool(w,grade=3){return unique(vocab.filter(x=>x.world===w.world&&x.grade<=grade&&x.id!==w.id),'en').filter(x=>x.pl.toLowerCase()!==w.pl.toLowerCase())}
function usablePictures(w,grade){return unique(answerPool(w,grade).filter(x=>PIC[x.en]&&PIC[x.en]!==PIC[w.en]),x=>PIC[x.en])}
function createQuestion(w,grade,index,stage=0,difficulty='normal'){
 const candidates=answerPool(w,grade),pics=usablePictures(w,grade).filter(x=>!AMBIGUOUS_PICTURES.has(x.en));
 const known=(person()?.wordStats?.[w.id]?.seen||0)>=2;
 let types=TASKS.filter(t=>(known||['en-pl','listen','image-en','en-image'].includes(t))&&!(t==='sentence'&&(grade<2||!SENTENCES[w.en]))
  &&!(t==='image-en'&&(!PIC[w.en]||AMBIGUOUS_PICTURES.has(w.en)||pics.length<3))
  &&!(t==='en-image'&&(!PIC[w.en]||AMBIGUOUS_PICTURES.has(w.en)||pics.length<3))
  &&!(t==='listen'&&!('speechSynthesis' in window))
  &&!(t==='missing'&&w.en.replace(/[^a-z]/ig,'').length<4)
  &&!(t==='order'&&(w.en.length>15||/[^a-z]/i.test(w.en))));
 if(index%5===0)types=types.filter(t=>t!=='sentence');
 const presets=[{'en-pl':6,'pl-en':5,'missing':4,'order':3,'image-en':5,'en-image':4,'listen':3,'sentence':1},{'en-pl':3,'pl-en':5,'missing':6,'order':6,'image-en':2,'en-image':2,'listen':4,'sentence':3},{'en-pl':1,'pl-en':4,'missing':8,'order':8,'image-en':1,'en-image':1,'listen':5,'sentence':5}];
 const weights=presets[Math.min(stage,2)];if(stage===3)types=types.filter(t=>t!=='image-en'&&t!=='en-image');const weighted=types.flatMap(t=>Array(Math.max(1,weights[t]+(difficulty==='easy'&&['en-pl','image-en'].includes(t)?5:0)+(difficulty==='challenge'&&['order','missing','sentence'].includes(t)?4:0))).fill(t));
 const type=rand(weighted)||'en-pl';let options=[],correct='',prompt='',display='',hint='';
 if(type==='en-pl'||type==='listen'){
  correct=w.pl;options=shuffle([correct,...shuffle(candidates).slice(0,3).map(x=>x.pl)]);
  prompt=type==='listen'?'Posłuchaj i wybierz polskie znaczenie':'Co po polsku znaczy to słowo?';
  display=type==='en-pl'?w.en:'🎧';hint='Pierwsza litera polskiego słowa: '+w.pl[0].toUpperCase();
 }
 if(type==='image-en'){
  correct=w.en;options=shuffle([w.en,...shuffle(pics).slice(0,3).map(x=>x.en)]);
  prompt='Co przedstawia obrazek? Wybierz po angielsku';display=PIC[w.en];
  hint='Angielskie słowo zaczyna się na: '+w.en[0].toUpperCase();
 }
 if(['pl-en','en-image','sentence'].includes(type)){
  correct=w.en;options=shuffle([w.en,...shuffle(type==='en-image'?pics:candidates).slice(0,3).map(x=>x.en)]);
  prompt=type==='en-image'?'Wybierz obrazek pasujący do słowa':type==='sentence'?'Wybierz brakujące słowo w zdaniu':'Jak to powiedzieć po angielsku?';
  display=type==='en-image'?w.en:type==='sentence'?SENTENCES[w.en]:w.pl;hint='Angielskie słowo zaczyna się na: '+w.en[0].toUpperCase();
 }
 if(type==='missing'){
  const indices=[...w.en].map((ch,i)=>/[a-z]/i.test(ch)?i:-1).filter(i=>i>0);
  const missing=rand(indices);correct=w.en[missing].toUpperCase();
  options=shuffle([correct,...shuffle('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')).filter(ch=>ch!==correct).slice(0,3)]);
  prompt='Wybierz brakującą literę';display=w.en.slice(0,missing)+' _ '+w.en.slice(missing+1);
  hint='Pierwsza litera słowa: '+w.en[0].toUpperCase();
 }
 if(type==='order'){
  correct=w.en.toUpperCase();options=shuffle(correct.slice(correct.length>6?correct.length-5:0).split(''));
  prompt='Ułóż angielskie słowo z liter';display=w.pl;hint='Pierwsza litera: '+correct[0];
 }
 if(options.length<4&&type!=='order'&&type!=='image-en'&&type!=='en-image'){
  for(const x of shuffle(unique(vocab.filter(x=>x.grade<=grade&&x.id!==w.id&&x.pl!==w.pl),'en'))){
   if(options.length>=4)break;
   const a=['en-pl','listen'].includes(type)?x.pl:type==='missing'?x.en[0].toUpperCase():x.en;
   if(!options.includes(a)&&a!==correct)options.push(a);
  }options=shuffle(options);
 }
 return {id:uuid(),wordId:w.id,type,options,correct,prompt,display,hint,fixedPrefix:type==='order'&&correct.length>6?correct.slice(0,correct.length-5):'',hiddenOptions:[],attempts:0,usedHint:false,finished:false};
}
function upgradeSavedQuestions(){
 for(const p of db.profiles){
  const m=p.currentMission;if(!m?.questions)continue;
  if(m.questions.some(q=>!vocab.some(v=>v.id===q.wordId&&v.grade<=p.grade))){p.currentMission=null;continue}
  for(const q of m.questions){
   if(q.type==='sentence-order')sentenceSlots(q);
   if(q.finished)continue;
   const w=vocab.find(v=>v.id===q.wordId);
   if(q.type==='image-en'||q.type==='en-image'||q.type==='sentence'){
    const fresh=createQuestion(w,p.grade,1);
    Object.assign(q,fresh,{id:q.id,attempts:0,usedHint:false,finished:false});
   }
  }
 }
}

function newMission(world){const p=person();if(p.currentMission&&!confirm('Masz niedokończoną misję. Rozpocząć nową?'))return;const focus=world==='focus',quick=world==='quick'||focus,mixed=world==='mixed',worlds=quick||mixed?WORLD.slice(0,unlocked(p)+1).map(w=>w.id):[world];if(!quick&&!mixed){const e=EXPEDITIONS.find(e=>e.worldIds.includes(world));if(!e||!expeditionReady(p,e)||WORLD.findIndex(w=>w.id===world)>unlocked(p))return notify('Najpierw ukończ poprzednią wyprawę');if(!learningReady(p,world,stageFor(p,world))){openStory(world);return}}const stage=quick||mixed?0:Math.min(STAGES.length-1,stageFor(p,world));
 const available=vocab.filter(w=>worlds.includes(w.world)&&w.grade<=p.grade);
 const pool=quick||mixed?available:available.filter(w=>!!p.introducedWords?.[w.id]||!!p.wordStats?.[w.id]?.seen);
 const count=quick?10:25;
 if(pool.length<(quick||mixed?count:1))return notify('Najpierw poznaj słówka w opowieści krainy');
 const index=WORLD.findIndex(w=>w.id===world),priorIds=stage===3&&index>0?WORLD.slice(0,index).map(w=>w.id):[];const prevPool=vocab.filter(w=>priorIds.includes(w.world)&&w.grade<=p.grade&&(p.introducedWords?.[w.id]||p.wordStats?.[w.id]?.seen)),recapCount=Math.min(stage===3?(index>=EXPEDITIONS[0].worldIds.length?10:5):0,prevPool.length);const used=new Set(),words=[];for(let i=0;i<recapCount;i++){const w=pickWord(prevPool,used,p);used.add(w.id);words.push(w)}if(focus){for(const w of weakWordsForReview(p,pool.filter(w=>!used.has(w.id)),count-words.length)){used.add(w.id);words.push(w)}}else{for(let i=recapCount;i<count;i++){const w=pickWord(pool,used,p);used.add(w.id);words.push(w)}}const recapIds=new Set(words.slice(0,recapCount).map(w=>w.id));const questions=assignAdvancedQuestions(shuffle(words),p.grade,stage,stage===3?'challenge':effectiveDifficulty(p),world);for(const q of questions)q.isRecap=recapIds.has(q.wordId);includeGrammarQuestions(questions,p,focus?(WORLD.slice(0,unlocked(p)+1).find(w=>GRAMMAR_EXERCISES.some(e=>e.worldIds.includes(w.id)))?.id||'forest'):world,stage);if(!quick&&!mixed&&stage>=1)addContextQuestions(questions,p,world,stage);game={id:uuid(),world,stage,quick,index:0,questions,usedItem:null,hints:3,points:0,correct:0,first:0,second:0,withHint:0,answers:[],recapCount,createdAt:new Date().toISOString()};feedback=null;composing='';wrongChoice='';screen='game';persist();render()}
function current(){return game?.questions[game.index]}
function sentenceSlots(q){if(!Array.isArray(q.sentenceSlots)||q.sentenceSlots.length!==q.options.length)q.sentenceSlots=Array(q.options.length).fill(null);q.sentenceFixed||=[];q.sentenceHintCount||=0;return q.sentenceSlots;}
function fillSentenceHint(q){if(q.sentenceHintCount>=3)return false;const slots=sentenceSlots(q),tokens=q.correct.match(/[\p{L}']+|[.,!?]/gu)||[];const priority=[0,tokens.findIndex(t=>/^(can|can't|am|is|are|has|have|do|does)$/i.test(t)),...tokens.map((_,i)=>i)].filter((i,k,a)=>i>=0&&a.indexOf(i)===k);const target=priority.find(i=>!q.sentenceFixed.includes(i));if(target===undefined)return false;const option=q.options.findIndex((t,i)=>t===tokens[target]&&!slots.some((n,j)=>j!==target&&n===i&&q.sentenceFixed.includes(j)));if(option<0)return false;for(let i=0;i<slots.length;i++)if(i!==target&&slots[i]===option&&!q.sentenceFixed.includes(i))slots[i]=null;slots[target]=option;q.sentenceFixed.push(target);q.sentenceHintCount++;q.usedHint=true;return true;}
function clearSentenceChoices(q){const slots=sentenceSlots(q);for(let i=0;i<slots.length;i++)if(!q.sentenceFixed.includes(i))slots[i]=null;}
function sentenceSelect(q,i){const slots=sentenceSlots(q);if(!Number.isInteger(i)||i<0||i>=q.options.length||slots.includes(i))return false;const k=slots.findIndex((v,j)=>v===null&&!q.sentenceFixed.includes(j));if(k<0)return false;slots[k]=i;return true;}
function grammarLesson(q){return GRAMMAR_LESSONS[q.topicId]||['Przeczytaj zdanie powoli i znajdź wskazówkę.','Spróbuj powiedzieć zdanie na głos.'];}
function toggleGrammarExplanation(){const q=current();if(!q?.topicId||q.finished)return;q.explanationOpen=!q.explanationOpen;if(q.explanationOpen)q.explanationUsed=true;persist();renderGame();}

function prepareSentence(q,p){
 if(q.type!=='sentence-order'||q.sentencePrepared||q.finished)return;
 q.sentencePrepared=true;
 if(q.sentenceFixed?.length)return;
 const seen=p.wordStats?.[q.wordId]?.seen||0,level=seen>=8?3:seen>=3?2:1;
 q.sentenceLevel=level;
 const words=q.correct.match(/[\p{L}']+|[.,!?]/gu)||[],slots=sentenceSlots(q);
 const total=level===1?Math.min(words.length-1,Math.ceil(words.length*.6)):level===2?Math.ceil(words.length*.3):0;
 const order=[...words.keys()].sort((a,b)=>{const aHelp=!!SENTENCE_GLOSSARY[words[a].toLowerCase()],bHelp=!!SENTENCE_GLOSSARY[words[b].toLowerCase()];return Number(bHelp)-Number(aHelp)||a-b});
 for(const index of order.slice(0,total)){
  const option=q.options.findIndex((v,i)=>v===words[index]&&!slots.includes(i));
  if(option>=0){slots[index]=option;q.sentenceFixed.push(index)}
 }
 if(q.sentenceFixed.length)q.usedHint=true;
 persist();
}
function teachUnknownWord(){
 const q=current(),p=person(),w=vocab.find(x=>x.id===q?.wordId);
 if(!q||q.finished||q.topicId||q.contextId||!w)return;
 q.learningMode=true;q.usedHint=true;
 p.introducedWords||={};p.introducedWords[w.id]=date();sequence=[];composing='';
 if(['type-en','order'].includes(q.type)){
  q.originalType=q.originalType||q.type;q.type='pl-en';q.display=w.pl;q.correct=w.en;
  q.prompt='🦉 Wybierz nowe słówko, które właśnie poznaliśmy';
  q.options=shuffle([w.en,...shuffle(answerPool(w,p.grade)).slice(0,3).map(v=>v.en)]);
 }
 if(q.type==='sentence-order'){prepareSentence(q,p);fillSentenceHint(q)}
 persist();renderGame();
}
function renderGame(){const p=person(),q=current();if(!q){screen='result';render();return}if(lessonNeeded(p,q)){const topic=GRAMMAR.find(t=>t[0]===q.topicId),lesson=grammarLesson(q);layout(`<section class="panel owl-intro"><div class="kicker">🦉 Sówka Mądralinka • Mini-lekcja</div><h1>${esc(topic?.[1]||'Nowa umiejętność')}</h1><p>${esc(owlComment('lesson'))}</p><p><strong>Zapamiętaj:</strong> ${esc(lesson[0])}</p><div class="grammar-lesson"><strong>Przykład:</strong> ${esc(lesson[1])}</div><p class="muted">Teraz spróbujemy razem. Możesz zawsze wrócić po pomoc.</p><button class="button" data-action="intro-done">✨ Rozumiem, spróbujmy!</button><button class="button secondary" data-action="leave">Wróć później</button></section>`);return}const w=vocab.find(v=>v.id===q.wordId);if(q.type==='sentence-order')prepareSentence(q,p);const name=game.mini?'🦉 Krótka lekcja':game.quick?'Rozgrzewka':game.world==='mixed'?'Wielka Przygoda':WORLD.find(v=>v.id===game.world)?.name+' • '+STAGES[game.stage||0].title;let display=`<div class="target">${esc(q.display)}</div>`;if(q.type==='image-en')display=`<div class="question-art">${esc(q.display)}</div>`;if(q.type==='listen')display='<div class="target">🎧</div>';if(q.contextId)display='<div class="context-story">'+esc(q.display).replaceAll('\n','<br>')+'</div>';const translation=q.type==='sentence-order'?`<div class="translation"><b>🇵🇱 Po polsku:</b> ${esc(q.display)}</div>`:q.type==='missing'?`<div class="translation">(po polsku: ${esc(w.pl)})</div>`:'';let answers='';if(q.type==='type-en'||q.type==='grammar-type'){answers=`<div class="typed-answer"><label for="typed-word">Wpisz odpowiedź:</label><input id="typed-word" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="60" placeholder="Napisz po angielsku..." ${q.finished?'disabled':''}><button class="button" data-action="check-typed" ${q.finished?'disabled':''}>Sprawdź ✓</button></div>`}else if(q.type==='sentence-order'){const slots=sentenceSlots(q),fixed=q.sentenceFixed||[];answers=`<div class="sentence-slot-grid">${slots.map((index,i)=>`<div class="sentence-slot ${fixed.includes(i)?'fixed':''}">${index===null?'· · ·':esc(q.options[index])}</div>`).join('')}</div><div class="word-tokens">${q.options.map((token,i)=>`<button class="letter word-token ${slots.includes(i)?'used':''}" data-action="word-token" data-i="${i}" ${q.finished||slots.includes(i)?'disabled':''}>${esc(token)}${SENTENCE_GLOSSARY[token.toLowerCase()]?`<small>${esc(SENTENCE_GLOSSARY[token.toLowerCase()])}</small>`:''}</button>`).join('')}</div><div class="actions" style="justify-content:center"><button class="button secondary sm" data-action="clear-letters" ${q.finished?'disabled':''}>↩️ Od nowa</button><button class="button sm" data-action="check-sentence" ${q.finished?'disabled':''}>Sprawdź zdanie ✓</button></div><p class="muted small">💡 Zielone słowa to pomoc Sówki. Słowa I, you, we, they mają małe polskie wyjaśnienia.</p>`}else if(q.type==='order'){const letters=q.options;answers=`<div class="letterresult">${esc((q.fixedPrefix||'')+composing||'· · ·')}</div><div class="letterrow">${letters.map((l,i)=>`<button class="letter ${sequence.includes(i)?'used':''}" data-action="letter" data-i="${i}" ${q.finished||sequence.includes(i)?'disabled':''}>${esc(l)}</button>`).join('')}</div><div class="actions" style="justify-content:center"><button class="button secondary sm" data-action="clear-letters" ${q.finished?'disabled':''}>↩️ Usuń litery</button><button class="button sm" data-action="check-letters" ${q.finished?'disabled':''}>Sprawdź ✓</button></div>`}else{answers=`<div class="answers">${(q.hiddenOptions?.length?q.options.filter(a=>!q.hiddenOptions.includes(a)):q.options).filter((a,i,arr)=>!p.settings.threeChoices||arr.length<=3||a===q.correct||i!==arr.findIndex(x=>x!==q.correct)).map(a=>`<button class="answer ${q.finished&&a===q.correct?'correct':a===wrongChoice?'wrong':''}" data-action="answer" data-value="${esc(a)}" ${q.finished||a===wrongChoice?'disabled':''}>${q.type==='en-image'?`<span style="font-size:44px">${esc(PIC[a]||'❓')}</span>`:esc(a)}</button>`).join('')}</div>`}
const milestone=q.finished&&(game.index+1)%5===0&&p.settings.celebrations?`<div class="milestone">${esc(p.avatar)} 🎊 Brawo! ${game.index+1} z ${game.questions.length} pytań!</div>`:'';const status=q.finished?(feedback?.success?`<div class="message good">${esc(feedback.text)}<br>+${feedback.points} pkt ${feedback.sticker||'🌟'}</div>`:`<div class="message bad">${esc(feedback?.text||'Poznaj prawidłową odpowiedź!')}<br>Poprawnie: ${q.topicId||q.contextId?esc(q.correct):`${esc(w.en)} — ${esc(w.pl)}`}</div>`):(q.attempts?'<div class="message bad">'+esc(feedback?.text||'Spróbuj jeszcze raz!')+'</div>':'');layout(`<div class="game-shell"><div class="game-top"><span class="pill">${esc(p.avatar)} ${esc(p.name)}</span><span class="pill">⭐ ${game.points} pkt</span><button class="button secondary sm" data-action="leave">✕ Zapisz i wyjdź</button></div><div class="game-panel" style="margin-top:15px"><div class="game-top"><b>${esc(name)}</b><span class="pill">Pytanie ${game.index+1}/${game.questions.length}</span></div><div class="bar"><span style="width:${(game.index+1)/game.questions.length*100}%"></span></div><div class="owl-comment" aria-live="polite">🦉 ${esc(q.finished?(feedback?.success?owlComment('success'):owlComment('mistake')):q.attempts?owlComment('mistake'):'Jestem obok, jeśli potrzebujesz pomocy!')}</div><div class="rpg-mini-controls"><b>🎒 Plecak ${totalItems(p)}/6</b> ${RPG_ITEMS.map(it=>`<button class="button secondary sm" data-action="use-item" data-item="${it.id}" title="${esc(it.description)}" ${game.usedItem||!itemCount(p,it.id)||!eligibleItem(q,it.id)?'disabled':''}>${it.emoji} ×${itemCount(p,it.id)}</button>`).join('')}</div>${q.potionMessage?`<div class="notice">🧪 ${esc(q.potionMessage)}</div>`:''}<div class="game-top"><span class="muted small">${q.attempts===0?'💜💜 2 próby':q.attempts===1?(q.extraAttempt?'💜💜 2 próby':'💜 1 próba'):q.extraAttempt&&q.attempts===2?'💜 1 próba':'Odpowiedź zakończona'}</span><button class="button secondary sm" data-action="hint" ${q.finished||(q.type==='sentence-order'?(q.sentenceHintCount||0)>=3:q.usedHint||game.hints===0)?'disabled':''}>💡 ${q.type==='sentence-order'?'Wstaw słowo ('+(3-(q.sentenceHintCount||0))+')':'Podpowiedź ('+game.hints+')'}</button></div>${q.usedHint&&q.type!=='sentence-order'?`<div class="notice">💡 ${esc(q.hint)}</div>`:''}<div class="question"><div class="kicker">${esc(q.topicId?'Misja gramatyczna':q.contextId?'Dialog lub czytanka':(['en-pl','listen','image-en'].includes(q.type)?'Rozpoznawanie':'Misja słówek'))}</div><h1>${esc(q.prompt)}</h1>${display}${translation}${q.topicId?`<div class="grammar-explain-box"><button class="button secondary sm" data-action="grammar-explain" aria-expanded="${!!q.explanationOpen}" ${q.finished?'disabled':''}>🦉 ${q.explanationOpen?'Schowaj wyjaśnienie':'Sówka, wytłumacz mi!'}</button>${q.explanationOpen?`<div class="grammar-lesson" role="note"><b>🦉 Mała lekcja</b><p>${esc(grammarLesson(q)[0])}</p><p><strong>Przykład:</strong> ${esc(grammarLesson(q)[1])}</p><p>Spróbuj teraz samodzielnie!</p></div>`:''}</div>`:''}${q.topicId?'':q.type==='context-listen'?`<div class="pronunciation"><button class="button secondary speak-btn" data-action="speak-context">🔊 Odtwórz dialog</button></div>`:q.contextId?'':`<div class="pronunciation"><button class="button secondary speak-btn" data-action="speak">🔊 Odtwórz wymowę</button></div>`}</div>${!q.topicId&&!q.contextId?`<div class="teacher-assist"><button class="button secondary sm" data-action="teach-word" ${q.finished?'disabled':''}>🦉 Nie znam tego słówka</button>${q.learningMode?`<div class="owl-comment"><b>🦉 Poznajmy razem:</b> ${esc(w.en)} = ${esc(w.pl)}. Możesz jeszcze raz posłuchać i wybrać odpowiedź. Nie tracisz próby.</div>`:''}</div>`:''}${answers}${status}${q.finished&&q.type==='context-listen'?`<div class="context-story"><b>Tekst rozmowy:</b><br>${esc(q.audioText).replaceAll('\n','<br>')}</div>`:''}${milestone}${q.finished?`<div class="actions" style="justify-content:center"><button class="button" data-action="next">${game.index===game.questions.length-1?'🏆 Zobacz wynik':'Następne pytanie →'}</button></div>`:''}</div></div>`)}
function speak(w,rate=.78){if(!('speechSynthesis' in window))return notify('Brak dostępnego lektora');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w.en);u.lang='en-GB';u.rate=rate;speechSynthesis.speak(u)}
function hint(){const q=current();if(!q||q.finished)return;if(q.type==='sentence-order'){if(fillSentenceHint(q)){persist();renderGame()}return}if(q.usedHint||game.hints<1)return;q.usedHint=true;game.hints--;if(q.type==='context-listen'){q.hint='Odtwórz dialog jeszcze raz, wolniej';speakContext(q,.62)}else if(q.contextId){q.hint='Przeczytaj uważnie tekst i odpowiedz na pytanie'}else if(q.type==='grammar-type'){q.hint='Pierwsza litera odpowiedzi: '+q.correct[0]}else if(q.type==='type-en'){q.hint='Pierwsze dwie litery: '+q.correct.slice(0,2).toUpperCase()}else if(q.type==='spot-typo'){q.hint='Błąd jest w słowie, które ma '+q.correct.length+' liter'}else if(q.type==='listen'){q.hint='Posłuchaj słowa wypowiedzianego wolniej';const w=vocab.find(x=>x.id===q.wordId);if(w)speak(w,.55)}else if(q.type==='order'){q.hint='Pierwsza litera to '+q.correct[0];if(!q.fixedPrefix){const index=q.options.indexOf(q.correct[0]);if(index>=0&&!sequence.includes(index)){sequence.push(index);composing=sequence.map(i=>q.options[i]).join('')}}}else if(q.type==='missing'){q.hint='Pozostawiono tylko dwie możliwe litery';q.hiddenOptions=q.options.filter(o=>o!==q.correct).slice(0,2)}else{q.hint='Usunięto dwie błędne odpowiedzi';q.hiddenOptions=q.options.filter(o=>o!==q.correct).slice(0,2)}persist();renderGame()}
function mark(answer){const q=current();if(!q||q.finished)return;const normalize=normalizeEnglish;const ok=normalizeEnglish(answer)===normalizeEnglish(q.correct);q.attempts++;if(ok||q.attempts===(q.extraAttempt?3:2)){q.finished=true;const points=ok?(q.usedHint?3:q.attempts===1?10:5):0;game.points+=points;if(ok){game.correct++;if(q.usedHint||q.explanationUsed)game.withHint++;else if(q.attempts===1)game.first++;else game.second++}const sticker=ok?rand(STICKERS):'';feedback={success:ok,points,text:ok?owlComment('success')+' '+pickComment(PRAISE,person()):owlComment('mistake')+' '+pickComment(FAIL,person()),sticker};game.answers.push({wordId:q.wordId,topicId:q.topicId||null,exerciseId:q.exerciseId||null,contextId:q.contextId||null,type:q.type,correct:ok,attempts:q.attempts,usedHint:q.usedHint,explanationUsed:!!q.explanationUsed,sentenceHints:q.sentenceHintCount||0,points});wrongChoice='';sequence=[];composing='';if(q.type==='listen'||q.type==='context-listen')try{speechSynthesis.cancel()}catch{}}else{feedback={text:owlComment('mistake')+' '+pickComment(AGAIN,person())};wrongChoice=answer;sequence=[];composing=''}persist();renderGame()}
function updateWordStats(p,answers){for(const a of answers){if(a.contextId){p.contextStats||={};const st=p.contextStats[a.contextId]||{seen:0,correct:0,first:0,type:a.type};st.seen++;if(a.correct)st.correct++;if(a.correct&&a.attempts===1&&!a.usedHint&&!a.explanationUsed)st.first++;st.type=a.type;p.contextStats[a.contextId]=st;continue}if(a.topicId){p.grammarStats||={};p.grammarExerciseStats||={};const stat=p.grammarStats[a.topicId]||{seen:0,correct:0,first:0};stat.explanations=(stat.explanations||0)+(a.explanationUsed?1:0);stat.hints=(stat.hints||0)+(a.usedHint?1:0);stat.seen++;if(a.correct)stat.correct++;if(a.correct&&a.attempts===1&&!a.usedHint&&!a.explanationUsed)stat.first++;p.grammarStats[a.topicId]=stat;if(a.exerciseId){const item=p.grammarExerciseStats[a.exerciseId]||{seen:0,correct:0,first:0,nextReviewAt:date()};item.seen++;if(a.correct)item.correct++;if(a.correct&&a.attempts===1&&!a.usedHint&&!a.explanationUsed)item.first++;const due=new Date();due.setDate(due.getDate()+(a.correct&&a.attempts===1&&!a.usedHint&&!a.explanationUsed?3:1));item.nextReviewAt=localDate(due);p.grammarExerciseStats[a.exerciseId]=item}continue}let stat=p.wordStats[a.wordId]||{seen:0,correct:0,first:0,streak:0,interval:0,nextReviewAt:date(),types:{}};stat.seen++;const old=stat.types[a.type]||{correct:0,wrong:0};if(a.correct){stat.correct++;old.correct++;if(a.attempts===1&&!a.usedHint&&!a.explanationUsed){stat.first++;stat.streak++;stat.interval=[1,3,7,14,30][Math.min(4,stat.streak-1)]}else{stat.streak=0;stat.interval=1}}else{old.wrong++;stat.streak=0;stat.interval=1}stat.types[a.type]=old;const due=new Date();due.setDate(due.getDate()+stat.interval);stat.nextReviewAt=due.toLocaleDateString('en-CA');p.wordStats[a.wordId]=stat}}
function finishMission(){const p=person();if(!game)return;if(p.missions.some(m=>m.id===game.id)){game=null;p.currentMission=null;screen='home';save();render();return}const oldBest=Math.max(0,...p.missions.map(m=>m.points||0));const stage=game.stage||0,quick=!!game.quick;const rule=STAGES[stage]||STAGES[0];const stagePassed=!quick&&game.world!=='mixed'&&game.correct>=rule.min&&game.first>=rule.first;const record={id:game.id,world:game.world,grade:p.grade,stage,stagePassed,quick,mini:!!game.mini,miniTopic:game.miniTopic||null,total:game.questions.length,points:game.points,correct:game.correct,first:game.first,second:game.second,withHint:game.withHint,hintsUsed:game.answers.reduce((n,a)=>n+(a.sentenceHints||0)+(a.usedHint&&!a.sentenceHints?1:0),0),date:date(),recapCount:game.recapCount||0};updateWordStats(p,game.answers);const newBadges=recordLearningEvidence(p,record,game.answers);if(quick){p.trainingCount++;let miniSticker=null;if(game.mini&&game.correct>=4&&!p.miniTopics.includes(game.miniTopic)){p.miniTopics.push(game.miniTopic);miniSticker='🦉📚';p.stickers.push({id:uuid(),sticker:miniSticker,date:date(),world:null})}p.lastReward={sticker:miniSticker||'📚',miniSticker,newBadges,extraTime:false,record,newRecord:false};p.currentMission=null;game=null;save();screen='result';render();return}p.missions.push(record);p.points+=record.points;if(stagePassed)p.worldProgress[p.grade+':'+game.world]=Math.max(stageFor(p,game.world),stage+1);const rewardSticker=pickSticker(p,record.stage===3&&record.stagePassed);p.stickers.push({id:uuid(),sticker:rewardSticker,date:date(),world:record.world});p.rewardWorlds||=[];p.rescuedCharacters||=[];const firstRescue=stagePassed&&record.stage===3&&!p.rescuedCharacters.includes(record.world);if(firstRescue)p.rescuedCharacters.push(record.world);const today=date();const eligible=firstRescue&&!p.rewardWorlds.includes(record.grade+':'+record.world)&&!p.rewardDays.includes(today);if(eligible){p.rewardWorlds.push(record.grade+':'+record.world);p.rewardDays.push(today)}const loot=grantLoot(p,record);p.lastReward={sticker:rewardSticker,extraTime:eligible,loot,newBadges,record,newRecord:record.points>oldBest};p.currentMission=null;game=null;save();screen='result';render()}
function renderResult(){const p=person(),r=p.lastReward;if(!r){screen='home';render();return}const m=r.record,total=m.total|| (m.quick?10:25);const title=m.mini?'MINI-LEKCJA UKOŃCZONA!':m.quick?'ROZGRZEWKA UKOŃCZONA!':m.correct===25?'DIAMENTOWA MISJA!':m.correct>=22?'ZŁOTA MISJA!':m.correct>=18?'SREBRNA MISJA!':'DOBRA PRACA!';const completedExpedition=m.stagePassed&&m.stage===3&&EXPEDITIONS.some(e=>e.worldIds.at(-1)===m.world&&e.worldIds.every(id=>rescued(p,id)));const milestone=m.mini?'Sówka cieszy się z Twojej nauki!':m.quick?'Ćwiczenia ukończone':m.world==='mixed'?'Misja mieszana':m.stagePassed?(m.stage===3?(completedExpedition?'🏅 Ostatni bohater uratowany! Wyprawa ukończona!':'🏆 Postać uratowana! Nowa kraina odblokowana!'):'🔑 Etap zaliczony: '+STAGES[m.stage].title):'Etap do powtórzenia: '+STAGES[m.stage].title;layout(`<section class="panel center" style="max-width:780px;margin:auto"><div class="kicker">Gratulacje, ${esc(p.name)}!</div><div class="resulthero">${m.correct===25?'🏆🎉':'🎊'+esc(p.avatar)}</div><h1>${title}</h1><div class="score">${m.correct}/${total}</div><p class="muted">${m.points} punktów • ${milestone}</p>${m.stage===3&&!m.quick?`<div class="rescue-message">${m.stagePassed?'🎉 Uratowano:':'🔒 Czeka na ratunek:'} ${HEROES[WORLD.findIndex(w=>w.id===m.world)]?.[0]||''} ${esc(HEROES[WORLD.findIndex(w=>w.id===m.world)]?.[1]||'')}</div><p class="muted small">Sprawdzian zawierał ${m.recapCount||0} pytań z poprzednich krain.</p>`:''}${m.stagePassed&&!m.quick&&m.world!=='mixed'?`<div class="message good">📜 ${esc(STORY_CLUES[m.stage]||'Znaleziono wskazówkę!')}</div>`:''}${r.newRecord?'<div class="message good">🌟 Nowy rekord punktowy!</div>':''}<div class="stats"><div class="stat"><b>${m.first}</b><small>Za 1. razem</small></div><div class="stat"><b>${m.second}</b><small>Za 2. razem</small></div><div class="stat"><b>${m.withHint}</b><small>Z podpowiedzią</small></div><div class="stat"><b>${m.hintsUsed}</b><small>Podpowiedzi</small></div></div>${m.quick?'':`<h2>Nowa naklejka!</h2><div class="sticker">${esc(r.sticker)}</div>`}${r.newBadges?.length?`<div class="message good">🏅 Nowa odznaka! ${r.newBadges.map(b=>esc(b.emoji+' '+b.title)).join(', ')}</div>`:''}${r.miniSticker?'<div class="message good">🦉📚 Zdobywasz naklejkę za pierwszą mini-lekcję tego tematu!</div>':''}${r.loot?`<div class="message good">${esc(owlComment('loot'))} ${esc(r.loot.emoji)} <b>${esc(r.loot.name)}</b> trafia do Plecaka!</div>`:''}${r.extraTime?'<div class="message good">🎮 Masz dodatkowe 5 minut grania na tablecie!<p class="small">Pokaż nagrodę rodzicom.</p></div>':''}<div class="actions" style="justify-content:center"><button class="button" data-action="home">🗺️ Krainy</button><button class="button secondary" data-action="rank">🏆 Ranking</button><button class="button secondary" data-action="bag">🎒 Plecak</button><button class="button secondary" data-action="journal">🦉 Dziennik Sówki</button></div></section>`)}
function renderRank(){screen='rank';const sorted=[...db.profiles].sort((a,b)=>b.points-a.points);layout(`<section class="hero"><div><div class="kicker">Sala sławy</div><h1>🏆 Ranking odkrywców</h1><p>Zdobywaj punkty w misjach i bij własne rekordy! Każdy bohater ma własną historię.</p></div><div class="hero-art">🥇</div></section><h2>Łączna liczba punktów</h2><section class="panel">${sorted.map((p,i)=>`<div class="rankrow"><div class="name"><span style="font-size:25px">${['🥇','🥈','🥉'][i]||'#'+(i+1)}</span><span style="font-size:40px">${esc(p.avatar)}</span><span>${esc(p.name)}<br><small class="muted">Klasa ${p.grade} · ${p.missions.length} misji · Rekord ${Math.max(0,...p.missions.map(m=>m.points))}/250</small></span></div><strong>${p.points} pkt</strong></div>`).join('')}</section>`)}
function renderAlbum(){screen='album';const p=person();const chapters=WORLD.map((w,i)=>{const unique=[...new Set(p.stickers.filter(s=>s.world===w.id).map(s=>s.sticker))];return `<section class="book-chapter"><div class="chapter-title"><span>${w.emoji}</span><div><h3>${esc(w.name)}</h3><p>${rescued(p,w.id)?'💜 Uratowano:':'🔒 Oczekuje na ratunek:'} ${HEROES[i][0]} ${esc(HEROES[i][1])}</p></div></div><div class="book-grid">${unique.length?unique.map((st,j)=>`<div class="book-sticker"><span>${esc(st)}</span><small>Nr ${j+1}</small></div>`).join(''):'<p class="muted">Tu pojawią się naklejki z tej krainy.</p>'}</div></section>`}).join('');const other=[...new Set(p.stickers.filter(s=>!WORLD.some(w=>w.id===s.world)).map(s=>s.sticker))];layout(`<section class="hero"><div><div class="kicker">Twoja kolekcja</div><h1>📖 Księga Skarbów</h1><p>Każda kraina ma swój rozdział, naklejki i własnego bohatera.</p></div><div class="hero-art">📚✨</div></section><div class="stats"><div class="stat"><b>${new Set(p.stickers.map(s=>s.sticker)).size}/${STICKERS.length}</b><small>Odkryte naklejki</small></div><div class="stat"><b>${WORLD.filter(w=>rescued(p,w.id)).length}</b><small>Uratowani bohaterowie</small></div></div><h2>🏅 Odznaki umiejętności</h2>${renderSkillBadges(p)}<div class="sticker-book">${chapters}${other.length?`<section class="book-chapter"><h3>⭐ Inne przygody</h3><div class="book-grid">${other.map(st=>`<div class="book-sticker"><span>${esc(st)}</span></div>`).join('')}</div></section>`:''}</div>`)}
function renderTraining(){screen='training';const p=person(),due=Object.entries(p.wordStats).filter(([id,s])=>s.nextReviewAt<=date()).slice(0,40);layout(`<section class="panel"><div class="kicker">Tryb bez punktów</div><h1>📖 Album słówek i powtórki</h1><p>Rozgrzewka ma 10 pytań i nie daje dodatkowych minut, naklejek ani punktów do rankingu.</p><button class="button" data-action="quick">⚡ Rozgrzewka – 10 pytań</button><button class="button secondary" data-action="focus">🎯 Moja powtórka – 10 pytań</button><h2>Słówka do powtórzenia (${due.length})</h2>${due.map(([id,s])=>{const w=vocab.find(x=>x.id===id);return w?`<div class="wordstat"><span><b>${esc(w.en)}</b> – ${esc(w.pl)}<br><small class="muted">Poprawnie ${s.correct}/${s.seen}</small></span><button class="button secondary sm" data-action="speak-word" data-word="${esc(w.id)}">🔊</button></div>`:''}).join('')}<h2>Poznane słówka</h2>${Object.entries(p.wordStats).slice(0,150).map(([id,s])=>{const w=vocab.find(x=>x.id===id);return w?`<div class="wordstat"><span><b>${esc(w.en)}</b> – ${esc(w.pl)} · ${s.correct}/${s.seen}</span><button class="button secondary sm" data-action="speak-word" data-word="${esc(w.id)}">🔊</button></div>`:''}).join('')}</section>`)}
function renderParent(){screen='parent';const p=person();layout(`<section class="panel"><div class="kicker">Strefa rodzica</div><h1>⚙️ Ustawienia i bezpieczeństwo</h1><p class="muted">Dane są zapisywane lokalnie na tym urządzeniu. Aby je zabezpieczyć, pobierz kopię zapasową. Import nadpisuje obecne profile.</p><div class="actions"><button class="button" data-action="export">⬇️ Eksport kopii JSON</button><button class="button secondary" data-action="import">⬆️ Import kopii JSON</button><input type="file" accept="application/json,.json" id="import-file" class="hidden" /></div><div class="formrow" style="max-width:330px"><label for="grade-edit">Zmień poziom gracza ${esc(p.name)}</label><select id="grade-edit">${[1,2,3].map(n=>`<option value="${n}" ${p.grade===n?'selected':''}>Klasa ${n}</option>`).join('')}</select><button class="button secondary sm" data-action="grade-change">Zapisz poziom</button></div><div class="subtle"><b>Statystyki nauki</b><p>${Object.keys(p.wordStats).length} różnych słówek ćwiczonych · ${p.missions.length} ukończonych misji · ${p.points} punktów.</p><p class="small muted">Bonus +5 minut za pierwsze zaliczenie Wielkiego Sprawdzianu i uratowanie postaci. Maksymalnie raz dziennie na profil oraz raz za daną krainę, po zatwierdzeniu przez rodzica. To tylko informacja – aplikacja nie zmienia ustawień tabletu.</p></div><h2>📊 Umiejętności dziecka</h2><p><button class="button secondary" data-action="plan">🦉 Zobacz plan nauki Sówki</button></p><p><button class="button secondary" data-action="journal">🦉 Otwórz Dziennik Sówki i odznaki</button></p><p class="muted small">Wyniki są liczone z odpowiedzi zapisanych w tej aplikacji. Przy małej liczbie prób to tylko orientacyjna wskazówka, a nie ocena szkolna.</p><div class="skill-dashboard">${SKILL_META.map(meta=>{const st=reviewSummary(p).stats[meta.id],pct=st.seen?Math.round(st.correct/st.seen*100):0;return `<div class="skill-card"><div class="skill-heading"><b>${meta.emoji} ${esc(meta.label)}</b><span>${st.seen>=5?pct+'%':'Poznajemy'}</span></div><div class="progress"><span style="width:${pct}%"></span></div><small>${st.correct}/${st.seen} poprawnych odpowiedzi${st.seen<5?' · za mało danych':''}</small></div>`}).join('')}</div><div class="review-callout"><b>🔁 Do przypomnienia: ${reviewSummary(p).due} słówek</b><p>Słabsze zagadnienia gramatyczne: ${reviewSummary(p).grammarWeak}. Algorytm częściej wybiera zadania, które sprawiały trudność.</p><button class="button" data-action="focus">🎯 Moja powtórka – 10 pytań</button><p class="muted small">Powtórka nie daje dodatkowych minut ani naklejek. Nie zmienia zaliczonych krain.</p></div><h2>🦉 Korzystanie z pomocy</h2><p class="muted small">Statystyki aktualizują się po zakończeniu misji. Wyjaśnienia Sówki nie odbierają punktów.</p><div class="grammar-help-stats">${GRAMMAR.filter(t=>grammarStatus(p,t[0])!=='locked').map(t=>{const st=p.grammarStats?.[t[0]]||{};return `<div class="subtle"><b>${esc(t[1])}</b><p class="small muted">Odpowiedzi: ${st.seen||0} · Sówka: ${st.explanations||0} · Podpowiedzi: ${st.hints||0}</p></div>`}).join('')}</div><h2>📚 Program nauki – gramatyka</h2><p class="muted">Zaznacz, czego dziecko uczyło się w szkole. Statusy są zapisywane osobno dla każdego dziecka. Aktywowane tematy pojawiają się w NOWYCH misjach. Rozpoczęte misje się nie zmieniają. Pytania przygotowaliśmy dla wszystkich 25 tematów.</p><div class="grammar-grid">${[1,2,3].map(grade=>`<section class="grammar-panel"><h3>Klasa ${grade}</h3>${GRAMMAR.filter(t=>t[2]===grade).map(t=>`<label class="grammar-topic"><span>${esc(t[1])}</span><select class="grammar-select" data-topic="${t[0]}"><option value="locked" ${grammarStatus(p,t[0])==='locked'?'selected':''}>Nie uczyliśmy się</option><option value="learning" ${grammarStatus(p,t[0])==='learning'?'selected':''}>W trakcie nauki</option><option value="review" ${grammarStatus(p,t[0])==='review'?'selected':''}>Utrwalamy</option><option value="mastered" ${grammarStatus(p,t[0])==='mastered'?'selected':''}>Opanowane</option></select></label>`).join('')}</section>`).join('')}</div><button class="button" data-action="save-grammar">💾 Zapisz program nauki</button><p class="muted small">Ustawienia dotyczą tylko bieżącego profilu. Nowe ustawienia wpływają na kolejne misje, ale nie cofają zdobytych osiągnięć.</p><h2>Ustawienia rozgrywki</h2><label class="setting">Trudność <select id="difficulty-edit"><option value="easy" ${p.settings.difficulty==='easy'?'selected':''}>Łatwa</option><option value="normal" ${p.settings.difficulty==='normal'?'selected':''}>Normalna (adaptacyjna)</option><option value="challenge" ${p.settings.difficulty==='challenge'?'selected':''}>Wyzwanie</option></select></label><label class="setting"><input type="checkbox" id="large-text" ${p.settings.largeText?'checked':''}> Większe litery</label><label class="setting"><input type="checkbox" id="reduced-motion" ${p.settings.reducedMotion?'checked':''}> Mniej animacji</label><label class="setting"><input type="checkbox" id="celebrations" ${p.settings.celebrations?'checked':''}> Pochwały co 5 pytań</label><label class="setting"><input type="checkbox" id="three-choices" ${p.settings.threeChoices?'checked':''}> 3 odpowiedzi zamiast 4</label><div class="actions"><button class="button secondary" data-action="save-settings">Zapisz ustawienia</button></div><div class="subtle version-panel"><b>📦 Wersja aplikacji: v${APP_VERSION}</b><p class="small muted">Sprawdź, czy na GitHub Pages jest nowsza wersja.</p><button class="button secondary sm" data-action="check-update">🔄 Sprawdź aktualizacje</button><div id="update-status" role="status" aria-live="polite"></div></div><h3>Przywracanie ustawień</h3><p class="muted small">Przywróć domyślną trudność, wielkość tekstu, animacje i wybór odpowiedzi. Wyniki, słówka, historie i przedmioty pozostaną bez zmian.</p><button class="button secondary sm" data-action="reset-settings">↺ Przywróć ustawienia domyślne</button><h3>Usuwanie profilu</h3><button class="button danger sm" data-action="delete-profile">Usuń profil ${esc(p.name)}</button></section>`)}
function exportData(){const b=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`english-adventure-backup-${date()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200)}
async function importData(f){
 try{
  if(f.size>5000000)throw Error('Plik jest zbyt duży (limit 5 MB)');
  const raw=await f.text();if(raw.length>5000000)throw Error('Plik jest zbyt duży (limit 5 MB)');
  const candidate=validateStoredState(JSON.parse(raw));
  if(!confirm('Import zastąpi wszystkie aktualne profile i wyniki. Kontynuować?'))return;
  const previous=db,previousRecovery=storageRecovery;
  try{
   db=candidate;storageRecovery=null;migrateProfiles();save();
  }catch(e){db=previous;storageRecovery=previousRecovery;throw e}
  game=null;screen='profiles';render();notify('Kopia przywrócona');
 }catch(e){notify('Nie udało się wczytać kopii: '+e.message)}
}
async function checkUpdates(){
 const box=document.querySelector('#update-status');
 if(box)box.textContent='Sprawdzam wersję…';
 try{
  const r=await fetch('./version.json?t='+Date.now(),{cache:'no-store'});
  if(!r.ok)throw Error('Offline');
  const v=await r.json();
  if(v.version===APP_VERSION){if(box)box.textContent='✅ Masz aktualną wersję v'+APP_VERSION;return}
  if(box)box.textContent='Dostępna wersja v'+v.version+'. Odśwież aplikację po aktualizacji.';
  if('serviceWorker'in navigator){const reg=await navigator.serviceWorker.getRegistration();await reg?.update();}
  if(box){const btn=document.createElement('button');btn.className='button sm';btn.textContent='🔄 Odśwież';btn.onclick=()=>location.reload();box.append(btn);}
 }catch(e){if(box)box.textContent='Nie można sprawdzić aktualizacji. Sprawdź połączenie z internetem.'}
}
function handle(action,el){const p=person();if(action==='recovery-export'){exportRecovery();return}if(action==='recovery-import'){document.querySelector('#recovery-file')?.click();return}if(action==='recovery-reset'){resetRecovery();return}if(storageRecovery)return;if(action==='profiles'){screen='profiles';game=null;render();return}if(action==='new'){screen='new';renderNew();return}if(action==='avatar'){selectedAvatar=el.dataset.avatar;document.querySelectorAll('.avatar').forEach(b=>b.classList.toggle('selected',b.dataset.avatar===selectedAvatar));return}if(action==='create'){const name=document.querySelector('#player-name')?.value.trim(),grade=Number(document.querySelector('#player-grade')?.value);if(!name)return notify('Wpisz imię lub pseudonim');if(name.length>24)return notify('Imię jest za długie');const n={id:uuid(),name,avatar:selectedAvatar,grade,points:0,missions:[],stickers:[],rewardDays:[],wordStats:{},currentMission:null,lastReward:null,progressionVersion:2,worldProgress:{},settings:{...DEFAULT_SETTINGS},grammarPlan:{},grammarStats:{},grammarExerciseStats:{},contextStats:{},inventory:{},lootDays:[],taughtTopics:{},introducedWords:{},storyProgress:{},miniTopics:[],learningJournal:[],skillBadges:[],rewardWorlds:[],rescuedCharacters:[]};db.profiles.push(n);db.activeId=n.id;save();screen='expeditions';render();return}if(action==='choose-profile'){db.activeId=el.dataset.id;game=db.profiles.find(x=>x.id===db.activeId)?.currentMission||null;save();screen='expeditions';render();return}if(action==='home'||action==='expeditions'){game=null;screen='expeditions';render();return}if(action==='expedition'){const e=EXPEDITIONS.find(x=>x.id===el.dataset.expedition);if(!e||!expeditionReady(p,e))return;p.selectedExpedition=e.id;save();screen='home';render();return}if(action==='rank'||action==='album'||action==='parent'||action==='training'||action==='bag'||action==='journal'||action==='plan'){screen=action;game=null;render();return}if(action==='story-next'){nextStory();return}if(action==='story-word'){discoverStoryWord(el.dataset.word);return}if(action==='story-repeat-words'){const st=storyFor(p,storyWorld);st.step=1;st.page=0;save();renderStory();return}if(action==='story-replay'){openStory(el.dataset.world,true);return}if(action==='story-start-mission'){if(!learningReady(p,storyWorld)){openStory(storyWorld);return}newMission(storyWorld);return}if(action==='puzzle-open'){openPuzzle(el.dataset.kind);return}if(action==='puzzle-back'){screen='story';puzzleState=null;renderStory();return}if(action==='puzzle-cell'){puzzleCell(Number(el.dataset.i));return}if(action==='cross-select'){if(puzzleState?.kind==='cross'){puzzleState.active=el.dataset.word;puzzleState.revealed=0;puzzleState.message='';renderPuzzle()}return}if(action==='cross-check'){crossCheck(document.querySelector('#cross-answer')?.value||'');return}if(action==='puzzle-hint'){puzzleHint();return}if(action==='puzzle-item'){puzzleItem(el.dataset.item);return}if(action==='mini-lesson'){screen='plan';render();return}if(action==='recommended-lesson'||action==='lesson-topic'){startMiniLesson(el.dataset.topic);return}if(action==='intro-done'){finishIntroLesson();return}if(action==='use-item'){useItem(el.dataset.item);return}if(action==='mixed'){newMission('mixed');return}if(action==='quick'){newMission('quick');return}if(action==='focus'){newMission('focus');return}if(action==='world'){const id=el.dataset.world;if(WORLD.findIndex(w=>w.id===id)>unlocked(p))return;const expedition=EXPEDITIONS.find(e=>e.worldIds.includes(id));if(!expedition||!expeditionReady(p,expedition))return;if(!learningReady(p,id,stageFor(p,id))){openStory(id);return}newMission(id);return}if(action==='resume'){game=p.currentMission;feedback=null;wrongChoice='';sequence=[];composing='';if(!game)return notify('Nie ma zapisanej misji');const q=current();if(q?.finished){const a=game.answers[game.answers.length-1];feedback={success:a?.correct,points:a?.points,text:a?.correct?'Brawo!':'Zobacz prawidłową odpowiedź!',sticker:'🌟'}}screen='game';render();return}if(action==='leave'){persist();game=null;screen='home';render();return}if(action==='teach-word'){teachUnknownWord();return}if(action==='hint'){hint();return}if(action==='grammar-explain'){toggleGrammarExplanation();return}if(action==='speak-context'){const q=current();if(q?.type==='context-listen')speakContext(q);return}if(action==='speak'){if(current()?.topicId||current()?.contextId)return;const w=vocab.find(x=>x.id===current().wordId);if(w)speak(w);return}if(action==='speak-word'){const w=vocab.find(x=>x.id===el.dataset.word);if(w)speak(w);return}if(action==='answer'){mark(el.dataset.value);return}if(action==='check-typed'){const input=document.querySelector('#typed-word');const value=input?.value||'';if(!value.trim())return notify('Wpisz słowo, zanim sprawdzisz');mark(value);return}if(action==='word-token'){const q=current();if(!q||q.type!=='sentence-order'||q.finished)return;if(sentenceSelect(q,Number(el.dataset.i))){persist();renderGame()}return}if(action==='check-sentence'){const q=current();if(!q||q.type!=='sentence-order')return;const slots=sentenceSlots(q);if(slots.some(v=>v===null))return notify('Ułóż całe zdanie');mark(slots.map(i=>q.options[i]).join(' '));return}if(action==='letter'){const i=Number(el.dataset.i);if(sequence.includes(i))return;sequence.push(i);composing=sequence.map(i=>current().options[i]).join('');renderGame();return}if(action==='clear-letters'){if(current()?.type==='sentence-order'){clearSentenceChoices(current());persist()}else{sequence=[];composing=''}renderGame();return}if(action==='check-letters'){if(sequence.length!==current().options.length)return notify('Ułóż najpierw wszystkie litery');mark((current().fixedPrefix||'')+composing);return}if(action==='next'){if(!current().finished)return;if(game.index===game.questions.length-1){finishMission();return}game.index++;feedback=null;wrongChoice='';sequence=[];composing='';persist();renderGame();return}if(action==='check-update'){checkUpdates();return}if(action==='export'){exportData();return}if(action==='import'){document.querySelector('#import-file')?.click();return}if(action==='save-grammar'){p.grammarPlan||={};document.querySelectorAll('.grammar-select').forEach(x=>{if(GRAMMAR.some(t=>t[0]===x.dataset.topic)&&GRAMMAR_STATES.includes(x.value))p.grammarPlan[x.dataset.topic]=x.value});save();notify('Program nauki zapisany');return}if(action==='reset-settings'){if(!confirm('Przywrócić domyślne ustawienia gry? Nie usunie to postępów, ekwipunku ani wyników.'))return;p.settings={...DEFAULT_SETTINGS};save();applySettings();renderParent();notify('Ustawienia przywrócone');return}if(action==='save-settings'){p.settings={difficulty:document.querySelector('#difficulty-edit').value,largeText:document.querySelector('#large-text').checked,reducedMotion:document.querySelector('#reduced-motion').checked,celebrations:document.querySelector('#celebrations').checked,threeChoices:document.querySelector('#three-choices').checked};applySettings();save();notify('Zapisano ustawienia');return}if(action==='grade-change'){p.grade=Number(document.querySelector('#grade-edit').value);save();notify('Poziom zmieniony');return}if(action==='delete-profile'){if(!confirm(`Na pewno usunąć profil ${p.name} wraz z wynikami?`))return;db.profiles=db.profiles.filter(x=>x.id!==p.id);db.activeId=db.profiles[0]?.id||null;game=null;save();screen='profiles';render()}}
app.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(!el||el.disabled)return;handle(el.dataset.action,el)});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='typed-word'){e.preventDefault();handle('check-typed',e.target)}});
app.addEventListener('change',e=>{if(['import-file','recovery-file'].includes(e.target.id)&&e.target.files[0])importData(e.target.files[0])});
async function loadEducationalCatalog(){const [a,b,c,d,f]=await Promise.all([fetch('./content/worlds.json'),fetch('./content/grammar.json'),fetch('./content/expeditions.json'),fetch('./content/grammar-exercises.json'),fetch('./content/context-exercises.json')]);if(!a.ok||!b.ok||!c.ok||!d.ok||!f.ok)throw Error('Nie można pobrać katalogu przygody');const [worlds,topics,expeditions,grammarExamples,contextExamples]=await Promise.all([a.json(),b.json(),c.json(),d.json(),f.json()]);if(!Array.isArray(worlds)||!worlds.length||!Array.isArray(topics))throw Error('Błędny katalog nauki');const ids=new Set();for(const w of worlds){if(!w?.id||ids.has(w.id)||!w.name||!w.emoji||!w.hero?.emoji||!w.hero?.name||w.stages!==STAGES.length)throw Error('Błędna kraina');ids.add(w.id)}const keys=new Set();for(const t of topics){if(!t?.id||keys.has(t.id)||!t.name||![1,2,3].includes(t.suggestedGrade))throw Error('Błędny temat');keys.add(t.id)}if(!Array.isArray(expeditions)||!expeditions.length)throw Error('Brak wypraw');const allWorldIds=new Set(worlds.map(w=>w.id));const expeditionIds=new Set();for(const e of expeditions){if(!e?.id||expeditionIds.has(e.id)||!e.title||!Array.isArray(e.worldIds)||e.worldIds.some(id=>!allWorldIds.has(id))||!['available','coming_soon'].includes(e.status))throw Error('Nieprawidłowa wyprawa');expeditionIds.add(e.id)}if(!Array.isArray(grammarExamples.exercises))throw Error('Nieprawidłowa baza gramatyki');const knownTopics=new Set(topics.map(t=>t.id)),knownWorlds=new Set(worlds.map(w=>w.id)),exerciseIds=new Set();for(const e of grammarExamples.exercises){if(!e?.id||exerciseIds.has(e.id)||!knownTopics.has(e.topic)||!Array.isArray(e.worldIds)||e.worldIds.some(w=>!knownWorlds.has(w))||!e.correct||!Array.isArray(e.options)||e.options.length!==4||new Set(e.options).size!==4||!e.options.includes(e.correct))throw Error('Nieprawidłowe pytanie gramatyczne');exerciseIds.add(e.id)}if(!Array.isArray(contextExamples?.items))throw Error('Nieprawidłowa baza dialogów');const contextIds=new Set();for(const q of contextExamples.items){if(!q?.id||contextIds.has(q.id)||!allWorldIds.has(q.world)||![1,2,3].includes(q.grade)||!['dialogue','reading'].includes(q.kind)||!q.text||!q.prompt||!q.correct||!Array.isArray(q.options)||q.options.length!==4||!q.options.includes(q.correct)||new Set(q.options).size!==4)throw Error('Nieprawidłowe zadanie kontekstowe');contextIds.add(q.id)}CONTEXT_EXERCISES=contextExamples.items;GRAMMAR_EXERCISES=grammarExamples.exercises;EXPEDITIONS=expeditions;WORLD=worlds.map(w=>({id:w.id,name:w.name,emoji:w.emoji,desc:w.desc}));HEROES=worlds.map(w=>[w.hero.emoji,w.hero.name]);GRAMMAR=topics.map(t=>[t.id,t.name,t.suggestedGrade]);}
function validateWorldVocabulary(){for(const w of WORLD){if(vocab.filter(x=>x.world===w.id&&x.grade<=1).length<25)throw Error('Za mało słówek dla krainy '+w.name)}}
async function start(){try{await loadEducationalCatalog();load();if(storageRecovery){renderRecovery();return}const r=await fetch('./vocabulary.json');if(!r.ok)throw Error('Baza nie została pobrana');vocab=await r.json();if(!Array.isArray(vocab)||vocab.length<25)throw Error('Brak słówek');validateWorldVocabulary();upgradeSavedQuestions();if(!db.profiles.length)screen='profiles';else if(!person())db.activeId=db.profiles[0].id;screen=db.profiles.length?'expeditions':'profiles';save();render();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});}catch(e){app.innerHTML=`<div class="panel"><h1>Nie udało się wczytać gry 😕</h1><p>${esc(e.message)}</p><p>Uruchom aplikację przez GitHub Pages lub lokalny serwer HTTP. Bezpośrednie otwieranie pliku index.html może blokować odczyt danych.</p></div>`}}
start();
