
let pets = {};

async function loadPets() {
  let res = await fetch("./info.json");
  let data = await res.json();

  data.forEach(p => {
    pets[p.name] = p;
  });

  fillDropdowns();
  updatePreview("your");
  updatePreview("their");
}

function fillDropdowns() {
  ["yourPet", "theirPet"].forEach(id => {
    let sel = document.getElementById(id);
    sel.innerHTML = `<option value="">Select Pet</option>`;

    for (let name in pets) {
      let opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      sel.appendChild(opt);
    }
  });
}

function getValue(side) {
  let petName = document.getElementById(side + "Pet").value;
  if (!petName) return 0;

  let pet = pets[petName];

  let form = document.querySelector(`input[name="${side}Form"]:checked`).value;

  // Mega override
  if (form === "mega") return pet.mega;

  // Neon override
  if (form === "neon") return pet.neon;

  let ride = document.getElementById(side + "Ride").checked;
  let fly = document.getElementById(side + "Fly").checked;

  if (ride && fly) return pet.flyRide;
  if (ride) return pet.ride;
  if (fly) return pet.fly;

  return pet.normal;
}

function updatePreview(side) {
  document.getElementById(side + "Preview").innerText = getValue(side);
}

function addPet(side) {
  let petName = document.getElementById(side + "Pet").value;
  if (!petName) return;

  let value = getValue(side);

  let div = document.createElement("div");
  div.className = "pet";
  div.dataset.value = value;

  div.innerHTML = `
    ${petName} = ${value}
    <button onclick="this.parentElement.remove(); updateTotals()">X</button>
  `;

  document.getElementById(side + "Pets").appendChild(div);

  updateTotals();
}

function getTotal(side) {
  let items = document.getElementById(side + "Pets").children;
  let total = 0;

  for (let i of items) total += Number(i.dataset.value);

  return total;
}

function updateTotals() {
  document.getElementById("yourTotal").innerText = getTotal("your");
  document.getElementById("theirTotal").innerText = getTotal("their");
}

function calculate() {
  let your = getTotal("your");
  let their = getTotal("their");

  let res = document.getElementById("result");

  let diff = their - your;

  if (diff > your * 0.1) res.innerText = "WIN 💖";
  else if (Math.abs(diff) <= your * 0.1) res.innerText = "FAIR ⚖️";
  else res.innerText = "LOSE 💔";
}

window.onload = loadPets;