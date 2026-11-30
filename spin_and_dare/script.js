// הערה: אלה מערכי דוגמה. החליפו את התוכן שלהם בשאלות ובחובות המקוריות שלכם.
// יש לשמור על שני מערכים שטוחים בלבד: truthList ו-dareList.
const truthList = [
  "מה הדבר שהכי קשה לך להודות בו בפני אנשים?",
  "איזו מחשבה עוברת לך בראש לעיתים קרובות אבל כמעט אף פעם לא נאמרת בקול?",
  "מתי בפעם האחרונה הרגשת משיכה מיידית למישהו?",
  "מה הדבר הכי נועז שעשית בעקבות רגע של אומץ?",
  "איזה סוד קטן עדיין לא סיפרת לאף אחד מהמשתתפים?"
];

const dareList = [
  "בחרו משתתף והחזיקו איתו קשר עין במשך 30 שניות בלי לצחוק.",
  "ספרו למשתתף אחר מה הרושם הראשוני שלכם ממנו.",
  "תנו למשתתף אחר לבחור לכם שיר ורקדו לצליליו במשך חצי דקה.",
  "לחצו ידיים עם משתתף אחר והמציאו לחיצת יד סודית.",
  "בחרו משתתף ואמרו לו שלוש מחמאות כנות."
];

const COLORS = ["#f05b83","#4e8cf5","#a06cf5","#20b8a9","#f3a642","#e16bc4","#8bbd52","#e06a4e","#6ec6d9","#bb8bff"];
const state = {
  players: [], current: 0, fixedCursor: 0, turnNumber: 1, mode: "turn",
  lastRoulette: null, rouletteStreak: 0, rouletteReady: false, currentCard: null, currentChoice: null,
  pendingForcedDare: false, duel: null, duelEligible: [], duelPending: false,
  selectedStartLevel: "chill", penalty: null
};

const $ = id => document.getElementById(id);
let playerCount = 4;
let selectedMode = "turn";
let touchStartX = 0;

function makePlayer(name, index, level) {
  return {
    id: index, name, color: COLORS[index % COLORS.length], level,
    truthStreak: 0, chillDareStreak: 0, skips: 0, completedDares: 0,
    duelProgress: 0, completed: { truth: { chill: [], hot: [] }, dare: { chill: [], hot: [] } },
    skipped: { truth: { chill: [], hot: [] }, dare: { chill: [], hot: [] } },
    shownCount: 0
  };
}
function unique(list){ return [...new Set(list.map(x => String(x).trim()).filter(Boolean))]; }
function renderPlayersEditor(){
  $("playerCount").textContent = playerCount;
  $("playersEditor").innerHTML = Array.from({length:playerCount},(_,i)=>`
    <label class="player-input"><i style="background:${COLORS[i%COLORS.length]}"></i>
    <input maxlength="18" data-player-name="${i}" value="${state.players[i]?.name || `שחקן ${i+1}`}" aria-label="שם שחקן ${i+1}"></label>`).join("");
}
function chooseOption(selector, attr, value){
  document.querySelectorAll(selector).forEach(el=>el.classList.toggle("selected",el.dataset[attr]===value));
}
$("countMinus").onclick=()=>{playerCount=Math.max(2,playerCount-1);renderPlayersEditor()};
$("countPlus").onclick=()=>{playerCount=Math.min(10,playerCount+1);renderPlayersEditor()};
document.querySelectorAll("[data-start-level]").forEach(b=>b.onclick=()=>{state.selectedStartLevel=b.dataset.startLevel;chooseOption(".level-option","startLevel",state.selectedStartLevel)});
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{selectedMode=b.dataset.mode;chooseOption(".mode-option","mode",selectedMode)});
renderPlayersEditor();

$("startBtn").onclick=()=>{
  const names=[...document.querySelectorAll("[data-player-name]")].map((el,i)=>el.value.trim()||`שחקן ${i+1}`);
  state.players=names.map((n,i)=>makePlayer(n,i,state.selectedStartLevel));
  state.current=0;state.fixedCursor=0;state.turnNumber=1;state.mode=selectedMode;
  state.lastRoulette=null;state.rouletteStreak=0;state.rouletteReady=false;state.currentCard=null;state.duel=null;state.duelEligible=[];state.duelPending=false;
  $("setupScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");
  renderGame();
};
$("backBtn").onclick=()=>{$("gameScreen").classList.add("hidden");$("setupScreen").classList.remove("hidden")};

function active(){return state.players[state.current]}
function renderGame(){
  const p=active();
  $("activePlayerName").textContent=p.name;
  $("activeDot").style.setProperty("--player-color",p.color);
  $("activeDot").style.background=p.color;
  $("activePlayer").style?.setProperty("--player-color",p.color);
  $("levelToggle").className=`level-toggle ${p.level}`;
  $("levelIcon").textContent=p.level==="hot"?"🔥":"🧊";
  $("levelText").textContent=p.level==="hot"?"אש":"קרח";
  $("modeBadge").textContent=state.mode==="turn"?"סדר תורות":"רולטה";
  $("turnCount").textContent=`תור ${state.turnNumber}`;
  $("playerStrip").innerHTML=state.players.map((pl,i)=>`<span class="player-chip ${i===state.current?"active":""}" style="--chip:${pl.color}">${pl.name}</span>`).join("");
  const showWheel = state.mode === "roulette" && !state.rouletteReady;
  $("rouletteArea").classList.toggle("hidden", !showWheel);
  $("choiceArea").classList.toggle("hidden", showWheel);
  const step = 360 / state.players.length;
  $("rouletteWheel").style.background = `conic-gradient(${state.players.map((pl,i)=>`${pl.color} ${i*step}deg ${(i+1)*step}deg`).join(",")})`;
  $("truthBtn").disabled=p.truthStreak>=6;
  $("truthBtn").style.opacity=p.truthStreak>=6?".35":"1";
  hidePanels();
}
function hidePanels(){
  ["cardArea","forcedDare","penaltyArea","duelArea"].forEach(id=>$(id).classList.add("hidden"));
  const showWheel = state.mode === "roulette" && !state.rouletteReady;
  $("choiceArea").classList.toggle("hidden", showWheel);
  $("rouletteArea").classList.toggle("hidden", !showWheel);
}
$("levelToggle").onclick=()=>{
  const p=active();
  p.level=p.level==="chill"?"hot":"chill";
  if(p.level==="chill")p.chillDareStreak=0;
  state.currentCard=null;
  hidePanels();
  renderGame();
  if(state.mode==="turn")$("choiceArea").classList.remove("hidden");
};
function switchMode(){
  state.mode=state.mode==="turn"?"roulette":"turn";
  state.rouletteReady=false;
  state.currentCard=null;hidePanels();renderGame();
}
$("gameScreen").addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
$("gameScreen").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchStartX;if(Math.abs(dx)>90)switchMode()},{passive:true});
$("gameScreen").addEventListener("mousedown",e=>{touchStartX=e.screenX});
$("gameScreen").addEventListener("mouseup",e=>{const dx=e.screenX-touchStartX;if(Math.abs(dx)>150)switchMode()});

function getDeck(p,type){
  const list=unique(type==="truth"?truthList:dareList);
  const completed=p.completed[type][p.level];
  const skipped=p.skipped[type][p.level];
  let pool=list.filter(q=>!completed.includes(q));
  // שאלות שדולגו נשארות זמינות; הן נבחרות אחרי שאלות שטרם הוצגו.
  const fresh=pool.filter(q=>!skipped.includes(q));
  if(fresh.length)return {pool:fresh,reset:false};
  if(pool.length)return {pool,reset:false};
  p.completed[type][p.level]=[];
  p.skipped[type][p.level]=[];
  return {pool:list,reset:true};
}
function drawQuestion(type){
  const p=active();
  if(type==="truth"&&p.truthStreak>=6){showForcedDare();return}
  const deck=getDeck(p,type);
  const question=deck.pool[Math.floor(Math.random()*deck.pool.length)];
  state.currentChoice=type;
  state.currentCard={type,question,level:p.level};
  p.shownCount++;
  $("choiceArea").classList.add("hidden");$("rouletteArea").classList.add("hidden");$("forcedDare").classList.add("hidden");
  $("cardArea").classList.remove("hidden");
  $("cardType").textContent=type==="truth"?"אמת":"חובה";
  $("cardLevel").textContent=p.level==="hot"?"🔥 אש":"🧊 קרח";
  $("questionText").textContent=question;
  $("questionCount").textContent=`קלף ${p.shownCount}`;
  $("cardArea").scrollIntoView({behavior:"smooth",block:"center"});
}
$("truthBtn").onclick=()=>drawQuestion("truth");
$("dareBtn").onclick=()=>drawQuestion("dare");
$("forceDareBtn").onclick=()=>drawQuestion("dare");
function showForcedDare(){
  $("choiceArea").classList.add("hidden");$("forcedDare").classList.remove("hidden");
}
function showChoice(){hidePanels();if(state.mode==="roulette")$("rouletteArea").classList.remove("hidden");else $("choiceArea").classList.remove("hidden")}
function finishCard(completed){
  const p=active(),c=state.currentCard;if(!c)return;
  const list=p.completed[c.type][c.level], skipped=p.skipped[c.type][c.level];
  if(completed){
    if(!list.includes(c.question))list.push(c.question);
    const si=skipped.indexOf(c.question);if(si>=0)skipped.splice(si,1);
    if(c.type==="truth")p.truthStreak++;
    else {
      p.truthStreak=0;
      if(c.level==="chill")p.chillDareStreak++;
      else p.chillDareStreak=0;
      p.completedDares++;p.duelProgress++;
      checkDuelEligibility(p);
    }
  }else{
    if(!skipped.includes(c.question))skipped.push(c.question);
    p.skips++;p.truthStreak=0;
    if(c.type==="dare")p.chillDareStreak=0;
  }
  state.currentCard=null;
  if(!completed&&p.skips>=3){p.skips=0;showPenalty();return}
  if(completed&&c.type==="truth"&&p.truthStreak>=6){showForcedDare();return}
  if(completed&&c.type==="dare"&&c.level==="chill"&&p.chillDareStreak===10){
    p.chillDareStreak=0;
    showHotOffer();return;
  }
  if(state.duelPending){startDuel();return}
  nextTurn();
}
$("completeBtn").onclick=()=>finishCard(true);
$("skipBtn").onclick=()=>finishCard(false);

function showHotOffer(){
  $("modalTitle").textContent="🔥 הגיע הזמן להגביר את האש!";
  $("modalBody").innerHTML=`השלמת 10 חובות ברצף במצב קרח. רוצה לעבור עכשיו למצב אש?`;
  $("modal").classList.remove("hidden");
  const old=$("modalBody").querySelector(".offer-actions");if(old)old.remove();
  const actions=document.createElement("div");actions.className="offer-actions card-actions";
  actions.innerHTML='<button class="secondary-btn" id="stayChill">נשאר/ת בקרח</button><button class="primary-btn" id="acceptHot">עובר/ת לאש 🔥</button>';
  $("modalBody").appendChild(actions);
  $("acceptHot").onclick=()=>{active().level="hot";closeModal();renderGame();nextTurn()};
  $("stayChill").onclick=()=>{closeModal();nextTurn()};
}
function showPenalty(){
  const p=active(),deck=unique(dareList),q=deck[Math.floor(Math.random()*deck.length)];
  state.penalty={question:q};
  $("choiceArea").classList.add("hidden");$("rouletteArea").classList.add("hidden");
  $("penaltyText").textContent=q;$("penaltyArea").classList.remove("hidden");
}
function closePenalty(){state.penalty=null;$("penaltyArea").classList.add("hidden");if(state.duelPending)startDuel();else nextTurn()}
$("penaltyDoneBtn").onclick=closePenalty;
$("penaltySkipBtn").onclick=closePenalty;

function checkDuelEligibility(p){
  if(p.duelProgress>=4&&!state.duelEligible.includes(p.id)){
    state.duelEligible.push(p.id);
    if(state.duelEligible.length>=2)state.duelPending=true;
  }
}
function startDuel(){
  state.duelPending=false;
  const eligible=state.duelEligible.filter(id=>state.players[id]);
  if(eligible.length<2){nextTurn();return}
  // הדו-קרב הוא תמיד בין שני השחקנים שהשלימו את הסף ראשונים.
  const ids=eligible.slice(0,2),a=state.players[ids[0]],b=state.players[ids[1]];
  state.duelEligible=state.duelEligible.filter(id=>!ids.includes(id));
  a.duelProgress=0;b.duelProgress=0;
  const pool=unique(dareList),task=pool[Math.floor(Math.random()*pool.length)];
  state.duel={ids,task};
  hidePanels();$("choiceArea").classList.add("hidden");$("rouletteArea").classList.add("hidden");
  $("duelNames").innerHTML=ids.map(id=>`<span class="duel-name">${state.players[id].name}</span>`).join("");
  $("duelTask").textContent=task;
  $("duelWinnerButtons").innerHTML=ids.map(id=>`<button class="primary-btn" data-winner="${id}">${state.players[id].name} ניצח/ה</button>`).join("");
  $("duelWinnerButtons").querySelectorAll("[data-winner]").forEach(btn=>btn.onclick=()=>declareWinner(Number(btn.dataset.winner)));
  $("duelArea").classList.remove("hidden");
}
function declareWinner(winnerId){
  state.duel.winner=winnerId;
  $("championName").textContent=state.players[winnerId].name;
  $("duelArea").classList.add("hidden");$("championOverlay").classList.remove("hidden");
}
$("finishDuelBtn").onclick=()=>{
  $("championOverlay").classList.add("hidden");
  state.duel=null;
  nextTurn();
};

function nextTurn(){
  state.rouletteReady=false;
  if(state.mode==="turn"){
    // הסמן של סדר התורות נשמר גם כשעוברים זמנית לרולטה.
    state.fixedCursor=(state.fixedCursor+1)%state.players.length;
    state.current=state.fixedCursor;
  }
  // ברולטה לא בוחרים אוטומטית: מציגים את הגלגל וממתינים ללחיצה על SPIN.
  state.turnNumber++;
  renderGame();
}
$("spinBtn").onclick=()=>{
  const wheel=$("rouletteWheel");
  const n=state.players.length;
  let choices=state.players.map((_,i)=>i);
  if(state.rouletteStreak>=2)choices=choices.filter(i=>i!==state.lastRoulette);
  const pick=choices[Math.floor(Math.random()*choices.length)];
  const degrees=1440+(360/n)*pick+(360/n/2);
  wheel.style.transform=`rotate(${degrees}deg)`;
  $("spinBtn").disabled=true;
  setTimeout(()=>{
    if(pick===state.lastRoulette)state.rouletteStreak++;else state.rouletteStreak=1;
    state.lastRoulette=pick;state.current=pick;state.rouletteReady=true;
    $("spinBtn").disabled=false;renderGame();
  },3050);
};

function closeModal(){$("modal").classList.add("hidden")}
$("closeModal").onclick=closeModal;
$("instructionsBtn").onclick=()=>{
  $("modalTitle").textContent="איך משחקים?";
  $("modalBody").innerHTML=`<ul>
  <li>כל שחקן בוחר אמת או חובה בתורו.</li>
  <li>אפשר לעבור בין מצב קרח 🧊 למצב אש 🔥 בכל שלב, גם באמצע תור. החלפת מצב מבטלת את הקלף הנוכחי ומחזירה לבחירה.</li>
  <li>10 חובות רצופות שבוצעו בקרח מציגות הצעה לעבור לאש. זו הצעה בלבד – המעבר זמין תמיד.</li>
  <li>קלף שהושלם לא יחזור לאותו שחקן עד שכל המאגר שלו נוצל. קלף שדולג נשאר זמין להמשך.</li>
  <li>אחרי שלושה דילוגים מופיע אתגר קנס. אפשר לבצע או לסרב; מונה הדילוגים מתאפס בכל מקרה.</li>
  <li>ארבע חובות מוצלחות לכל אחד משני שחקנים מפעילות דו־קרב חובה ביניהם.</li>
  <li>החלקה ימינה או שמאלה מחליפה בין סדר תורות לרולטה. ברולטה אותו שחקן לא ייבחר שלוש פעמים ברצף.</li></ul>`;
  $("modal").classList.remove("hidden");
};
renderPlayersEditor();
