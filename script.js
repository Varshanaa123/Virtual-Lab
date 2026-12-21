// Virtual Physics Lab — Ohm's Law & Circuit Simulator
// Extracted from index.html and structured for modular use.

const voltageInput = document.getElementById("voltage");
const resistanceInput = document.getElementById("resistance");
const voltageVal = document.getElementById("voltageVal");
const resistanceVal = document.getElementById("resistanceVal");
const currentOut = document.getElementById("currentOut");
const powerOut = document.getElementById("powerOut");
const conductanceOut = document.getElementById("conductanceOut");
const toggleSwitch = document.getElementById("toggleSwitch");
const recordBtn = document.getElementById("recordBtn");
const clearBtn = document.getElementById("clearBtn");
const logBody = document.getElementById("logBody");
const statusEl = document.getElementById("status");
const canvas = document.getElementById("labCanvas");
const ctx = canvas.getContext("2d");

const POWER_LIMIT_W = 25;
const CARRIER_SPACING_PX = 48;

let isClosed = true;
let trialCount = 0;
let phase = 0;

function getState() {
  const v = parseFloat(voltageInput.value);
  const r = parseFloat(resistanceInput.value);
  const i = isClosed ? v / r : 0;
  const p = v * i;
  const g = 1 / r;
  return { v, r, i, p, g };
}

function updateReadouts() {
  const { v, r, i, p, g } = getState();
  voltageVal.textContent = `${v.toFixed(1)} V`;
  resistanceVal.textContent = `${r.toFixed(0)} Ω`;
  currentOut.textContent = `${i.toFixed(2)} A`;
  powerOut.textContent = `${p.toFixed(2)} W`;
  conductanceOut.textContent = `${g.toFixed(3)} S`;

  if (!isClosed) {
    statusEl.textContent = "Circuit open";
    statusEl.className = "status warn";
  } else if (p > POWER_LIMIT_W) {
    statusEl.textContent = `Overload warning: P > ${POWER_LIMIT_W} W`;
    statusEl.className = "status danger";
  } else {
    statusEl.textContent = "Circuit closed";
    statusEl.className = "status";
  }
}

function syncCanvasResolution() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const targetWidth = Math.max(1, Math.round(rect.width * dpr));
  const targetHeight = Math.max(1, Math.round(rect
