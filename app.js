'use strict';

const userNameInput = document.getElementById('user-name');
const diagnosisButton = document.getElementById('diagnosis-button');
const formMessage = document.getElementById('form-message');
const resultArea = document.getElementById('result-area');
const collectionList = document.getElementById('collection-list');
const discoveryCount = document.getElementById('discovery-count');

const bunnies = [
  { name: 'のんびりたれ耳', emoji: '🐰', description: 'ゆったりした空気で、まわりをほっとさせるタイプ。自分のペースを大切にできるよ。' },
  { name: 'ぴょんぴょん探検家', emoji: '🐇', description: '気になるものを見つけたら一直線。好奇心で新しい景色を見せてくれるタイプ。' },
  { name: 'ふわふわ聞き上手', emoji: '🐰', description: '相手の気持ちにそっと寄り添えるタイプ。あなたと話すと安心する人が多そう。' },
  { name: 'おやつ名人', emoji: '🐇', description: '小さな楽しみを見つけるのが上手。毎日にうれしい彩りを添えるタイプ。' },
  { name: '月夜のロマンチスト', emoji: '🌙', description: '想像力が豊かで、景色や言葉から物語を見つけるタイプ。感性がきらりと光るよ。' },
  { name: 'お花畑の人気者', emoji: '🌷', description: '自然な明るさで人を笑顔にするタイプ。あなたのまわりには楽しい輪ができそう。' },
  { name: 'まもり隊長', emoji: '🛡️', description: '大切な人をよく見ていて、いざという時に頼りになるタイプ。やさしさが強みだよ。' },
  { name: '星降る幻のうさぎ', emoji: '✨', description: 'めったに会えない特別な存在。あなたらしさが、思いがけない幸運を運んでくるかも。' },
];

const rarityLevels = [
  { name: 'N', label: 'ノーマル', note: '出会いのはじまり' },
  { name: 'R', label: 'レア', note: 'ちょっぴり珍しい出会い' },
  { name: 'SR', label: 'スーパーレア', note: 'かなり珍しい出会い' },
  { name: 'SSR', label: 'シークレット', note: 'とっても珍しい出会い！' },
];

let diagnosisCount = 0;
let discoveredBunnies = [];

function getNameCodeSum(name) {
  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum = sum + name.charCodeAt(i);
  }
  return sum;
}

function getRarity(score) {
  if (score < 2) {
    return 3;
  } else if (score < 12) {
    return 2;
  } else if (score < 42) {
    return 1;
  }
  return 0;
}

function showResult(name, bunny, bunnyIndex, rarity) {
  resultArea.innerText = '';

  const card = document.createElement('article');
  card.className = 'result-card';

  const art = document.createElement('div');
  art.className = 'bunny-art bunny-bg-' + bunnyIndex;
  art.setAttribute('aria-hidden', 'true');
  art.innerText = bunny.emoji;

  const details = document.createElement('div');
  const kicker = document.createElement('p');
  kicker.className = 'result-kicker';
  kicker.innerText = name + ' さんの診断結果';

  const title = document.createElement('h2');
  title.className = 'result-title';
  title.innerText = bunny.name + 'タイプ';

  const description = document.createElement('p');
  description.className = 'result-description';
  description.innerText = bunny.description;

  const rarityRow = document.createElement('div');
  rarityRow.className = 'rarity-row';
  const badge = document.createElement('span');
  badge.className = 'rarity-badge rarity-' + rarity.name.toLowerCase();
  badge.innerText = rarity.name + ' ・ ' + rarity.label;

  const note = document.createElement('span');
  note.className = 'rarity-note';
  note.innerText = rarity.note;

  rarityRow.appendChild(badge);
  rarityRow.appendChild(note);
  details.appendChild(kicker);
  details.appendChild(title);
  details.appendChild(description);
  details.appendChild(rarityRow);
  card.appendChild(art);
  card.appendChild(details);
  resultArea.appendChild(card);
}

function updateCollection(bunny) {
  let isNew = true;
  for (let i = 0; i < discoveredBunnies.length; i++) {
    if (discoveredBunnies[i] === bunny.name) {
      isNew = false;
    }
  }
  if (isNew) {
    discoveredBunnies.push(bunny.name);
  }

  discoveryCount.innerText = discoveredBunnies.length;
  collectionList.innerText = '';
  for (let i = 0; i < discoveredBunnies.length; i++) {
    const chip = document.createElement('span');
    chip.className = 'collection-chip';
    chip.innerText = '🐾 ' + discoveredBunnies[i];
    collectionList.appendChild(chip);
  }
}

diagnosisButton.addEventListener('click', function () {
  const name = userNameInput.value;
  if (name.length === 0) {
    formMessage.innerText = 'お名前を入れてね。ニックネームでも大丈夫！';
    userNameInput.focus();
    return;
  }

  formMessage.innerText = '';
  const nameScore = getNameCodeSum(name);
  const bunnyIndex = (nameScore + diagnosisCount) % bunnies.length;
  const rarityScore = (nameScore + diagnosisCount * 17) % 100;
  const rarityIndex = getRarity(rarityScore);
  const bunny = bunnies[bunnyIndex];
  const rarity = rarityLevels[rarityIndex];

  diagnosisCount++;
  showResult(name, bunny, bunnyIndex, rarity);
  updateCollection(bunny);
});
