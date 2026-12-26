/* Zad — loyalty programme page for a fictional coffee roastery.
   The member, the points, the rewards and the history are all invented. */

const START_POINTS = 1840;
const TIERS = [
  { name: "Bronze", at: 0 },
  { name: "Silver", at: 1000 },
  { name: "Gold", at: 2500 },
  { name: "Reserve", at: 6000 }
];

const REWARDS = [
  { id: "r1", name: "Free filter coffee", cost: 150, note: "Any single filter, any size.", icon: "☕" },
  { id: "r2", name: "250 g house blend", cost: 400, note: "The everyday blend, whole bean or ground.", icon: "◍" },
  { id: "r3", name: "Brew class for two", cost: 900, note: "Saturday morning, two hours, at the roastery.", icon: "◇" },
  { id: "r4", name: "1 kg single origin", cost: 1200, note: "One bag from the current lot, your pick.", icon: "◈" },
  { id: "r5", name: "Monthly subscription, one month", cost: 2000, note: "Two bags delivered, one month only.", icon: "▣" },
  { id: "r6", name: "Cupping table for four", cost: 3200, note: "A guided tasting for four, weekday evening.", icon: "◉" }
];

const SEED_ACTIVITY = [
  { when: "24 Dec", what: "Order #4821, in the shop", delta: 62 },
  { when: "19 Dec", what: "Redeemed a free filter coffee", delta: -150 },
  { when: "16 Dec", what: "Order #4788, online", delta: 96 },
  { when: "11 Dec", what: "Friend joined with your code", delta: 50 },
  { when: "6 Dec", what: "Order #4712, in the shop", delta: 48 }
];

const state = {
  points: START_POINTS,
  activity: SEED_ACTIVITY.slice(),
  pending: null,
  affordableOnly: false
};

const pointsOut = document.getElementById("pointsOut");
const tierLabel = document.getElementById("tierLabel");
const progressFill = document.getElementById("progressFill");
const progressNote = document.getElementById("progressNote");
const rewardGrid = document.getElementById("rewardGrid");
const feed = document.getElementById("feed");
const toast = document.getElementById("toast");
const affordableOnly = document.getElementById("affordableOnly");

const money = n => new Intl.NumberFormat("en-EG").format(n);

/* ---------- tiers ---------- */

function tierFor(points) {
  let current = TIERS[0];
  TIERS.forEach(t => { if (points >= t.at) current = t; });
  return current;
}

function nextTier(points) {
  return TIERS.find(t => t.at > points) || null;
}

function renderMember() {
  const tier = tierFor(state.points);
  const next = nextTier(state.points);
  tierLabel.textContent = tier.name;
  pointsOut.textContent = money(state.points);

  if (next) {
    const floor = tier.at;
    const span = next.at - floor;
    const done = state.points - floor;
    const pct = Math.max(4, Math.min(100, Math.round((done / span) * 100)));
    progressFill.style.width = pct + "%";
    progressNote.textContent = money(next.at - state.points) + " points to " + next.name;
  } else {
    progressFill.style.width = "100%";
    progressNote.textContent = "You are in the top tier.";
  }
}

/* ---------- rewards ---------- */

function renderRewards() {
  rewardGrid.innerHTML = "";
  REWARDS
    .filter(r => !state.affordableOnly || r.cost <= state.points)
    .forEach(r => {
      const affordable = r.cost <= state.points;
      const card = document.createElement("article");
      card.className = "reward" + (affordable ? "" : " is-locked");
      card.innerHTML =
        '<div class="reward-top">' +
          '<span class="reward-icon" aria-hidden="true">' + r.icon + "</span>" +
          "<h3>" + r.name + "</h3>" +
        "</div>" +
        "<p>" + r.note + "</p>" +
        '<p class="reward-cost">' + money(r.cost) + ' <span>points</span></p>' +
        '<button class="btn ' + (affordable ? "btn-solid" : "btn-ghost") + ' btn-block" type="button">' +
          (affordable ? "Redeem" : money(r.cost - state.points) + " more needed") +
        "</button>";
      const btn = card.querySelector("button");
      btn.disabled = !affordable;
      btn.addEventListener("click", () => askRedeem(r));
      rewardGrid.appendChild(card);
    });

  if (!rewardGrid.children.length) {
    const p = document.createElement("p");
    p.className = "fine";
    p.textContent = "Nothing fits your balance yet. Uncheck the filter to see the full list.";
    rewardGrid.appendChild(p);
  }
}

/* ---------- activity ---------- */

function renderFeed() {
  feed.innerHTML = "";
  state.activity.forEach(a => {
    const li = document.createElement("li");
    const cls = a.delta >= 0 ? "up" : "down";
    const sign = a.delta >= 0 ? "+" : "−";
    li.innerHTML =
      "<div><strong>" + a.what + '</strong><p class="when">' + a.when + "</p></div>" +
      '<span class="delta ' + cls + '">' + sign + money(Math.abs(a.delta)) + "</span>";
    feed.appendChild(li);
  });
}

/* ---------- redemption ---------- */

const redeemModal = document.getElementById("redeemModal");
const redeemLine = document.getElementById("redeemLine");
const redeemCost = document.getElementById("redeemCost");
const redeemAfter = document.getElementById("redeemAfter");
const confirmRedeem = document.getElementById("confirmRedeem");

function askRedeem(reward) {
  state.pending = reward;
  redeemLine.textContent = reward.name + " — " + reward.note;
  redeemCost.textContent = money(reward.cost) + " points";
  redeemAfter.textContent = money(state.points - reward.cost) + " points";
  redeemModal.hidden = false;
}

confirmRedeem.addEventListener("click", () => {
  const r = state.pending;
  if (!r) return;
  if (r.cost > state.points) {
    showToast("Not enough points for that one.");
    redeemModal.hidden = true;
    return;
  }
  state.points -= r.cost;
  state.activity.unshift({ when: "Today", what: "Redeemed " + r.name.toLowerCase(), delta: -r.cost });
  state.pending = null;
  redeemModal.hidden = true;
  renderMember();
  renderRewards();
  renderFeed();
  showToast("Redeemed: " + r.name + ". Show the code at the counter.");
});

document.querySelector("[data-close-redeem]").addEventListener("click", () => {
  state.pending = null;
  redeemModal.hidden = true;
});

redeemModal.addEventListener("click", e => {
  if (e.target === redeemModal) { state.pending = null; redeemModal.hidden = true; }
});

/* ---------- toast ---------- */

let toastTimer = null;
function showToast(text) {
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}

/* ---------- referral ---------- */

document.getElementById("copyRef").addEventListener("click", async () => {
  const code = document.getElementById("refCode").textContent.trim();
  const note = document.getElementById("copyNote");
  try {
    await navigator.clipboard.writeText(code);
    note.textContent = "Copied. A friend gets 100 points, you get 50 when they order.";
  } catch (err) {
    note.textContent = "Copy did not work in this browser. The code is " + code + ".";
  }
});

affordableOnly.addEventListener("change", () => {
  state.affordableOnly = affordableOnly.checked;
  renderRewards();
});

/* ---------- boot ---------- */

renderMember();
renderRewards();
renderFeed();
