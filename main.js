const $=s=>document.querySelector(s);
const tasks=[
 {title:'Handyman',rule:'hm',repo:'handyman',video:'UpXSUm05UyE',
 summary:['言葉で頼まれたものを探し、持ってくる。','Find and bring back an object requested in words.'],
 detail:['「キッチンから青いカップを持ってきて」と頼まれたら、ロボットはどこを探すでしょうか。言葉から場所と物の特徴を読み取り、部屋を移動し、目的の物を見つけてつかみ、依頼した人のもとへ運びます。','“Bring me the blue cup from the kitchen.” The robot turns the request into a search plan, navigates through the home, identifies and grasps the right object, then returns it to the person.']},
 {title:'Interactive Cleanup',rule:'ic',repo:'interactive-cleanup',video:'gEWiv1Ts_KQ',
 summary:['人の指さしから、片づけるものと場所を読み取る。','Read pointing gestures to learn what goes where.'],
 detail:['最初の指さしで、テーブルに並ぶ物のうちどれを片づけるのかを判断します。次の指さしが示すのは、その物を置く場所です。ロボットはアバターの腕の向きと周囲の物の位置を手掛かりに、対象物を移動します。','The avatar points first at the object to move and then at its destination. The robot combines arm direction with the positions of nearby objects to work out what to pick up and where to put it.']},
 {title:'Human Navigation',rule:'hn',repo:'human-navigation',video:'07Fa6chx9n0',
 summary:['ロボットが言葉で案内し、人が物を探して運ぶ。','Guide a person in VR to find and move an object.'],
 detail:['この競技で部屋を歩くのは、VRヘッドセットを着けた人です。ロボットは、相手の立ち位置や見えている目印を考えながら、探す物と運ぶ場所を言葉で説明します。','A person wearing a VR headset does the walking. The robot has to choose landmarks the person can see and give clear spoken directions to help them locate the object and carry it to the right place.']}
];
const dialog=$('dialog'),nav=$('nav'),toggle=$('.toggle');
const icon=id=>'<svg class="ic" aria-hidden="true"><use href="#'+id+'"/></svg>';
const art=i=>'<span class="art" aria-hidden="true" style="--pos:'+i*50+'%"></span>';
const link=(url,label)=>'<a class="link" href="'+url+'" target="_blank" rel="noopener">'+label+icon('ext')+'</a>';
const video=t=>'https://youtube.com/live/'+t.video;
let en=0;
const tr=(ja,english)=>en?english:ja;
const bilingual=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.innerHTML,el.dataset.en]);
const pictures=[...document.querySelectorAll('[data-english-alt]')].map(el=>[el,el.alt,el.dataset.englishAlt]);
function language(english){
 en=+english;
 const url=new URL(location.href);
 if(en)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
 if(url.href!==location.href)try{history.replaceState(null,"",url)}catch(e){}
 document.querySelectorAll('a[href*="index.html"]').forEach(a=>{
 const href=a.getAttribute('href').replace('?lang=en','');
 a.setAttribute('href',en?href.replace('index.html','index.html?lang=en'):href)
 });

 document.documentElement.lang=en?'en':'ja';
 bilingual.forEach(([el,j,e])=>el.innerHTML=tr(j,e));
 pictures.forEach(([el,j,e])=>el.alt=tr(j,e));
 $('#ja').setAttribute('aria-pressed',!en);
 $('#en').setAttribute('aria-pressed',!!en);
 $('.toggle').setAttribute('aria-label',tr('メニュー','Menu'));
 $('.close').setAttribute('aria-label',tr('閉じる','Close'));
 if(!$('#cards'))return;
 $('#cards').innerHTML=tasks.map((t,i)=>`
  <article class="task" aria-labelledby="name-${t.rule}">
   <button class="card" type="button" aria-haspopup="dialog">
    ${art(i)}<span class="num">TASK 0${i+1}</span>
    <strong id="name-${t.rule}">${t.title}${icon('arrow')}</strong>
    <span class="desc">${t.summary[en]}</span>
   </button>
   <div class="task-links">${resources(t).map(r=>`
    <a class="${r.kind}" href="${r.url}" target="_blank" rel="noopener"
       aria-label="${r.short} · ${t.title} · ${r.label}" title="${r.label}">${icon(r.symbol)}${r.short}</a>`).join('')}</div>
  </article>`).join('');
 document.querySelectorAll('.card').forEach((el,i)=>el.onclick=()=>taskDetail(i));
}
function show(kicker,title,html,top=''){
 $('#content').innerHTML=top+'<div class="details"><div class="overline">'+kicker+'</div><h2 id="dtitle">'+title+'</h2>'+html+'</div>';
 dialog.showModal();
 dialog.scrollTop=0;
}
function resources(t){
 const intro=$('#'+t.rule+'-video');
 return [
  {kind:'digest',symbol:'play',url:intro?.href,short:tr('30秒動画','30s video'),
   label:tr('30秒の競技紹介を見る（YouTube）','Watch the 30-second overview (in Japanese)')},
  {kind:'replay',symbol:'screen',url:video(t),short:tr('配信全編','Full replay'),
   label:tr('2026年の競技配信を見る（全編）','Watch the full 2026 competition')},
  {kind:'rules',symbol:'book',url:'https://github.com/RoboCupAtHomeJP/AtHome2026/blob/main/rules/S-OPL/'+t.rule+'_ja.md',
   short:tr('ルール・採点','Rules & scoring'),label:tr('2026年のルールと採点方法','2026 rules and scoring (Japanese)')},
  {kind:'unity',symbol:'git',url:'https://github.com/RoboCupatHomeSim/'+t.repo+'-unity2',
   short:'Unity (ROS 2)',label:tr('Unityプロジェクト（ROS 2版）','Unity project for ROS 2')}
 ].filter(r=>r.url);
}
function taskDetail(i){
 const t=tasks[i];
 show('Task 0'+(i+1),t.title,'<p>'+t.detail[en]+'</p>'+
  resources(t).map(r=>link(r.url,r.label)).join(''),art(i))
}
if($('#videos'))$('#videos').onclick=()=>show('JapanOpen 2026',tr('競技配信アーカイブ','Competition videos'),tasks.map(t=>link(video(t),t.title+' · YouTube')).join(''));
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close()}};
$('#ja').onclick=()=>language(false);
$('#en').onclick=()=>language(true);
function menu(open){
 nav.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',open);
 toggle.innerHTML=icon(open?'cross':'menu');
}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!toggle.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
const anchors=[...nav.querySelectorAll('a')];
function highlight(){
 const active=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2?anchors.at(-1):anchors.filter(a=>a.hash && $(a.hash).getBoundingClientRect().top<=115).pop();
 anchors.forEach(a=>a.classList.toggle('active',a===active));
}
document.querySelectorAll('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
if($('#about')){
 window.addEventListener('scroll',highlight,{passive:true});
 highlight();
}
language(new URLSearchParams(location.search).get('lang')==='en');
window.addEventListener('pageshow',()=>language(new URLSearchParams(location.search).get('lang')==='en'));
document.querySelectorAll('details.edition').forEach(d=>d.addEventListener('toggle',()=>{
 if(!d.open)return;
 document.querySelectorAll('details.edition[open]').forEach(other=>{if(other!==d)other.open=false});
 requestAnimationFrame(()=>{if(d.getBoundingClientRect().top<80)d.scrollIntoView({block:'start'})});
}));
const jumpToYear=()=>{let el=document.getElementById(location.hash.slice(1));if(el?.matches('details.edition'))el.open=true};
jumpToYear();
window.addEventListener('hashchange',jumpToYear);

