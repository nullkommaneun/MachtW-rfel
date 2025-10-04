// rng.js – Seeded RNG + Crypto fallback and roll helpers
// Mulberry32 PRNG for deterministic replays
function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
}

// Simple hash for string seeds to uint32
function xhash(str){
  let h = 2166136261 >>> 0;
  for (let i=0;i<str.length;i++){
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

let prng = null;

export function setSeed(seed){
  if (seed == null || seed === ''){
    prng = null;
    return;
  }
  const s = (typeof seed === 'number' && Number.isFinite(seed)) ? seed >>> 0 : xhash(String(seed));
  prng = mulberry32(s);
}

export function rand01(){
  if (prng) return prng();
  // crypto fallback
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0]/4294967296;
}

export function rollDie(){
  return 1 + Math.floor(rand01()*6);
}

export function roll5(){
  return [rollDie(), rollDie(), rollDie(), rollDie(), rollDie()];
}

// expose setter to window for dev panel
if (typeof window !== 'undefined'){
  window.__setSeed = setSeed;
}
