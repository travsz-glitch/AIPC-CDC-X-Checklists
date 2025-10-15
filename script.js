// AIPC Assessment 5 Checklist - GitHub Pages package
const SECTIONS = {
  "Section 1: Conditioning": [
    "1.1 – 50 words",
    "1.2 – 50 words",
    "1.3 – 5x matching",
    "1.4 – 100 words",
    "1.5 – 20 words",
    "1.6 – 50 words",
    "1.7 – a) 5x matching, b) 120 words, c) 150 words",
    "1.8 – 50 words",
    "1.9 – a) 20 words, b) 20 words, c) 20 words",
    "1.10 – a) 10 words, b) 20 words, c) 20 words",
    "1.11 – 4x matching",
    "1.12 – a) 50 words, b) 20 words",
    "1.13 – 70 words",
    "1.14 – 20 words",
    "1.15 – 50 words",
    "1.16 – 12 words",
    "1.17 – 150 words",
    "1.18 – a) 1x MC, b) 40 words, c) 50 words",
    "1.19 – a) 30 words, b) 50 words, c) 50 words"
  ],
  "Section 2: Social Learning Theories": [
    "2.1 – 50 words",
    "2.2 – 20 words",
    "2.3 – 4x matching",
    "2.4 – 3x matching",
    "2.5 – 50 words",
    "2.6 – a) 70 words, b) 70 words",
    "2.7 – 50 words",
    "2.8 – a) 100 words, b) 70 words",
    "2.9 – a) 5 words, b) 100 words",
    "2.10 – a) 1x MC, b) 30 words",
    "2.11 – 50 words",
    "2.12 – a) 50 words, b) 15 words, c) 50 words",
    "2.13 – a) 30 words, b) 50 words, c) 75 words, d) 50 words, e) 100 words",
    "2.14 – 20 words, b) 70 words",
    "2.15 – 3x matching",
    "2.16 – a) 50 words, b) 50 words, c) 50 words"
  ],
  "Section 3: Behaviour Change Programs": [
    "3.1 – 50 words",
    "3.2 – 100 words",
    "3.3 – 50 words",
    "3.4 – a) 70 words, b) 50 words, c) 50 words, d) 50 words",
    "3.5 – 50 words",
    "3.6 – 100 words",
    "3.7 – 50 words",
    "3.8 – a) 20 words, b) 30 words, c) 30 words, d) 50 words, e) 30 words",
    "3.9 – a) 20 words, b) 50 words, c) 50 words, d) 150 words",
    "3.10 – a) 30 words, b) 50 words, c) 70 words, d) 70 words"
  ],
  "Section 4: Research Learning Theories": [
    "4.1 – 10 words",
    "4.2 – 10 words",
    "4.3 – 30 words",
    "4.4 – 40 words",
    "4.5 – a) 50 words, b) 60 words, c) 50 words",
    "4.6 – a) 1x MC, b) 50 words, c) 100 words, d) 50 words",
    "4.7 – a) 70 words, b) 30 words",
    "4.8 – 100 words",
    "4.9 – 200 words"
  ]
};

const STORAGE_KEY = "aipc-checklist-v1";

// motivational quotes pool
const QUOTES = [
  "Every step forward counts.",
  "Progress, not perfection.",
  "Small wins build big change.",
  "You're stronger than you think.",
  "Keep going — you're doing great!",
  "One task at a time, one victory at a time.",
  "Confidence grows with momentum.",
  "You showed up — that's powerful."
];

// build UI
const app = document.getElementById('app');

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    return {};
  }
}
function saveState(state){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

function createSections(){
  Object.entries(SECTIONS).forEach(([section, items])=>{
    const sec = document.createElement('section');
    sec.className = 'section';
    const h = document.createElement('h2');
    h.innerHTML = `<span>${section}</span><span class="count" aria-hidden></span>`;
    sec.appendChild(h);

    const ul = document.createElement('ul');
    ul.className = 'items';
    items.forEach(item=>{
      const key = `${section}:::${item}`;
      const li = document.createElement('li');
      li.className = 'item';
      if(state[key]) li.classList.add('completed');

      const cb = document.createElement('button');
      cb.className = 'checkbox' + (state[key] ? ' checked' : '');
      cb.setAttribute('aria-pressed', state[key] ? 'true' : 'false');
      cb.addEventListener('click', ()=>{
        state[key] = !state[key];
        saveState(state);
        cb.classList.toggle('checked');
        li.classList.toggle('completed');

        if(state[key]){
          // show toast + speak
          showToast(item, section);
        }
      });

      const span = document.createElement('div');
      span.className = 'item-text';
      span.textContent = item;

      li.appendChild(cb);
      li.appendChild(span);
      ul.appendChild(li);
    });

    sec.appendChild(ul);
    app.appendChild(sec);
  });
}

function getRandomQuote(){
  return QUOTES[Math.floor(Math.random()*QUOTES.length)];
}

// toast creation with confetti
function showToast(item, section){
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  // emoji
  const emoji = document.createElement('div');
  emoji.className = 'emoji';
  emoji.textContent = '🎉';
  // content
  const content = document.createElement('div');
  content.className = 'content';
  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = `Nice work — ${item}`;
  const quote = document.createElement('div');
  quote.className = 'quote';
  const q = getRandomQuote();
  quote.textContent = q;

  content.appendChild(title);
  content.appendChild(quote);
  toast.appendChild(emoji);
  toast.appendChild(content);
  container.appendChild(toast);

  // create confetti pieces
  createConfettiForToast(toast);

  // speak
  speakCongrats(item, section, q);

  // auto-remove after 4.2s
  setTimeout(()=>{
    toast.style.transition = 'opacity .45s, transform .45s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(14px) scale(.98)';
    setTimeout(()=> toast.remove(), 500);
  },4200);
}

// simple confetti generator inside toast
function createConfettiForToast(toast){
  const colors = ['#0b69ff','#00c2ff','#ffd166','#ff6b6b','#7bf1a8','#b28cff'];
  const rect = toast.getBoundingClientRect();
  const count = 12;
  for(let i=0;i<count;i++){
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = (20 + Math.random()*(rect.width-40)) + 'px';
    c.style.top = '-6px';
    c.style.background = colors[Math.floor(Math.random()*colors.length)];
    c.style.transform = `translateY(-6px) rotate(${Math.random()*360}deg)`;
    // random delay
    c.style.animationDelay = (Math.random()*200)+'ms';
    toast.appendChild(c);
    // remove after animation
    setTimeout(()=> c.remove(), 900);
  }
}

// speak with motivational-coach style
function speakCongrats(item, section, quote){
  try{
    const msg = `Congratulations! You completed ${item} in ${section}. ${quote}`;
    const u = new SpeechSynthesisUtterance(msg);
    // attempt to pick a confident voice; prefer English voices
    const voices = speechSynthesis.getVoices();
    // select a voice that looks like a friendly male/female motivational coach if available
    let chosen = voices.find(v => /en.*(GB|US|AU)/i.test(v.lang) && /male|simon|matt|alloy|daniel/i.test(v.name)) ||
                 voices.find(v => /en.*(GB|US|AU)/i.test(v.lang) && /google|matthew|alloy/i.test(v.name)) ||
                 voices.find(v => /en.*(GB|US|AU)/i.test(v.lang));
    if(chosen) u.voice = chosen;
    u.rate = 1.05;
    u.pitch = 1.03;
    u.volume = 1;
    speechSynthesis.cancel(); // stop existing
    speechSynthesis.speak(u);
  }catch(e){
    console.warn("Speech failed", e);
  }
}

// initialize
createSections();
