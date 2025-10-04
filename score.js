// score.js – Kombilogik, Augensumme, Kategorien, Bonusmapping
export const COMBOS = {
  FIVE_KIND: 'FIVE_KIND',
  LARGE_STRAIGHT: 'LARGE_STRAIGHT',
  FOUR_KIND: 'FOUR_KIND',
  FULL_HOUSE: 'FULL_HOUSE',
  SMALL_STRAIGHT: 'SMALL_STRAIGHT',
  THREE_KIND: 'THREE_KIND',
  TWO_PAIR: 'TWO_PAIR',
  ONE_PAIR: 'ONE_PAIR',
  NONE: 'NONE'
};

export const COMBO_NAMES = {
  [COMBOS.FIVE_KIND]: 'Fünfling',
  [COMBOS.LARGE_STRAIGHT]: 'Große Straße',
  [COMBOS.FOUR_KIND]: 'Vierling',
  [COMBOS.FULL_HOUSE]: 'Full House',
  [COMBOS.SMALL_STRAIGHT]: 'Kleine Straße',
  [COMBOS.THREE_KIND]: 'Drilling',
  [COMBOS.TWO_PAIR]: 'Zwei Paare',
  [COMBOS.ONE_PAIR]: 'Ein Paar',
  [COMBOS.NONE]: 'Keine'
};

export const BONUS = {
  [COMBOS.FIVE_KIND]: 60,
  [COMBOS.LARGE_STRAIGHT]: 50,
  [COMBOS.FOUR_KIND]: 40,
  [COMBOS.FULL_HOUSE]: 35,
  [COMBOS.SMALL_STRAIGHT]: 30,
  [COMBOS.THREE_KIND]: 20,
  [COMBOS.TWO_PAIR]: 12,
  [COMBOS.ONE_PAIR]: 6,
  [COMBOS.NONE]: 0
};

function sum(arr){ return arr.reduce((a,b)=>a+b,0); }

// Returns frequency map of faces 1..6
function histogram(dice){
  const h = [0,0,0,0,0,0,0]; // index 1..6
  for (const d of dice) h[d]++;
  return h;
}

function isLargeStraight(setBits){
  // setBits as boolean[7], index 1..6
  const a = setBits[1] && setBits[2] && setBits[3] && setBits[4] && setBits[5];
  const b = setBits[2] && setBits[3] && setBits[4] && setBits[5] && setBits[6];
  return a || b;
}

function isSmallStraight(setBits){
  // any 4 consecutive present within 1..6
  const s1 = setBits[1] && setBits[2] && setBits[3] && setBits[4];
  const s2 = setBits[2] && setBits[3] && setBits[4] && setBits[5];
  const s3 = setBits[3] && setBits[4] && setBits[5] && setBits[6];
  return s1 || s2 || s3;
}

export function evaluateCombo(dice){
  const h = histogram(dice); // [0..6]
  const counts = h.slice(1); // 6 entries
  const setBits = counts.map(c => c>0);
  const unique = counts.filter(c=>c>0).length;
  const byCountDesc = [...counts].sort((a,b)=>b-a);

  // Hierarchie
  if (byCountDesc[0] === 5) return COMBOS.FIVE_KIND;
  if (isLargeStraight(setBits)) return COMBOS.LARGE_STRAIGHT;
  if (byCountDesc[0] === 4) return COMBOS.FOUR_KIND;
  if (byCountDesc[0] === 3 && byCountDesc[1] === 2) return COMBOS.FULL_HOUSE;
  if (isSmallStraight(setBits)) return COMBOS.SMALL_STRAIGHT;
  if (byCountDesc[0] === 3) return COMBOS.THREE_KIND;
  if (byCountDesc[0] === 2 && byCountDesc[1] === 2) return COMBOS.TWO_PAIR;
  if (byCountDesc[0] === 2) return COMBOS.ONE_PAIR;
  return COMBOS.NONE;
}

export function scoreRoll(dice){
  const s = sum(dice);
  const combo = evaluateCombo(dice);
  const bonus = BONUS[combo];
  return {
    sum: s,
    combo,
    bonus,
    total: s + bonus
  };
}

// --- Tests (can be run in console) ---
export function __selftest(){
  const cases = [
    {in:[6,6,6,6,6], exp:{combo:COMBOS.FIVE_KIND, sum:30, bonus:60, total:90}},
    {in:[2,3,4,5,6], exp:{combo:COMBOS.LARGE_STRAIGHT, bonus:50}},
    {in:[3,3,3,2,2], exp:{combo:COMBOS.FULL_HOUSE, bonus:35}},
    {in:[1,2,3,4,6], exp:{combo:COMBOS.SMALL_STRAIGHT, bonus:30}},
    {in:[4,4,4,4,1], exp:{combo:COMBOS.FOUR_KIND, bonus:40}},
    {in:[5,5,2,2,1], exp:{combo:COMBOS.TWO_PAIR, bonus:12}},
    {in:[2,2,2,4,6], exp:{combo:COMBOS.THREE_KIND, bonus:20}},
    {in:[1,1,3,4,6], exp:{combo:COMBOS.ONE_PAIR, bonus:6}},
    {in:[1,2,3,5,6], exp:{combo:COMBOS.NONE, bonus:0}}
  ];
  const res = cases.map(c=>{
    const r = scoreRoll(c.in);
    return {in:c.in, got:r, ok: (r.combo===c.exp.combo) && (c.exp.sum? r.sum===c.exp.sum : true) && (r.bonus===c.exp.bonus)};
  });
  return res;
}
