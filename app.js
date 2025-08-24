// 5問だけの4択クイズ（英語→日本語）
const QUESTIONS = [
  {
    prompt: "tranquil",
    reading: "[ trǽŋkwɪl ]",
    choices: ["食べ物が十分に与えられていない", "接続した、隣接する", "伝染性の", "穏やかな、静かな"],
    answerIndex: 3,
    exJa: "湖のほとりはとても穏やかだった。",
    exEn: "The lakeside was very tranquil."
  },
  {
    prompt: "adjacent",
    reading: "[ ədʒéɪs(ə)nt ]",
    choices: ["隣接した", "臆病な", "有害な", "魅力的な"],
    answerIndex: 0,
    exJa: "隣接する部屋は会議で使用中だ。",
    exEn: "The adjacent room is being used for a meeting."
  },
  {
    prompt: "contagious",
    reading: "[ kəntéɪdʒəs ]",
    choices: ["伝染性の", "疑わしい", "退屈な", "頑丈な"],
    answerIndex: 0,
    exJa: "その病気は非常に伝染性が高い。",
    exEn: "The disease is highly contagious."
  },
  {
    prompt: "insufficiently fed",
    reading: "(phrase)",
    choices: ["食べ物が十分に与えられていない", "気前のよい", "一時的な", "正確な"],
    answerIndex: 0,
    exJa: "十分に食べられていない子どもたち。",
    exEn: "Children who are insufficiently fed."
  },
  {
    prompt: "versatile",
    reading: "[ və́ːrsətl ]",
    choices: ["多才な／多用途の", "疑わしい", "静かな", "不利な"],
    answerIndex: 0,
    exJa: "彼女は多才で、何でもこなす。",
    exEn: "She is versatile and can handle anything."
  }
];

let i=0, score=0, locked=false;

function updateHeader(){
  document.getElementById('progress').textContent = `${i+1}/${QUESTIONS.length} 問`;
  document.getElementById('score').textContent    = `正解:${String(score).padStart(2,'0')}`;
}

function render(){
  const q = QUESTIONS[i];
  document.getElementById('prompt').textContent = q.prompt;
  document.getElementById('reading').textContent = q.reading || "";
  document.getElementById('exJa').textContent = "";
  document.getElementById('exEn').textContent = "";
  for(let k=0;k<4;k++){
    const b = document.getElementById('c'+k);
    b.textContent = q.choices[k];
    b.classList.remove('correct','wrong');
    b.disabled = false;
  }
  locked=false;
  updateHeader();
}

function choose(idx){
  if(locked) return;
  locked=true;
  const q=QUESTIONS[i];
  const b=document.getElementById('c'+idx);
  const correctIdx=q.answerIndex;
  if(idx===correctIdx){
    b.classList.add('correct'); score++;
    document.getElementById('exJa').textContent = q.exJa || "";
    document.getElementById('exEn').textContent = q.exEn || "";
  }else{
    b.classList.add('wrong');
    const bb=document.getElementById('c'+correctIdx);
    bb.classList.add('correct');
  }
  for(let k=0;k<4;k++){ document.getElementById('c'+k).disabled = true; }
  document.getElementById('next').classList.remove('hidden');
  updateHeader();
}

function nextQ(){
  if(i<QUESTIONS.length-1){
    i++; render(); document.getElementById('next').classList.add('hidden');
  }else{
    // 終了画面
    const area=document.getElementById('promptArea');
    area.innerHTML = `<div class="title">終了！</div><div class="sub">正解 ${score} / ${QUESTIONS.length}</div>`;
    document.querySelector('.grid').classList.add('hidden');
    document.getElementById('next').classList.add('hidden');
    document.getElementById('pass').classList.add('hidden');
  }
}

function init(){
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
  for(let k=0;k<4;k++){
    document.getElementById('c'+k).addEventListener('click', ()=>choose(k));
  }
  document.getElementById('pass').addEventListener('click', nextQ);
  document.getElementById('next').addEventListener('click', nextQ);
  document.getElementById('btn-end').addEventListener('click', ()=>nextQ());
  render();
}

document.addEventListener('DOMContentLoaded', init);
