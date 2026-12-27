const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const root = document.documentElement;
const theme = $('#theme');
function setTheme(dark) {
  root.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Dark mode · Switch to light mode' : 'Light mode · Switch to dark mode';
}
setTheme(root.classList.contains('dark'));
theme.onclick = () => {
  const dark = !root.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('aidan-theme', dark ? 'dark' : 'light'); } catch {}
};
window.addEventListener('pageshow', () => {
  try { setTheme(localStorage.getItem('aidan-theme') === 'dark'); } catch {}
});

// Carry a filter across a detail page without requiring cookies or a router.
const params = new URLSearchParams(location.search);
const back = $('[data-return]');
if (back && params.get('filter')) {
  back.search = new URLSearchParams({filter:params.get('filter')}).toString();
  if (back.pathname === '/blog/' && ['notes','posts'].includes(params.get('filter')))
    back.textContent = params.get('filter') === 'notes' ? '← Notes' : '← Posts';
}
function selectRows(selector, value, matches, update) {
  const suffix = value ? '?' + new URLSearchParams({filter:value}) : '';
  const rows = all(selector);
  for (const row of rows) {
    row.hidden = !!value && !matches(row.dataset);
    row.href = row.dataset.url + suffix;
  }
  for (const year of all('.year')) year.hidden = !year.querySelector('[data-url]:not([hidden])');
  if ($('#empty')) $('#empty').hidden = rows.some(row => !row.hidden);
  if (update) history.replaceState(null,'',location.pathname + suffix);
}
// Project archive. Multiple choices in a row broaden the results.
// Choosing both a type and an area requires a match in each row.
const projectFilters = $('[data-project-filters]');
if (projectFilters) {
  const toggle = $('.filter-toggle');
  const panel = $('#filter-panel');
  const reset = $('.filter-reset');
  const total = $('.filter-total');
  const results = $('.filter-results');
  const choices = all('#filter-panel [data-group]');
  const projects = all('#projects .row');
  const initial = (params.get('filter') || '').split('|');

  function showOptions(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    refreshCount();
  }

  function refreshCount() {
    const count = projects.filter(row => !row.hidden).length;
    results.textContent = panel.hidden && reset.hidden ? '' :
      count + (count === 1 ? ' project' : ' projects');
    $('.filter-empty').hidden = count !== 0;
  }

  function applyProjects(update) {
    const active = choices.filter(button => button.getAttribute('aria-pressed') === 'true');
    const values = group => active.filter(b => b.dataset.group === group).map(b => b.value);
    const types = values('type');
    const tags = values('tag');
    reset.hidden = total.hidden = !active.length;
    total.textContent = '(' + active.length + ')';

    // Keep single-tag links and the existing detail-page return link working.
    selectRows('#projects .row', [...types, ...tags].join('|'), row => {
      const matchesType = !types.length || types.includes(row.kind);
      const matchesArea = !tags.length || row.tags?.split('|').some(tag => tags.includes(tag));
      return matchesType && matchesArea;
    }, update);
    refreshCount();
  }

  toggle.onclick = () => showOptions(panel.hidden);
  reset.onclick = () => {
    for (const button of choices) button.setAttribute('aria-pressed', 'false');
    applyProjects(true);
    toggle.focus({preventScroll: true});
  };
  projectFilters.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden) return;
    showOptions(false);
    toggle.focus({preventScroll: true});
  });
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(initial.includes(button.value)));
    button.onclick = () => {
      const selected = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!selected));
      applyProjects(true);
    };
  }
  applyProjects(false);
}

const radios = all('.archive-picker input');
if (radios.length) {
  const apply = (choice,update) => {
    choice.checked = true;
    const value = choice.value === 'all' ? '' : choice.value;
    selectRows('#blog .postrow',value,row => row.kind + 's' === value,update);
  };
  radios.forEach(choice => choice.onchange = () => apply(choice,true));
  apply(radios.find(choice => choice.value === params.get('filter')) || radios[0],false);
}
const dialog = $('#viewer');
if (dialog?.showModal) {
  for (const link of all('.gallery a')) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = dialog.querySelector('img');
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      dialog.querySelector('a').href = link.href;
      dialog.showModal();
    };
  }
  dialog.onclick = event => { if (!event.target.closest('a')) dialog.close(); };
}
root.classList.add('ready');

function scopeDemo(id){
 const field=$(id+'level');
 function draw(){
 const level=Number(field.value),phase=Math.asin((level-1.5)/1.25),y=95-(level-1.5)*60;
 $(id+'trace').setAttribute('d',Array.from({length:601},(_,x)=>(x?'L':'M')+x+' '+(95-75*Math.sin((x-120)*Math.PI/60+phase)).toFixed(2)).join(' '));
 $(id+'cross').setAttribute('d','M0 '+y+'h600 M120 0v190');
 $(id+'pin').setAttribute('cy',y);field.nextElementSibling.textContent=level.toFixed(2)+' V';field.setAttribute('aria-valuetext',level.toFixed(2)+' volts')
 }
 field.oninput=draw;draw();
}
if ($('#level')) scopeDemo('#');

function thereminDemo(){
 const slider=$('#osc-frequency'), curve=$('#envelope'), result=$('#beat-result');
 function redraw(){
  const frequency=Number(slider.value), pitch=Math.abs(frequency-100000);
  const hz=n=>n.toLocaleString('en-US')+' Hz';
  result.textContent=hz(frequency)+' → '+hz(pitch);
  slider.setAttribute('aria-valuetext',hz(frequency)+', '+(pitch?hz(pitch)+' audio':'no beat'));
  const points=Array.from({length:601},(_,x)=>{
   const t=x/100000;
   return (x?'L':'M')+x+' '+(120-107*Math.abs(Math.cos(Math.PI*pitch*t))).toFixed(2);
  });
  curve.setAttribute('d',points.join(' '));
 }
 slider.oninput=redraw;redraw();
}
if ($('#osc-frequency')) thereminDemo();
