let score = 0;
let cps = 0;
let is6 = true;
let overdrive = false;

const items = {
  cursor: { cost: 15, power: 1 },
  factory: { cost: 100, power: 8 },
  assistant: { cost: 500, power: 25 }
};

function showTab(id) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.getElementById('click-canvas').addEventListener('mousedown', (e) => {
  let inc = overdrive ? 10 : 1;
  score += inc;

  const hL = document.getElementById('hand-left');
  const hR = document.getElementById('hand-right');

  if (is6) {
    hL.style.transform = "translateY(-50px)";
    hR.style.transform = "translateY(50px)";
  } else {
    hL.style.transform = "translateY(50px)";
    hR.style.transform = "translateY(-50px)";
  }
  is6 = !is6;
  
  updateUI();
});

function buyItem(id, power) {
  if (score >= items[id].cost) {
    score -= items[id].cost;
    cps += power;
    items[id].cost = Math.floor(items[id].cost * 1.3);
    updateUI();
  }
}

function triggerOverdrive() {
  if (score >= 1000 && !overdrive) {
    score -= 1000;
    overdrive = true;
    document.body.style.animation = "shake 0.1s infinite";
    setTimeout(() => {
      overdrive = false;
      document.body.style.animation = "";
      updateUI();
    }, 7000);
  }
}

function updateUI() {
  const scoreEl = document.getElementById('score-val');
  const cpsEl = document.getElementById('cps-val');
  const shopBalEl = document.getElementById('shop-balance');
  const progEl = document.getElementById('progress-bar');

  if (scoreEl) scoreEl.innerText = Math.floor(score).toLocaleString();
  if (cpsEl) cpsEl.innerText = cps.toLocaleString();
  if (shopBalEl) shopBalEl.innerText = Math.floor(score).toLocaleString();

  for (let key in items) {
    const costEl = document.getElementById('c-' + key);
    const btnEl = document.getElementById('btn-' + key);
    if (costEl) costEl.innerText = items[key].cost;
    if (btnEl) btnEl.disabled = score < items[key].cost;
  }

  if (progEl) {
    let prog = Math.min((score / 15000) * 100, 100);
    progEl.style.width = prog + "%";
  }
}

setInterval(() => {
  score += cps;
  updateUI();
}, 1000);

window.onkeydown = (e) => {
  if (e.key === 'Shift') { score += 1000; updateUI(); }
  if (e.key === 'Enter') { cps += 100; updateUI(); }
};