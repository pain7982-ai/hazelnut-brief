const state = { category:'전체', tag:'전체', q:'', sort:'new' };
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
function star(n){ return '★'.repeat(n)+'☆'.repeat(3-n); }
function allTags(){ return [...new Set(HAZELNUT_NEWS.flatMap(a=>a.tags))].sort((a,b)=>a.localeCompare(b,'ko')); }
function statusBadge(a){ return a.status==='confirmed' ? '<span class="badge ok">본문 확인</span>' : '<span class="badge wait">확인 필요</span>'; }
function visual(a){
  const v=a.visual || {label:a.category,kicker:a.oneLine,emoji:'📰'};
  return `<div class="visual"><div class="preview"><div class="label">${v.label}</div><div class="emoji">${v.emoji||'📰'}</div><div class="kicker">${v.kicker}</div></div></div>`;
}
function card(a){
 return `<article class="card" data-id="${a.id}">${visual(a)}<div class="cardBody"><div class="meta"><span class="badge cat">${a.category}</span><span class="badge">중요도 ${star(a.importance)}</span>${statusBadge(a)}</div><h3 class="title">${a.title}</h3><p class="oneLine">${a.oneLine}</p><div class="cardFooter"><div class="tags">${a.tags.slice(0,3).map(t=>`<span>#${t}</span>`).join('')}</div><button class="openBtn" data-open="${a.id}">자세히</button></div></div></article>`;
}
function match(a){
 const text=[a.title,a.source,a.category,a.oneLine,a.background,a.debate,...a.tags,...a.summary,...a.issues,Object.values(a.positions).join(' ')].join(' ').toLowerCase();
 return (state.category==='전체'||a.category===state.category) && (state.tag==='전체'||a.tags.includes(state.tag)) && (!state.q||text.includes(state.q.toLowerCase()));
}
function filtered(){
 let arr=HAZELNUT_NEWS.filter(match);
 arr.sort((a,b)=> state.sort==='important' ? b.importance-a.importance || b.date.localeCompare(a.date) : b.date.localeCompare(a.date));
 return arr;
}
function renderStats(arr=HAZELNUT_NEWS){
 $('#statArticles').textContent=arr.length; $('#statDates').textContent=new Set(arr.map(a=>a.date)).size; $('#statCats').textContent=new Set(arr.map(a=>a.category)).size; $('#statTags').textContent=allTags().length;
}
function renderChips(){
 const cats=['전체','정치·법','경제·산업','국제','사회·문화'];
 $('#catChips').innerHTML=cats.map(c=>`<button class="chip ${state.category===c?'active':''}" data-cat="${c}">${c}</button>`).join('');
 $('#tagCloud').innerHTML=['전체',...allTags()].map(t=>`<button class="tagBtn ${state.tag===t?'active':''}" data-tag="${t}">${t==='전체'?'전체':'#'+t}</button>`).join('');
}
function render(){
 renderChips();
 const arr=filtered(); renderStats(HAZELNUT_NEWS); $('#resultText').textContent = `${arr.length}개 기사 표시 중`;
 const byDate=arr.reduce((m,a)=>{(m[a.date]??=[]).push(a);return m;},{});
 const html=Object.entries(byDate).map(([date,items],i)=>`<section class="dateSection ${i>1?'closed':''}"><button class="dateBtn"><h3>${date} 브리핑</h3><span>${items.length}개 · ${i>1?'열기':'닫기'}</span></button><div class="dateContent">${items.map(card).join('')}</div></section>`).join('');
 $('#briefings').innerHTML=html; $('#empty').style.display=arr.length?'none':'block';
 $('#issueList').innerHTML=arr.filter(a=>a.importance>=3).slice(0,3).map(a=>`<li><b>${a.category}</b> · ${a.title}</li>`).join('') || '<li>중요도 높은 기사가 아직 없습니다.</li>';
 bindDynamic();
}
function bindDynamic(){
 $$('#catChips .chip').forEach(b=>b.onclick=()=>{state.category=b.dataset.cat;render();});
 $$('#tagCloud .tagBtn').forEach(b=>b.onclick=()=>{state.tag=b.dataset.tag;render();});
 $$('.dateBtn').forEach(btn=>btn.onclick=()=>{const sec=btn.closest('.dateSection');sec.classList.toggle('closed');btn.querySelector('span').textContent=btn.querySelector('span').textContent.replace(sec.classList.contains('closed')?'닫기':'열기', sec.classList.contains('closed')?'열기':'닫기');});
 $$('[data-open]').forEach(b=>b.onclick=()=>openModal(b.dataset.open));
}
function openModal(id){
 const a=HAZELNUT_NEWS.find(x=>x.id===id); if(!a)return;
 $('#modalContent').innerHTML=`<div class="modalHead"><div><div class="meta"><span class="badge cat">${a.category}</span><span class="badge">${a.date}</span><span class="badge">${a.source}</span><span class="badge">${star(a.importance)}</span>${statusBadge(a)}</div><h2>${a.title}</h2><a class="sourceLink" href="${a.url}" target="_blank" rel="noreferrer">원문/보관 링크 열기</a></div><button class="close" id="closeModal">×</button></div><div class="modalBody"><div class="detailGrid"><section class="detail"><h3>1. 3줄 요약</h3><ul>${a.summary.map(x=>`<li>${x}</li>`).join('')}</ul></section><section class="detail"><h3>2. 배경지식</h3><p>${a.background}</p></section><section class="detail"><h3>3. 쟁점 정리</h3><ul>${a.issues.map(x=>`<li>${x}</li>`).join('')}</ul></section><section class="detail"><h3>4. 각 입장</h3><ul>${Object.entries(a.positions).map(([k,v])=>`<li><b>${k}</b>: ${v}</li>`).join('')}</ul></section><section class="detail"><h3>5. 토론 포인트</h3><p>${a.debate}</p></section><section class="detail"><h3>6. 태그·메모</h3><p>${a.tags.map(t=>'#'+t).join(' ')}</p><p>${a.memo||''}</p></section></div></div>`;
 $('#modal').classList.add('open'); $('#closeModal').onclick=closeModal;
}
function closeModal(){ $('#modal').classList.remove('open'); }
function init(){
 $('#q').oninput=e=>{state.q=e.target.value;render();}; $('#sort').onchange=e=>{state.sort=e.target.value;render();};
 $('#openAll').onclick=()=>{$$('.dateSection').forEach(s=>s.classList.remove('closed'));}; $('#closeAll').onclick=()=>{$$('.dateSection').forEach(s=>s.classList.add('closed'));};
 $('#modal').onclick=e=>{ if(e.target.id==='modal') closeModal(); };
 render();
}
document.addEventListener('DOMContentLoaded', init);
