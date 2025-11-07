// 1-bosqich: click + audio + coin rain + progress + level + simple save + upgrades + auto-clicker + achievements

// ---- Konfiguratsiya ----
const COINS_PER_CLICK = 100;    // har bosishda qancha qo'shiladi
const GOAL = 1000;              // level up uchun kerak bo'ladigan miqdor
const FALL_PER_CLICK = 3;       // har bosishda nechta tanga tushadi

// levellar bilan bog'liq fonlar
const LEVELS = [
  {name: "1", bg: "linear-gradient(135deg,#00c6ff,#0072ff)"},
  {name: "2", bg: "linear-gradient(135deg,#f7971e,#ffd200)"},
  {name: "3", bg: "linear-gradient(135deg,#8e2de2,#4a00e0)"},
  {name: "4", bg: "linear-gradient(135deg,#43cea2,#185a9d)"},
  {name: "5", bg: "linear-gradient(135deg,#ff512f,#dd2476)"}
];

// ---- DOM ----
const counterEl = document.getElementById("counter");
const mainCoin = document.getElementById("mainCoin");
const miniCoin = document.getElementById("miniCoin");
const coinRain = document.getElementById("coinRain");
const resetBtn = document.getElementById("resetBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const levelEl = document.getElementById("level");

// ---- State ----
let total = Number(localStorage.getItem("hc_total")) || 0;
let level = Number(localStorage.getItem("hc_level")) || 1;

// ---- Auto-clicker state ----
let autoClickEnabled = false;  
let autoClickInterval = null;

// ---- initialize UI ----
updateUI();

// ---- Audio ----
const clickAudio = new Audio('sonic-ring-sound.mp3');   // tangani bosganda
const levelUpAudio = new Audio('level-up-sound.mp3');   // level up bo'lganda

// ---- Main click handler ----
mainCoin.addEventListener("click", onClick);
resetBtn.addEventListener("click", onReset);

function onClick(){
  total += COINS_PER_CLICK;
  saveState();

  // coin sound
  clickAudio.currentTime = 0;
  clickAudio.play();

  // main coin spin
  mainCoin.classList.add("spin");
  setTimeout(()=> mainCoin.classList.remove("spin"), 560);

  // mini coin shot
  miniCoin.classList.add("shot");
  setTimeout(()=> miniCoin.classList.remove("shot"), 420);

  // counter bounce
  counterEl.classList.add("pop");
  setTimeout(()=> counterEl.classList.remove("pop"), 220);

  // coin rain
  for(let i=0;i<FALL_PER_CLICK;i++) createFallingCoin();

  // level & progress update
  handleProgress();
  updateUI();
}

// ---- create falling coin element ----
function createFallingCoin(){
  const img = document.createElement("img");
  img.src = "tanga.png";
  img.className = "falling-coin";
  const left = Math.random() * 85 + 5;
  img.style.left = left + "vw";
  const dur = (Math.random() * 1.4 + 1.2).toFixed(2);
  img.style.animationDuration = dur + "s";
  const scale = (Math.random() * 0.6 + 0.8).toFixed(2);
  img.style.transform = `scale(${scale})`;
  coinRain.appendChild(img);
  setTimeout(()=> img.remove(), (parseFloat(dur) + 0.35) * 1000);
}

// ---- progress & level logic ----
function handleProgress(){
  const levelGoal = GOAL;
  const within = total % levelGoal;
  if (within === 0 && total !== 0){
    level++;
    saveState();
    sparkleLevelUp();
  }
}

// ---- level up visual ----
function sparkleLevelUp(){
  updateBackground();                
  levelEl.classList.add("pulse");    
  setTimeout(()=> levelEl.classList.remove("pulse"), 900);

  // level up ovoz
  levelUpAudio.currentTime = 0;
  levelUpAudio.play();
}

// ---- update UI display ----
function updateUI(){
  counterEl.textContent = total;
  levelEl.textContent = level;
  updateBackground();
  const levelGoal = GOAL;
  const within = total % levelGoal;
  const percent = Math.min(100, (within / levelGoal) * 100);
  progressFill.style.width = percent + "%";
  progressText.textContent = `${within} / ${levelGoal}`;
}

// ---- update background ----
function updateBackground(){
  const idx = (level - 1) % LEVELS.length;
  document.body.style.background = LEVELS[idx].bg;
}

// ---- reset ----
function onReset(){
  total = 0;
  level = 1;
  saveState();
  updateUI();
  stopAutoClick();
}

// ---- save state ----
function saveState(){
  localStorage.setItem("hc_total", total);
  localStorage.setItem("hc_level", level);
}

// ---- Auto-clicker functions ----
function startAutoClick(interval=1000){
  if(autoClickEnabled) return;
  autoClickEnabled = true;
  autoClickInterval = setInterval(()=> onClick(), interval);
}

function stopAutoClick(){
  if(autoClickInterval) clearInterval(autoClickInterval);
  autoClickEnabled = false;
}
