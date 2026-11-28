const steps = [
  { title: "Нажми на кнопку 👇", sub: "У меня для тебя кое-что есть", btn: "🌷" },
  { title: "Ты любима 💗", sub: "Всегда, без всяких поводов", btn: "🌸" },
  { title: "Ты ценна ✨", sub: "Больше, чем можно сказать словами", btn: "💐" },
  { title: "Ты незаменима 🫶", sub: "Таких, как ты, больше нет", btn: "💌" },
  { title: "Люблю тебя, бабуля! 💖", sub: "Просто так. Потому что ты у меня есть", btn: "🌷" },
];

const gifs = document.querySelectorAll(".gif");
const dots = document.querySelectorAll(".dot");
const card = document.querySelector(".card");
const msg = document.getElementById("message");
const sub = document.getElementById("sub");
const btn = document.getElementById("btn");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let step = 0;

function retrigger(el) {
  el.classList.remove("swap");
  void el.offsetWidth;
  el.classList.add("swap");
}

function show(i) {
  const s = steps[i];
  msg.textContent = s.title;
  sub.textContent = s.sub;
  btn.textContent = s.btn;
  btn.setAttribute("aria-label", i === steps.length - 1 ? "Сначала" : "Дальше");
  retrigger(msg);
  retrigger(sub);
  gifs.forEach((g, n) => g.classList.toggle("is-shown", n === i));
  dots.forEach((d, n) => d.classList.toggle("is-on", n <= i));
  card.classList.toggle("is-final", i === steps.length - 1);
}

function burst(x, y, count) {
  if (reduced) return;
  const icons = ["💗", "🌸", "✨", "💖", "🌷"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "burst";
    el.textContent = icons[i % icons.length];
    const a = Math.random() * Math.PI * 2;
    const r = 60 + Math.random() * 90;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--x", Math.cos(a) * r + "px");
    el.style.setProperty("--y", Math.sin(a) * r + "px");
    el.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

btn.addEventListener("click", (e) => {
  step = (step + 1) % steps.length;
  show(step);
  const rect = btn.getBoundingClientRect();
  const x = e.clientX || rect.left + rect.width / 2;
  const y = e.clientY || rect.top + rect.height / 2;
  burst(x, y, step === steps.length - 1 ? 24 : 10);
  if (navigator.vibrate) navigator.vibrate(step === steps.length - 1 ? [30, 40, 30] : 15);
});

// hearts and petals drifting up in the background
const sky = document.querySelector(".sky");
function drift() {
  if (document.hidden) return;
  const el = document.createElement("span");
  el.className = "float";
  el.textContent = ["💗", "🌸", "🤍", "🌷", "💕"][Math.floor(Math.random() * 5)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.setProperty("--s", 14 + Math.random() * 16 + "px");
  el.style.setProperty("--d", 7 + Math.random() * 6 + "s");
  el.style.setProperty("--x", Math.random() * 80 - 40 + "px");
  el.style.setProperty("--r", Math.random() * 360 - 180 + "deg");
  sky.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}
if (!reduced) setInterval(drift, 900);
