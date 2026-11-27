const main = document.querySelector('#main');
const key = 'seven-days-star-english-v1';
let state;
try { state = JSON.parse(localStorage.getItem(key)); } catch {}
state ||= { start: null, zone: null, words: {}, notes: {}, completed: {}, time: {} };

const words = Object.fromEntries(lessons.flatMap(lesson => lesson[4].map(word => [word[0], word])));
const levels = ['尚未自評', '還很陌生', '需要提示', '能獨立回想', '能用在句子裡'];
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const active = () => state.start !== null;
const zone = () => state.zone || Intl.DateTimeFormat().resolvedOptions().timeZone;
function dateIndex(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: zone(), year:'numeric', month:'2-digit', day:'2-digit'
  }).formatToParts(now).map(({type,value}) => [type,value]));
  return Date.UTC(parts.year, parts.month - 1, parts.day) / 86400000;
}
const dateText = index => new Date(index * 86400000).toISOString().slice(0,10);
const current = () => active() ? Math.max(1, dateIndex() - state.start + 1) : 0;
const progress = name => state.words[name] ||= { marks:{}, attempts:{}, reviews:{}, checks:{} };
const notice = document.querySelector('#notice');
let noticeTimer;
function notify(message) {
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.textContent = ''; }, 5000);
}
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { notify('瀏覽器無法儲存進度，請檢查本機儲存設定。'); }
}
function speak(text) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    notify('這個瀏覽器無法播放英文語音。');
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = .86;
  utterance.onerror = event => {
    if (!['canceled','interrupted'].includes(event.error)) notify('裝置目前無法播放英文語音。');
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
const audio = (text, label = '播放') => `<button type="button" data-say="${escape(text)}">${label}</button>`;
function dayCard(lesson, i) {
  const day = i + 1;
  const unlocked = day <= current();
  const tag = unlocked ? 'a' : 'div';
  const status = state.completed[day] ? '已完成' : day === current() ? '今日課程' : unlocked ? '可補學' : '尚未開放';
  return `<${tag} class="day ${day === current() ? 'today' : ''}" ${unlocked ? 'href="#day-' + day + '"' : ''}>
    <b lang="en">${String(day).padStart(2,'0')}</b><span>${lesson[0]}</span><small>${status}</small>
    ${active() ? '<small>' + dateText(state.start + i) + '</small>' : ''}</${tag}>`;
}
function home() {
  main.innerHTML = `<section class="hero"><canvas aria-hidden="true"></canvas><div class="hero-copy">
    <p class="eyebrow">七日英文讀寫實驗</p><h1 class="display" lang="en">A Field Guide<br>to <em>Wonder.</em></h1>
    <p>從星光、記憶到宇宙，每天讀一句英文，練習三個單字，寫下自己的句子。</p>
    <div class="actions">${active()
      ? current() > 7 ? '<a class="button primary" href="#results">查看七日成果</a>' : '<a class="button primary" href="#day-' + current() + '">進入今日課程</a>'
      : '<button class="primary" data-start>開始七天實驗</button>'}</div>
    <p><small>${active() ? '開始於 ' + dateText(state.start) + ' · ' + escape(zone()) : '按下開始後，課程依本地日期每日開放。'}</small></p>
  </div></section><section><div class="section-head"><h2>七日目錄</h2><p class="muted">${active() ? '待複習 ' + dueReviews().length + ' 字' : '每日一句 · 共 21 字'}</p></div>
  <div class="days">${lessons.map(dayCard).join('')}</div>${current() > 7 && dueReviews().length ? '<p><a class="button" href="#day-7">進行到期複習</a></p>' : ''}</section>`;
  drawSky();
}
function drawSky() {
  const canvas = main.querySelector('canvas');
  if (!canvas) return;
  const { width, height } = canvas.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  let seed = 149;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < Math.round(width / 4); i++) {
    const x = random() * width, y = random() * height, size = random();
    ctx.fillStyle = `rgba(225,225,249,${random() * .7 + .12})`;
    ctx.beginPath();
    ctx.arc(x,y,size * 1.1 + .22,0,Math.PI * 2);
    ctx.fill();
  }
  const r = Math.min(width * .19, height * .36);
  ctx.translate(width * .78, height * .54);
  ctx.rotate(-.32);
  const glow = ctx.createRadialGradient(0,0,r * .65,0,0,r * 1.4);
  glow.addColorStop(0,'#7887bc99');
  glow.addColorStop(1,'#7887bc00');
  ctx.fillStyle = glow;
  ctx.fillRect(-r * 1.5,-r * 1.5,r * 3,r * 3);
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = i === 1 || i === 4 ? '#c8b58985' : '#aeb0d549';
    ctx.beginPath();
    ctx.ellipse(0,0,r * (1.22 + i * .17),r * (.29 + i * .06),0,0,Math.PI * 2);
    ctx.stroke();
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(0,0,r,0,Math.PI * 2);
  ctx.clip();
  const planet = ctx.createRadialGradient(-r * .53,-r * .65,0,r * .22,r * .24,r * 1.19);
  for (const [offset,color] of [[0,'#e0c29e'],[.32,'#9a8d98'],[.65,'#575a7e'],[1,'#151b31']]) planet.addColorStop(offset,color);
  ctx.fillStyle = planet;
  ctx.fillRect(-r,-r,r * 2,r * 2);
  for (let i = 0; i < 68; i++) {
    const y = (random() * 2 - 1) * r;
    ctx.strokeStyle = random() > .65 ? '#d0bda730' : '#181a3d25';
    ctx.lineWidth = 1 + random() * 4;
    ctx.beginPath();
    ctx.moveTo(-r,y);
    ctx.bezierCurveTo(-r * .2,y+r*.21,r*.4,y+r*.21,r,y-r*.05);
    ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 7; i++) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = i === 1 || i === 4 ? '#d9c29aba' : '#aeb0d575';
    ctx.beginPath();
    ctx.ellipse(0,0,r * (1.22 + i * .17),r * (.29 + i * .06),0,0,Math.PI);
    ctx.stroke();
  }
}

function dueReviews() {
  const today = dateIndex();
  return Object.entries(state.words).flatMap(([name, word]) => {
    if (word.learned == null) return [];
    const offset = [1,3].find(n => word.learned + n <= today && !word.reviews[n]);
    if (!offset || Object.values(word.reviews).some(review => review.date === today)) return [];
    const priority = Object.values(word.attempts).some(a => !a.first || a.hinted) ||
      Object.values(word.reviews).some(a => !a.first || a.hinted);
    return [{name, offset, priority}];
  }).sort((a,b) => Number(b.priority) - Number(a.priority));
}
function promptForm(name, mode, offset = '') {
  const [, , pos, meaning] = words[name];
  const listening = mode === 'listen';
  const label = { listen:'聽音拼字', spell:'不看答案重拼', recall:'看中文回想', review:'間隔回想', final:'總回顧' }[mode];
  const record = mode === 'review' ? progress(name).reviews[offset]
    : mode === 'final' ? state.final?.[name] : progress(name).attempts[mode];
  return `<form data-mode="${mode}" data-word="${name}" data-offset="${offset}">
    <p>${label}${listening || mode === 'spell' ? '' : ' · ' + meaning + '（' + pos + '）'}</p>
    ${listening ? audio(name,'播放題目') : ''}
    <label>輸入英文 <input type="text" name="answer" required autocomplete="off" spellcheck="false" autocapitalize="none" lang="en"></label>
    <div class="row"><button class="primary" type="submit">送出</button><button type="button" data-hint>查看答案</button>
    ${['listen','spell','recall'].includes(mode) ? '<button type="button" data-close>返回單字</button>' : ''}</div>
    <output aria-live="polite">${record ? '已有作答紀錄，可再次練習。' : ''}</output></form>`;
}
function wordCard([name, ipa, pos, meaning, origin, collocation, daily, academic, dailyChinese, academicChinese]) {
  const word = progress(name);
  return `<article class="card" data-card="${name}">
    <div class="word-info"><div class="row"><h3 class="word" lang="en">${name}</h3><span class="muted">/${ipa}/</span>${audio(name,'聽發音')}</div>
    <p>${pos} · ${meaning}</p><p>常見搭配 <strong lang="en">${collocation}</strong></p>
    <details><summary>詞源</summary><p>${origin}</p></details>
    <div class="examples"><p>日常 <span lang="en">${daily}</span>${audio(daily)}<br><small>${dailyChinese}</small></p><p>學術 <span lang="en">${academic}</span>${audio(academic)}<br><small>${academicChinese}</small></p></div>
    <label><input type="checkbox" data-mark="read" ${word.marks.read ? 'checked' : ''}> 我已跟讀</label>
    <div class="row">${Object.entries({listen:'聽音拼字',spell:'隱藏字形重拼',recall:'中文回想'}).map(([mode,label]) =>
      `<button data-practice="${mode}">${label}${word.attempts[mode]?.solved ? ' ✓' : ''}</button>`).join('')}</div>
    <details ${word.draft ? 'open' : ''}><summary>自行造句</summary>
      <label>我的第一句 <textarea data-field="draft" lang="en">${escape(word.draft)}</textarea></label>
      <div class="checklist">${Object.entries({meaning:'詞義符合',part:'詞性正確',pair:'搭配自然'}).map(([id,label]) =>
        `<label><input type="checkbox" data-check="${id}" ${word.checks[id] ? 'checked' : ''}> ${label}</label>`).join('')}</div>
      <label>修改版（選填） <textarea data-field="revision" lang="en">${escape(word.revision)}</textarea></label>
    </details>
    <label>單字熟悉度 <select data-field="level">${levels.map((label,i) => `<option value="${i}" ${Number(word.level || 0) === i ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
    </div><div class="exercise"></div></article>`;
}
function reviewPanel() {
  const due = dueReviews();
  return due.length ? `<section class="card"><h2>到期複習</h2><p class="muted">待複習 ${due.length} 字。先回想，再查看答案。</p>
    ${due.slice(0,6).map(({name,offset}) => `<div class="exercise">${promptForm(name,'review',offset)}</div>`).join('')}
    ${due.length > 6 ? '<button data-refresh>載入剩餘複習</button>' : ''}</section>` : '';
}
function lessonPage(day) {
  const [title, quote, translation, grammar, vocabulary] = lessons[day-1];
  main.innerHTML = `<article class="lesson"><p class="eyebrow">DAY ${String(day).padStart(2,'0')} · ${dateText(state.start + day - 1)}</p><h1>${title}</h1>
    ${day === Math.min(current(),7) ? reviewPanel() : ''}
    <section class="quote"><blockquote lang="en">${quote}</blockquote><p class="translation">${translation}</p>
    ${audio(quote,'聽整句')}<details><summary>文法拆解</summary><p>${grammar}</p></details></section>
    <h2>今日單字</h2>${vocabulary.map(wordCard).join('')}
    <section class="card"><h2>每日筆記</h2><label for="note">今天想留下什麼？</label>
    <textarea id="note" placeholder="記下一個發現、一個疑問，或一句想留下的話。">${escape(state.notes[day])}</textarea><small>自動儲存</small></section>
    <div class="row"><button class="primary" data-complete>${state.completed[day] ? '已完成' : '完成本課'}</button>
    ${day === 7 ? '<a class="button" href="#final">開始總回顧</a>' : ''}
    <a class="button" href="#home">回七日目錄</a></div>
    <output id="completion" aria-live="polite"></output></article>`;
}
function finalPage() {
  const available = Object.keys(words).filter(name => state.words[name]?.learned != null);
  main.innerHTML = `<section class="results"><p class="eyebrow">DAY 07</p><h1>七日總回顧</h1>
    <p class="muted">完成單字練習後，就能在這裡做一次中文回想。每字採計首次作答。</p>
    ${available.map(name => `<div class="card">${promptForm(name,'final')}</div>`).join('') || '<p>目前還沒有完成單字練習。</p>'}
    <a class="button primary" href="#results">查看學習成果</a></section>`;
}
function rate(records) {
  return records.length ? `${Math.round(records.filter(record => record.first).length / records.length * 100)}%（${records.filter(record => record.first).length}/${records.length}）` : '尚無作答';
}
function results() {
  const all = Object.values(state.words);
  const records = mode => all.map(word => word.attempts[mode]).filter(Boolean);
  const finalRecords = Object.entries(state.final || {});
  const minutes = seconds => `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
  const visit = lessons.map(([title], i) => {
    const date = state.start + i;
    const time = state.time[date] || 0;
    const completed = state.completed[i + 1];
    const scheduled = current() > i + 1 ? '當日未完成' : current() === i + 1 ? '進行中' : '尚未開放';
    const status = completed ? (completed === dateText(date) ? completed : '當日未完成 · 補學 ' + completed) : scheduled;
    return `<tr><td>Day ${i+1} · ${title}</td><td>${dateText(date)}</td><td>${time ? minutes(time) : '—'}</td><td>${status}</td></tr>`;
  }).join('');
  main.innerHTML = `<section class="results"><p class="eyebrow">學習紀錄</p><h1>七日回顧</h1>
    ${active() ? `<div class="metrics">
      <div class="metric"><strong>${Object.keys(state.completed).length}/7</strong>課程完成</div>
      <div class="metric"><strong>${rate(records('listen'))}</strong>首次聽寫正確率</div>
      <div class="metric"><strong>${rate(records('recall'))}</strong>首次中文回想</div></div>
    <h2>每日學習</h2><div class="table-wrap"><table><thead><tr><th>課程</th><th>預定日期</th><th>當日學習時間</th><th>完成日期</th></tr></thead><tbody>${visit}</tbody></table></div>
    <h2>回想表現</h2>
    <p>間隔複習首次正確率 · ${rate(all.flatMap(word => Object.values(word.reviews)))}</p>
    <p>總回顧 · 延後回想 ${rate(finalRecords.filter(([,r]) => !r.sameDay).map(([,r]) => r))}</p>
    <p>總回顧 · 當天回想 ${rate(finalRecords.filter(([,r]) => r.sameDay).map(([,r]) => r))}</p>
    ${current() >= 7 ? '<a class="button" href="#final">進入總回顧</a>' : ''}
    <h2>熟悉度與造句</h2>
    ${Object.keys(words).map(name => {
      const word = state.words[name];
      const recalls = [...Object.values(word?.reviews || {}), ...(state.final?.[name] ? [state.final[name]] : [])];
      return `<div class="card"><div class="row"><h3 class="word" lang="en">${name}</h3><small>${levels[word?.level || 0]} · 複習首次正確率 ${rate(recalls)}</small></div>
        ${word?.draft ? '<p class="saved" lang="en">' + escape(word.draft) + '</p>' : ''}
        ${word?.revision ? '<p class="saved"><small>修改版</small> <span lang="en">' + escape(word.revision) + '</span></p>' : ''}</div>`;
    }).join('')}` : '<p>開始實驗後，這裡會顯示學習時間、拼字表現和造句。</p><a class="button" href="#home">回七日目錄</a>'}</section>`;
}
let pageDay = 0;
function render() {
  const hash = location.hash.slice(1);
  pageDay = Number(/^day-([1-7])$/.exec(hash)?.[1] || 0);
  const allowed = pageDay > 0 && pageDay <= current();
  if (allowed) lessonPage(pageDay);
  else if (hash === 'results') results();
  else if (hash === 'final' && current() >= 7) finalPage();
  else home();
  if (!allowed) pageDay = 0;
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#results' ? ['results','final'].includes(hash) : !['results','final'].includes(hash)) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
}
function markLearned(word) {
  if (word.learned == null && word.marks.read && word.draft?.trim() &&
      ['listen','spell','recall'].every(mode => word.attempts[mode]?.solved)) word.learned = dateIndex();
}
function togglePractice(card, mode) {
  const info = card.querySelector('.word-info');
  const exercise = card.querySelector('.exercise');
  info.hidden = Boolean(mode);
  exercise.innerHTML = mode ? promptForm(card.dataset.card,mode) : '';
  (mode ? exercise.querySelector('input') : info.querySelector('[data-practice]')).focus();
}
function completeLesson() {
  const missing = lessons[pageDay-1][4].map(([name]) => name).filter(name => progress(name).learned == null);
  const out = document.querySelector('#completion');
  if (missing.length) {
    out.textContent = '還需完成跟讀、三項拼寫與回想練習，以及自行造句的單字有 ' + missing.join('、') + '。';
    return;
  }
  state.completed[pageDay] ||= dateText(dateIndex());
  save();
  main.querySelector('[data-complete]').textContent = '已完成';
  out.textContent = '本課進度已儲存。';
}
main.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.say) speak(data.say);
  if ('start' in data && !active()) {
    state.zone = zone();
    state.start = dateIndex();
    save();
    location.hash = 'day-1';
  }
  if (data.practice || 'close' in data) togglePractice(button.closest('[data-card]'),data.practice);
  if ('hint' in data) {
    const form = button.form;
    form.dataset.hinted = 'yes';
    form.querySelector('output').textContent = '答案是 ' + form.dataset.word;
    const {word:name, mode, offset} = form.dataset;
    const word = progress(name);
    const pending = word.pendingHints ||= {};
    pending[mode + offset] = true;
    save();
  }
  if ('complete' in data) completeLesson();
  if ('refresh' in data) render();
});
main.addEventListener('submit', event => {
  const form = event.target;
  if (!form.dataset.mode) return;
  event.preventDefault();
  const {mode, word:name, offset} = form.dataset;
  const word = progress(name);
  const input = form.elements.answer;
  const answer = input.value.trim().toLowerCase();
  if (!answer) return;
  const correct = answer === name;
  const final = mode === 'final';
  const review = mode === 'review';
  const bucket = final ? (state.final ||= {}) : review ? word.reviews : word.attempts;
  const id = final ? name : review ? offset : mode;
  const hintKey = mode + offset;
  const hinted = form.dataset.hinted === 'yes' || Boolean(word.pendingHints?.[hintKey]);
  const record = bucket[id] ||= { first: correct && !hinted, date:dateIndex(), sameDay:word.learned === dateIndex() };
  record.hinted ||= hinted;
  record.solved ||= correct;
  markLearned(word);
  save();
  form.querySelector('output').textContent = correct ? '正確。' : '正確拼法是 ' + name + '。可以再試一次。';
  form.dataset.hinted = 'yes';
  if (review || final) {
    Array.from(form.querySelectorAll('input,button')).forEach(control => { control.disabled = true; });
  }
});
main.addEventListener('input', event => {
  const input = event.target;
  if (input.id === 'note') {
    state.notes[pageDay] = input.value;
    save();
    return;
  }
  const card = input.closest('[data-card]');
  if (!card) return;
  const word = progress(card.dataset.card);
  const {field, mark, check} = input.dataset;
  if (field) word[field] = input.value;
  if (mark) word.marks[mark] = input.checked;
  if (check) word.checks[check] = input.checked;
  markLearned(word);
  save();
});

let lastAction = Date.now();
let lastTick = lastAction;
let displayedDate = dateIndex();
for (const event of ['pointerdown','keydown','touchstart','scroll','focus']) {
  window.addEventListener(event, () => { lastAction = Date.now(); }, { passive:true });
}
document.addEventListener('visibilitychange', () => { lastTick = Date.now(); });
setInterval(() => {
  const now = Date.now();
  const today = dateIndex();
  if (today !== displayedDate) {
    displayedDate = today;
    render();
  } else if (active() && (pageDay || location.hash === '#final') && !document.hidden && now - lastAction < 90000) {
    const duration = Math.min(5, Math.floor((now - Math.max(lastTick, lastAction - 90000)) / 1000));
    if (duration > 0) {
      state.time[today] = (state.time[today] || 0) + duration;
      save();
    }
  }
  lastTick = now;
}, 5000);
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0,0);
});
window.addEventListener('resize', drawSky);
render();
