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
 document.documentElement.lang=en?'en':'ja';
 bilingual.forEach(([el,j,e])=>el.innerHTML=tr(j,e));
 pictures.forEach(([el,j,e])=>el.alt=tr(j,e));
 $('#ja').setAttribute('aria-pressed',!en);
 $('#en').setAttribute('aria-pressed',!!en);
 $('.toggle').setAttribute('aria-label',tr('メニュー','Menu'));
 $('.close').setAttribute('aria-label',tr('閉じる','Close'));
 $('#cards').innerHTML=tasks.map((t,i)=>'<button class="card" aria-haspopup="dialog">'+art(i)+'<span class="num">TASK 0'+(i+1)+'</span><strong>'+t.title+icon('arrow')+'</strong><span class="desc">'+t.summary[en]+'</span></button>').join('');
 document.querySelectorAll('.card').forEach((el,i)=>el.onclick=()=>taskDetail(i));
}
function show(kicker,title,html,top=''){
 $('#content').innerHTML=top+'<div class="details"><div class="overline">'+kicker+'</div><h2 id="dtitle">'+title+'</h2>'+html+'</div>';
 dialog.showModal();
 dialog.scrollTop=0;
}
function taskDetail(i){
 const t=tasks[i];
 show('Task 0'+(i+1),t.title,'<p>'+t.detail[en]+'</p>'+
 link(video(t),tr('2026年の競技配信を見る','Watch the 2026 competition'))+
 link('https://github.com/RoboCupAtHomeJP/AtHome2026/blob/main/rules/S-OPL/'+t.rule+'_ja.md',tr('2026年のルールと採点方法','2026 rules and scoring (Japanese)'))+
 link('https://github.com/RoboCupatHomeSim/'+t.repo+'-unity2',tr('Unityプロジェクト（ROS 2版）','Unity project for ROS 2')),art(i))
}
$('#lesson').onclick=()=>{
 show('Sample lesson',tr('どちらの「右」でしょう？','Whose right is it?'),'<p>'+tr('あなたは人を案内するロボットです。聞き手はあなたの正面に立ち、こちらを向いています。目標の本棚はあなたから見て右、聞き手から見て左にあります。どう伝えますか。','You are a robot facing the person you are guiding. The bookcase is on your right and on their left. What do you say?')+'</p>'+
 [tr('右側の本棚に進んでください。','Walk to the bookcase on the right.'),tr('あなたの左にある本棚に進んでください。','Walk to the bookcase on your left.')].map(label=>'<button class="answer" aria-pressed="false">'+label+'</button>').join('')+'<p role="status" id="feedback"></p>');
 const answers=[...dialog.querySelectorAll('.answer')];
 answers.forEach((b,i)=>b.onclick=()=>{
 answers.forEach(a=>a.setAttribute('aria-pressed',a===b));
 $('#feedback').textContent=i?tr('「あなたの左」と言えば、誰の視点かが明確です。相手が振り向いたら、左右の代わりに「窓の横」などの目印も使えます。','“On your left” makes the frame of reference explicit. If the listener turns, a fixed landmark such as “next to the window” can help.'):tr('ロボットから見ると右ですが、相手から見ると逆です。誰にとっての右かを明示して、もう一度試してみましょう。','It is on your right, but the listener faces the other way. Try naming the listener’s perspective explicitly.');
 });
};
$('#videos').onclick=()=>show('JapanOpen 2026',tr('競技配信アーカイブ','Competition videos'),tasks.map(t=>link(video(t),t.title+' · YouTube')).join(''));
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
 const active=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2?anchors[4]:anchors.filter(a=>$(a.hash).getBoundingClientRect().top<=115).pop();
 anchors.forEach(a=>a.classList.toggle('active',a===active));
}
document.querySelectorAll('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
window.addEventListener('scroll',highlight,{passive:true});
language(false);
highlight();
