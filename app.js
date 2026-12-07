const $ = id => document.getElementById(id);
const d = portfolio;
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = values => values.map(x => '<span class="tag">'+esc(x)+'</span>').join('');
const links = [['home','홈'],['about','소개'],['history','이력'],['projects','프로젝트'],['core','역량'],['trouble','트러블슈팅'],['contact','연락처']];
$('nav').innerHTML=links.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('');
$('brand').textContent=d.latin.split(' ')[0].toLowerCase();
['name','latin','role'].forEach(id=>$(id).textContent=d[id]);
$('slogan').innerHTML=esc(d.slogan).replace('백엔드 개발자','<em>백엔드 개발자</em>');
$('location').textContent='⌖  '+d.location;
$('resume').href=d.resume;
$('art').innerHTML='<img alt="'+(d.photo?'프로필 사진':'터미널 화면과 서버를 그린 프로필 일러스트')+'" src="'+esc(d.photo||'assets/profile.svg')+'">';
$('badges').innerHTML=tags(d.keywords);
let saved;
try{saved=localStorage.getItem('theme')}catch{}
function theme(value){document.documentElement.dataset.theme=value;$('theme').textContent=value==='dark'?'☀':'☾';$('theme').ariaLabel=value==='dark'?'라이트 모드 전환':'다크 모드 전환'}
theme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('theme').onclick=()=>{const value=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(value);try{localStorage.setItem('theme',value)}catch{}};
function menu(open){$('nav').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open);$('menu').ariaLabel=open?'메뉴 닫기':'메뉴 열기'}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
$('nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function mark(){let current='home';document.querySelectorAll('main section').forEach(s=>{if(s.getBoundingClientRect().top<=125)current=s.id});if(current==='skills')current='about';if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)current='contact';document.querySelectorAll('nav a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',mark,{passive:true});mark();
$('nodes').innerHTML=d.flow.map((x,i)=>'<button class="node" data-step="'+i+'">'+esc(x[0])+'</button>').join('');
function step(i){const [name,title,desc,code,lang]=d.flow[i];document.querySelectorAll('.node').forEach((n,j)=>n.setAttribute('aria-pressed',j===i));$('flowDetail').innerHTML='<div><h3>'+esc(name)+' · '+esc(title)+'</h3><p>'+esc(desc)+'</p></div><div class="code"><small>'+esc(lang)+'</small><pre><code>'+esc(code)+'</code></pre></div>'}
$('nodes').onclick=e=>{if(e.target.matches('.node'))step(Number(e.target.dataset.step))};step(0);
const icons=['{ }','DB','&lt;/&gt;','SQL'];
$('skillGrid').innerHTML=d.skills.map(([title,primary,other,desc],i)=>'<article class="card"><span class="icon">'+icons[i]+'</span><h3>'+esc(title)+'</h3><strong>'+esc(primary)+'</strong><small>'+esc(other)+'</small><p>'+esc(desc)+'</p></article>').join('');
$('summary').innerHTML=tags(d.keywords)+'<strong>자격 · '+esc(d.credential)+'</strong>';
$('timeline').innerHTML=[[d.activities,'프로젝트 활동'],[d.education,'학력 및 자격']].map(([entries,title])=>'<article class="timeline"><h3>'+title+'</h3>'+entries.map(([time,name,desc])=>'<div class="entry"><small>'+esc(time)+'</small><b>'+esc(name)+'</b><p>'+esc(desc)+'</p></div>').join('')+'</article>').join('');
const filters=['전체',...new Set(d.projects.map(x=>x.kind))];
$('filters').innerHTML=filters.map((f,i)=>'<button class="filter" data-filter="'+i+'">'+esc(f)+'</button>').join('');
function projects(filter){document.querySelectorAll('.filter').forEach(b=>b.setAttribute('aria-pressed',filters[b.dataset.filter]===filter));$('projectGrid').innerHTML=d.projects.map((p,i)=>filter==='전체'||filter===p.kind?'<article class="card"><img class="thumb" src="assets/'+esc(p.art)+'.svg" alt=""><h3>'+esc(p.name)+'</h3><p>'+esc(p.short).replace('\n','<br>')+'</p><div class="tags">'+tags(p.tags)+'</div><div class="actions"><button class="detail" data-project="'+i+'">상세보기</button><a href="'+esc(p.url)+'">GitHub ↗</a></div></article>':'').join('')}
$('filters').onclick=e=>{if(e.target.matches('.filter'))projects(filters[e.target.dataset.filter])};projects('전체');
const list=(labels,values)=>'<dl>'+labels.map((l,i)=>'<dt>'+esc(l)+'</dt><dd>'+esc(values[i])+'</dd>').join('')+'</dl>';
function modal(title,content){$('body').innerHTML='<h2 id="modalTitle">'+esc(title)+'</h2>'+content;$('modal').showModal()}
$('projectGrid').onclick=e=>{if(e.target.matches('.detail')){const p=d.projects[e.target.dataset.project];modal(p.name,list(['문제 정의','담당 역할','아키텍처','구현 기능'],p.details))}};
$('close').onclick=()=>$('modal').close();
$('modal').onclick=e=>{if(e.target===$('modal')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
$('competencies').innerHTML=d.competencies.map((x,i)=>'<button class="core" data-core="'+i+'"><span class="icon">'+icons[i]+'</span>'+esc(x[0])+'<span>↗</span></button>').join('');
$('competencies').onclick=e=>{const b=e.target.closest('button');if(b){const [title,...items]=d.competencies[b.dataset.core];modal(title,list(['설명','적용 프로젝트'],items))}};
$('troubles').innerHTML=d.trouble.map(([title,p,...items])=>'<article class="card"><p class="label">'+esc(p)+'</p><h3>'+esc(title)+'</h3>'+list(['1. 문제','2. 해결','3. 결과'],items)+'</article>').join('');
$('contactLinks').innerHTML='<a href="mailto:'+esc(d.email)+'">'+esc(d.email)+' ↗</a><button id="copy">이메일 복사</button><a href="'+esc(d.github)+'">GitHub ↗</a><a href="'+esc(d.blog)+'">기술 블로그 ↗</a>';
let timer;
$('copy').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(d.email)}catch{const t=document.createElement('textarea');t.value=d.email;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove();$('copy').focus()}$('toast').textContent=ok?'이메일 주소를 복사했습니다.':'복사할 주소: '+d.email;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3000)};
$('credit').textContent='© '+new Date().getFullYear()+' '+d.name+' · Backend Portfolio';
