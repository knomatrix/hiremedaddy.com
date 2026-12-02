(() => {
  'use strict';
  // Intentionally fictional companies and illustrative roles; never presented as live vacancies.
  const jobs = [
    {id:1,title:'Senior Product Designer',company:'Studio North',location:'London, UK',role:'Design',mode:'Hybrid',mark:'N',color:'#e8b18f'},
    {id:2,title:'Software Engineer, Platform',company:'Orbit Systems',location:'Remote, Global',role:'Engineering',mode:'Remote',mark:'O',color:'#b7c6ae'},
    {id:3,title:'Investment Analyst',company:'Meridian Capital',location:'Singapore',role:'Finance',mode:'On-site',mark:'M',color:'#c7b8e1'},
    {id:4,title:'Product Manager, Growth',company:'Form & Field',location:'New York, USA',role:'Product',mode:'Hybrid',mark:'F',color:'#e3cc9e'},
    {id:5,title:'Data Engineer',company:'Signal Labs',location:'Remote, Global',role:'Engineering',mode:'Remote',mark:'S',color:'#a4c9d2'},
    {id:6,title:'Brand Designer',company:'Daybreak Creative',location:'Remote, Global',role:'Design',mode:'Remote',mark:'D',color:'#eea5a3'}
  ];
  const $ = (q) => document.querySelector(q);
  const $$ = (q) => Array.from(document.querySelectorAll(q));
  const state = {role:'All',remote:false,savedOnly:false,query:'',saved:new Set()};
  const jobList = $('#job-list');
  const search = $('#job-search');
  const make = (tag, cls, value) => {const node=document.createElement(tag);if(cls)node.className=cls;if(value!==undefined)node.textContent=value;return node;};
  function render() {
    const q=state.query.trim().toLowerCase();
    const shown=jobs.filter(j=>(state.role==='All'||j.role===state.role)&&(!state.remote||j.mode==='Remote')&&(!state.savedOnly||state.saved.has(j.id))&&(!q||q.split(/\s+/).every(term=>[j.title,j.company,j.location,j.role,j.mode].join(' ').toLowerCase().includes(term))));
    $('#result-count').textContent=`${shown.length} sample ${shown.length===1?'opportunity':'opportunities'}`;
    $('#saved-count').textContent=state.saved.size;
    $$('.filter-set button').forEach(b=>{const selected=b.dataset.role===state.role;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
    $('#remote-filter').setAttribute('aria-pressed',String(state.remote));
    $('#saved-view').setAttribute('aria-pressed',String(state.savedOnly));
    $('#discover-view').classList.toggle('selected',!state.savedOnly);
    $('#discover-view').setAttribute('aria-pressed',String(!state.savedOnly));
    jobList.replaceChildren();
    if(!shown.length){const empty=make('div','empty-jobs');empty.append(make('strong','',state.savedOnly?'No matching saved jobs.':'No matching roles.'),make('span','',state.savedOnly?'Save a role or adjust your filters.':'Try another search or reset your filters.'));jobList.append(empty);return;}
    shown.forEach(j=>{
      const row=make('article','job-row');
      const logo=make('div','company-mark',j.mark);logo.style.setProperty('--jobcolor',j.color);logo.setAttribute('aria-hidden','true');
      const details=make('div','job-details');details.append(make('div','job-title',j.title),make('div','job-meta',`${j.company} · ${j.location}`));
      const tag=make('span','job-tag',j.mode);
      const saved=state.saved.has(j.id);const save=make('button','save-job',saved?'♥':'♡');save.type='button';save.dataset.job=String(j.id);save.setAttribute('aria-label',`${saved?'Remove saved':'Save'} ${j.title} at ${j.company}`);save.setAttribute('aria-pressed',String(saved));
      save.addEventListener('click',()=>{if(state.saved.has(j.id))state.saved.delete(j.id);else state.saved.add(j.id);render();jobList.querySelector(`[data-job="${j.id}"]`)?.focus({preventScroll:true});});
      row.append(logo,details,tag,save);jobList.append(row);
    });
  }
  $$('.filter-set button').forEach(b=>b.addEventListener('click',()=>{state.role=b.dataset.role;render();}));
  $('#remote-filter').addEventListener('click',()=>{state.remote=!state.remote;render();});
  $('#discover-view').addEventListener('click',()=>{state.savedOnly=false;render();});
  $('#saved-view').addEventListener('click',()=>{state.savedOnly=!state.savedOnly;render();});
  search.addEventListener('input',()=>{state.query=search.value;render();});
  $('#reset-filters').addEventListener('click',()=>{state.role='All';state.remote=false;state.savedOnly=false;state.query='';search.value='';render();});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')&&!document.activeElement?.isContentEditable){e.preventDefault();search.focus();}});
  const menu=$('.menu-button');const nav=$('#nav-links');
  function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');nav.classList.remove('is-open');}
  menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true'){closeMenu();return;}menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');nav.classList.add('is-open');});
  $$('#nav-links a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu();});
  $('#year').textContent=String(new Date().getFullYear());
  render();
  // Decorative scroll reveals are progressive enhancement; content is visible without JS.
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.09});
    $$('.section-heading,.feature-card,.how .steps,.access-panel').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('js-reveal');observer.observe(el);}});
  }
})();
