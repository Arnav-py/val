const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const exitBtn = document.getElementById("exit");
const buttons = document.getElementById("buttons");
const title = document.getElementById("title");
const text = document.getElementById("text");
const extras = document.getElementById("extras");
const counter = document.getElementById("counter");
const card = document.getElementById("card");
const darkScreen = document.getElementById("darkScreen");
const finalText = document.getElementById("finalText");

/* --------- NO BUTTON --------- */
function moveNoButton() {
  const x = Math.random() * 120 - 60;
  const y = Math.random() * 40 - 20;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.blur();
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);
noBtn.addEventListener("touchstart", e => {
  e.preventDefault();
  moveNoButton();
});

/* --------- YES CLICK --------- */
yesBtn.addEventListener("click", async () => {
  buttons.style.display = "none";

  // Step 1: Cute messages
  title.innerText = "Okay 💖";
  text.innerHTML = `
    <strong class="glow-text">YOU ARE MY VALENTINE</strong><br>
    <span class="soft-text">and I’m not taking that back.</span>
  `;

  await sleep(1400);
  text.innerHTML = `<span class="soft-text">This wasn’t random.</span>`;
  await sleep(1200);
  text.innerHTML = `<span class="soft-text">This was always you.</span>`;

  extras.classList.remove("hidden");

  // Step 2: Animate counter from 1 → 200
  await animateCounter();

  // Step 3: Show exit button
  exitBtn.style.display = "block";
});

/* --------- COUNTER FUNCTION --------- */
async function animateCounter() {
  let value = 1;
  counter.innerText = `❤️ Reasons I love you: ${value}`;

  while (value < 200) {
    // Slow → Medium → Fast
    let delay;
    if (value < 20) delay = 200;
    else if (value < 50) delay = 100;
    else if (value < 100) delay = 50;
    else delay = 20;

    await sleep(delay);
    value++;
    counter.innerText = `❤️ Reasons I love you: ${value}`;
  }

  // After reaching ~200, show infinity
  await sleep(300);
  counter.innerText = `❤️ Reasons I love you: ∞`;
}

/* --------- EXIT BUTTON CLICK --------- */
exitBtn.addEventListener("click", () => {
  card.classList.add("hide");

  setTimeout(() => {
    darkScreen.classList.add("show");
    spawnMessages();
  }, 700);

  setTimeout(() => {
    finalText.innerHTML = `
      <div class="final-glow">YOU ARE MY VALENTINE 💘</div>
      <div class="final-soft">
        Not just today.<br>
        Not just here.<br>
        always.
      </div>
    `;
  }, 1000);
});

/* --------- FLOATING DARK MESSAGES --------- */
const messages = [
  "You feel like home",
  "My favorite person",
  "Always you",
  "Cuttiieee",
  "My person",
  "Prinncceeessssss",
  "You & me",
  "Soft love, Hard Sex",
  "Safe place"
];

function spawnMessages() {
  let count = 0;
  const interval = setInterval(() => {
    if (count > 25) {
      clearInterval(interval);
      return;
    }

    const msg = document.createElement("div");
    msg.className = "floating-text";
    msg.innerText = messages[Math.floor(Math.random() * messages.length)];

    msg.style.left = Math.random() * 80 + "vw";
    msg.style.top = Math.random() * 80 + "vh";

    darkScreen.appendChild(msg);

    setTimeout(() => msg.remove(), 5000);
    count++;
  }, 250);
}

/* --------- HELPER --------- */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}