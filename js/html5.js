/* Лабораторная №7. HTML5: Canvas API, Web Storage API, Constraint Validation API. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const checks = Array.from(document.querySelectorAll('[data-check]'));
  const progress = document.getElementById('plan-progress');
  const progressText = document.getElementById('progress-output');
  const taskList = document.getElementById('added-tasks');
  const result = document.getElementById('form-result');
  const form = document.getElementById('task-form');
  const STORAGE_KEY = 'demo-lab7-html5-state-v1';
  let taskEntries = [];

  function readStorage() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); }
    catch (_) { return null; }
  }
  function writeStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        checked: checks.filter(el => el.checked).map(el => el.dataset.check),
        tasks: taskEntries
      }));
    } catch (_) { /* File URLs / privacy mode may restrict storage; UI stays functional. */ }
  }
  function updateProgress() {
    const done = checks.filter(el => el.checked).length;
    progress.value = done;
    progressText.value = `${done} из ${checks.length}`;
    progressText.textContent = `${done} из ${checks.length}`;
  }
  function renderTasks() {
    taskList.replaceChildren();
    taskEntries.forEach((item, idx) => {
      const li = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = item.title;
      const stamp = document.createElement('time');
      stamp.dateTime = item.date;
      stamp.textContent = item.date.split('-').reverse().join('.');
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.setAttribute('aria-label', 'Удалить задачу ' + item.title);
      remove.textContent = '×';
      remove.addEventListener('click', () => {
        taskEntries.splice(idx, 1);
        renderTasks();
        writeStorage();
      });
      li.append(label, stamp, remove);
      taskList.append(li);
    });
  }
  const saved = readStorage();
  if (saved && typeof saved === 'object') {
    const selected = Array.isArray(saved.checked) ? saved.checked : [];
    checks.forEach(el => { el.checked = selected.includes(el.dataset.check); });
    if (Array.isArray(saved.tasks)) {
      taskEntries = saved.tasks.filter(x => x && typeof x.title==='string' && typeof x.date==='string').slice(0,6);
    }
  }
  checks.forEach(el => el.addEventListener('change', () => { updateProgress(); writeStorage(); }));
  updateProgress();
  renderTasks();

  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const title = document.getElementById('task-title').value.trim();
    const date = document.getElementById('task-date').value;
    if (title.length < 3 || !date) return;
    taskEntries.push({ title, date });
    taskEntries = taskEntries.slice(-6);
    renderTasks();
    writeStorage();
    form.reset();
    result.textContent = 'Задача добавлена в список.';
    result.classList.add('is-success');
  });
  document.getElementById('reset-demo')?.addEventListener('click', () => {
    checks.forEach(el => { el.checked = false; });
    taskEntries=[];
    updateProgress(); renderTasks();
    result.textContent='Пример сброшен. Можно начать заново.';
    result.classList.remove('is-success');
    form?.reset();
    writeStorage();
  });

  // Drawing on canvas: the image consists of actual Canvas API commands.
  const canvas = document.getElementById('hero-canvas');
  const button = document.getElementById('palette-switch');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let alternate = false;
  const W=580,H=360;
  const round = (x,y,w,h,r,fill) => { ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill(); };
  const label = (s,x,y,size,color,weight=600) => {ctx.font=`${weight} ${size}px 'Segoe UI',Arial,sans-serif`;ctx.fillStyle=color;ctx.fillText(s,x,y);};
  function paint() {
    ctx.clearRect(0,0,W,H);
    const green = !alternate;
    ctx.fillStyle=green?'#eff6e9':'#eef0fc';ctx.fillRect(0,0,W,H);
    ctx.fillStyle=green?'#d5e9d0':'#e0dffa';
    ctx.beginPath();ctx.arc(488,65,124,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.arc(73,301,92,0,Math.PI*2);ctx.fill();
    round(46,32,488,294,18,'#ffffff');
    round(46,32,488,42,[18,18,0,0],green?'#1c5848':'#454b91');
    ['#f4c965','#e8f4d3','#a3d8bd'].forEach((c,i)=>{ctx.beginPath();ctx.arc(69+i*19,54,5.4,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();});
    label('МОЯ ДОМАШНЯЯ СТРАНИЦА',170,58,12,'#effbed',700);
    round(72,100,267,40,8,green?'#e6f2e8':'#ececf8');
    label('HTML5',91,126,23,green?'#24694e':'#4d529b',800);
    label('Структура + дизайн + логика',72,164,14,'#557469',500);
    round(72,183,267,10,5,green?'#c9e4d2':'#d5d4ef');
    round(72,202,216,9,5,'#e3e9e0');
    round(72,220,246,9,5,'#e3e9e0');
    round(72,257,80,37,10,green?'#2e8b68':'#6d6db8');
    label('НАЧАТЬ',85,280,11,'#ffffff',800);
    const colors=green?['#cde9cf','#a9d6b3','#84bc9f']:['#cfd2f4','#b0b7eb','#8f97df'];
    round(357,104,148,185,16,green?'#ecf7eb':'#eff0fb');
    round(371,119,121,92,11,colors[0]);
    ctx.fillStyle=colors[2];ctx.beginPath();ctx.arc(431,156,28,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=green?'#417f61':'#626cba';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(400,186);ctx.lineTo(416,164);ctx.lineTo(432,175);ctx.lineTo(461,143);ctx.stroke();
    round(371,227,121,9,5,colors[1]);round(371,247,93,9,5,colors[0]);
    round(371,269,105,9,5,colors[1]);
    label('CANVAS API',361,312,10,green?'#55866b':'#8181b1',700);
  }
  paint();
  button?.addEventListener('click',()=>{alternate=!alternate;button.setAttribute('aria-pressed', String(alternate));paint();});
});
