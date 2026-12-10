let chantCount = 0;

function ringBell() {
  const status = document.getElementById("puja-status");
  const diya = document.getElementById("diya");

  status.textContent = "🔔 Temple bell rung! Har Har Mahadev!";
  diya.classList.add("glow");

  // Play a soft bell tone using Web Audio API (no external audio file needed)
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 1.2);

  setTimeout(() => {
    diya.classList.remove("glow");
  }, 1200);
}

function offerFlowers() {
  const flowerBox = document.getElementById("flower-box");
  const status = document.getElementById("puja-status");

  status.textContent = "🌿 Belpatra and flowers offered at the Shivalinga.";
  flowerBox.textContent += "🌿 🌸 🌺 ";
}

function incrementChant() {
  if (chantCount < 108) {
    chantCount++;
    document.getElementById("count").textContent = chantCount;
  }

  if (chantCount === 108) {
    alert("🕉️ 108 chants of 'Om Namah Shivaya' completed!");
  }
}

function resetChant() {
  chantCount = 0;
  document.getElementById("count").textContent = chantCount;
}
