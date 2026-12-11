// ===== STATE =====
let U=null,runInt=null,runStart=null,runMs=0,runKm=0,runOn=false,woLevel='beginner';
// ===== INIT =====
document.addEventListener('DOMContentLoaded',()=>{
  loadU();initHome();initJobs();initTests();initEligSelects();initExercises();initWorkout();initGamification();initRecruit();initNotifs();uiInit();
  window.addEventListener('scroll',()=>{document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50)});
  document.addEventListener('click',e=>{if(!e.target.closest('#navUser'))document.getElementById('dropMenu').classList.remove('open')});
});

// ===== NAVIGATION =====
function go(p){
  document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
  let el=document.getElementById('p-'+p);
  if(el){el.classList.add('active');el.classList.add('fade-in')}
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a.dataset.p===p));
  window.scrollTo({top:0,behavior:'smooth'});
  document.getElementById('mobMenu').classList.remove('open');
  document.getElementById('dropMenu').classList.remove('open');
  if(p==='dashboard')updDash();
  if(p==='profile')updProfile();
  if(p==='fitness-score')calcFitness();
  if(p==='admin')adminDash();
  if(p==='progress')renderProgBars();
  if(p==='running')renderRunHistory();
}

// ===== TOAST =====
function toast(msg,type='info'){
  let c=document.getElementById('toastBox'),t=document.createElement('div');
  t.className='toast '+type;
  let ic={info:'ℹ️',success:'✅',error:'❌',warning:'⚠️'};
  t.innerHTML='<span>'+(ic[type]||'ℹ️')+'</span><span style="flex:1">'+msg+'</span>';
  c.appendChild(t);
  setTimeout(()=>{t.style.animation='slideOut .3s ease forwards';setTimeout(()=>t.remove(),300)},3500);
}

// ===== HOME =====
function initHome(){
  document.getElementById('popularJobs').innerHTML=JOBS_DATA.slice(0,6).map(j=>jobCard(j)).join('');
  document.getElementById('homeTests').innerHTML=PHYSICAL_TESTS.slice(0,6).map(t=>'<div class="card" style="text-align:center;cursor:pointer" onclick="go(\'tests\')"><div class="card-icon">'+t.icon+'</div><h3>'+t.name+'</h3><p>'+t.desc+'</p></div>').join('');
  let faqs=[
    {q:'What is PhysiNova?',a:'PhysiNova is an AI-powered platform that helps you prepare for government job physical tests with personalized training plans, progress tracking, and mock tests.'},
    {q:'How does the AI Fitness Coach work?',a:'Our AI analyzes your current fitness level, target job requirements, and performance history to generate personalized workout and running plans.'},
    {q:'Is this platform free?',a:'Yes! PhysiNova provides all features including AI coaching, mock tests, and progress tracking completely free.'},
    {q:'Can I track my progress over time?',a:'Absolutely. Our Progress Tracker records your running, push-ups, sit-ups, pull-ups, and other metrics with visual graphs.'},
    {q:'How accurate is the Eligibility Checker?',a:'Uses official physical requirements for each job. Always verify with official recruitment notifications for current requirements.'},
    {q:'Can I prepare for multiple jobs at once?',a:'Yes, you can set one primary target job but also compare requirements for multiple jobs in the Jobs section.'}
  ];
  document.getElementById('faqBox').innerHTML=faqs.map((f,i)=>'<div class="faq-item" onclick="this.classList.toggle(\'open\')"><div class="faq-q">'+f.q+' <span class="faq-arrow">▼</span></div><div class="faq-a">'+f.a+'</div></div>').join('');
}

function searchJobs(q){
  if(q.length<2)return;
  go('jobs');
  setTimeout(()=>{document.querySelectorAll('#jobsList .job-card').forEach(c=>{c.style.display=c.textContent.toLowerCase().includes(q.toLowerCase())?'':'none'})},100);
}

// ===== JOBS =====
function initJobs(){
  let cats=['all',...new Set(JOBS_DATA.map(j=>j.category))];
  document.getElementById('jobTabs').innerHTML=cats.map(c=>'<button class="tab '+(c==='all'?'active':'')+'" onclick="filterJobs(\''+c+'\',this)">'+(c==='all'?'All Jobs':c)+'</button>').join('');
  renderJobs('all');
}
function filterJobs(cat,btn){document.querySelectorAll('#jobTabs .tab').forEach(t=>t.classList.remove('active'));if(btn)btn.classList.add('active');renderJobs(cat)}
function renderJobs(cat){
  let jobs=cat==='all'?JOBS_DATA:JOBS_DATA.filter(j=>j.category===cat);
  document.getElementById('jobsList').innerHTML=jobs.map(j=>jobCard(j)).join('');
}
function jobCard(j){
  return '<div class="job-card" onclick="jobDetail(\''+j.id+'\')"><div class="j-icon">'+j.icon+'</div><h3>'+j.name+'</h3><span class="j-cat">'+j.category+'</span><div class="det"><div class="det-row"><span class="det-lbl">Age</span><span class="det-val">'+j.age.min+'-'+j.age.max+' yrs</span></div><div class="det-row"><span class="det-lbl">Height (M)</span><span class="det-val">'+j.height.male+' cm</span></div><div class="det-row"><span class="det-lbl">Running</span><span class="det-val">'+j.running.distance+' in '+j.running.time+'</span></div></div></div>';
}
function jobDetail(id){
  let j=JOBS_DATA.find(x=>x.id===id);if(!j)return;
  document.getElementById('jdHdr').innerHTML='<div style="font-size:3rem;margin-bottom:.5rem">'+j.icon+'</div><h1>'+j.name+'</h1><p>'+j.category+' • Physical Test Requirements</p>';
  let rows=[['Age',j.age.min+' - '+j.age.max+' years'],['Education',j.education],['Height (Male)',j.height.male+' cm'],['Height (Female)',j.height.female+' cm'],['Weight (Male)',j.weight.male+' kg'],['Weight (Female)',j.weight.female+' kg']];
  if(j.chest.male)rows.push(['Chest (Male)',j.chest.male+' cm (min)']);
  let phys=[['Running',j.running.distance+' in '+j.running.time],['Long Jump',j.longJump],['High Jump',j.highJump]];
  document.getElementById('jdContent').innerHTML=`
    <div class="g2">
      <div class="card" style="padding:2rem"><h3 style="margin-bottom:1.5rem">📋 Eligibility Requirements</h3>${rows.map(r=>'<div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span style="color:var(--txt2)">'+r[0]+'</span><span style="font-weight:700">'+r[1]+'</span></div>').join('')}</div>
      <div class="card" style="padding:2rem"><h3 style="margin-bottom:1.5rem">🏃 Physical Tests</h3>${phys.map(p=>'<div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span style="color:var(--txt2)">'+p[0]+'</span><span style="font-weight:700">'+p[1]+'</span></div>').join('')}
        <h4 style="margin-top:1.5rem;margin-bottom:.75rem">Test Items:</h4>
        <ul style="list-style:none">${j.physicalTests.map(t=>'<li style="padding:.5rem 0;border-bottom:1px solid var(--bdr)">✅ '+t+'</li>').join('')}</ul>
      </div>
    </div>
    <div class="card" style="padding:2rem;margin-top:1.5rem"><h3 style="margin-bottom:1.5rem">📝 Selection Process</h3>
      <div style="display:flex;gap:1rem;flex-wrap:wrap">${j.selectionProcess.map((s,i)=>'<div style="display:flex;align-items:center;gap:.5rem;padding:.75rem 1.25rem;background:var(--bg);border-radius:var(--rs);border:1px solid var(--bdr)"><span style="background:var(--pri);color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem">'+(i+1)+'</span><span style="font-weight:600">'+s+'</span></div>').join('')}</div>
    </div>
    <div style="text-align:center;margin-top:2rem"><button class="btn btn-pri" onclick="go(\'eligibility\')">🎯 Check Your Eligibility for ${j.name}</button></div>`;
  go('job-detail');
}

// ===== PHYSICAL TESTS =====
function initTests(){
  document.getElementById('testsContent').innerHTML=PHYSICAL_TESTS.map(t=>`
    <div class="card" style="padding:2rem;margin-bottom:1.5rem">
      <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem"><span style="font-size:3rem">${t.icon}</span><div><h2>${t.name}</h2><p style="color:var(--txt2)">${t.desc}</p></div></div>
      <div class="g2">
        <div><h4 style="margin-bottom:.75rem">Performance Standards</h4>
          ${t.standards.map(s=>'<div style="display:flex;align-items:center;gap:.75rem;padding:.5rem 0;border-bottom:1px solid var(--bdr)"><span style="width:12px;height:12px;border-radius:50%;background:'+s.color+';flex-shrink:0"></span><span style="font-weight:600;width:80px">'+s.level+'</span><span style="color:var(--txt2)">'+s.value+'</span></div>').join('')}
          <h4 style="margin-top:1rem;margin-bottom:.5rem">Target Muscles</h4>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap">${t.muscles.map(m=>'<span style="padding:.25rem .75rem;background:rgba(37,99,235,.1);color:var(--pri);border-radius:50px;font-size:.8rem;font-weight:600">'+m+'</span>').join('')}</div>
        </div>
        <div><h4 style="margin-bottom:.75rem">Instructions</h4><ul style="list-style:none">${t.instructions.map(i=>'<li style="padding:.5rem 0;border-bottom:1px solid var(--bdr);display:flex;gap:.5rem">✅ '+i+'</li>').join('')}</ul></div>
      </div>
    </div>`).join('');
}

// ===== ELIGIBILITY =====
function initEligSelects(){
  let s=document.getElementById('eJob'),a=document.getElementById('aiJob'),p=document.getElementById('pTarget');
  JOBS_DATA.forEach(j=>{s.innerHTML+='<option value="'+j.id+'">'+j.icon+' '+j.name+'</option>';a.innerHTML+='<option value="'+j.id+'">'+j.icon+' '+j.name+'</option>';if(p)p.innerHTML+='<option value="'+j.id+'">'+j.icon+' '+j.name+'</option>'});
}
function checkElig(){
  let age=+document.getElementById('eAge').value,gen=document.getElementById('eGender').value,h=+document.getElementById('eHeight').value,w=+document.getElementById('eWeight').value,ch=+document.getElementById('eChest').value,run=+document.getElementById('eRun').value,edu=document.getElementById('eEdu').value,jid=document.getElementById('eJob').value;
  if(!age||!gen||!h||!w||!jid){toast('Please fill all required fields','warning');return}
  let j=JOBS_DATA.find(x=>x.id===jid);if(!j)return;
  let issues=[],ok=true;
  if(age<j.age.min||age>j.age.max){ok=false;issues.push({i:'❌',t:'Age '+age+' is outside range '+j.age.min+'-'+j.age.max+' years.'})}else issues.push({i:'✅',t:'Age '+age+' is within required range.'});
  let rH=gen==='male'?j.height.male:j.height.female;
  if(h<rH){ok=false;issues.push({i:'❌',t:'Height '+h+'cm is below required '+rH+'cm.'})}else issues.push({i:'✅',t:'Height '+h+'cm meets the requirement.'});
  let rW=gen==='male'?j.weight.male:j.weight.female;
  if(w<rW)issues.push({i:'⚠️',t:'Weight '+w+'kg is below recommended '+rW+'kg.'});
  else issues.push({i:'✅',t:'Weight '+w+'kg is acceptable.'});
  if(j.chest.male&&gen==='male'&&ch&&ch<j.chest.male)issues.push({i:'⚠️',t:'Chest '+ch+'cm is below recommended '+j.chest.male+'cm.'});
  else if(j.chest.male&&gen==='male')issues.push({i:'✅',t:'Chest measurement is acceptable.'});
  if(run){let rT=parseFloat(j.running.time);if(run>rT){ok=false;issues.push({i:'❌',t:'Running time '+run+'min exceeds required '+j.running.time+'.'})}else issues.push({i:'✅',t:'Running time '+run+'min meets requirement.'})}
  let eLevels={'10th':1,'12th':2,'graduate':3},rEdu=j.education.toLowerCase().includes('graduate')?'graduate':j.education.toLowerCase().includes('12th')?'12th':'10th';
  if(edu&&eLevels[edu]<eLevels[rEdu]){ok=false;issues.push({i:'❌',t:'Education does not meet: '+j.education+'.'})}
  else if(edu)issues.push({i:'✅',t:'Education qualification meets requirement.'});
  document.getElementById('eligResult').innerHTML='<div class="elig-result '+(ok?'eligible':'not-eligible')+'"><h3>'+(ok?'🟢 You are ELIGIBLE!':'🔴 You are NOT Eligible')+'</h3><p style="font-weight:600">'+j.icon+' '+j.name+'</p><ul>'+issues.map(x=>'<li>'+x.i+' '+x.t+'</li>').join('')+'</ul>'+(ok?'<p style="margin-top:1rem;font-weight:600">Great! Start training now!</p>':'<p style="margin-top:1rem;font-weight:600">Work on the areas marked above. You can improve!</p>')+'</div>';
}

// ===== AI COACH =====
function genAIPlan(){
  let jid=document.getElementById('aiJob').value,run=+document.getElementById('aiRun').value,push=+document.getElementById('aiPush').value,pull=+document.getElementById('aiPull').value,sit=+document.getElementById('aiSit').value,jump=+document.getElementById('aiJump').value,lvl=document.getElementById('aiLevel').value,days=+document.getElementById('aiDays').value;
  let j=JOBS_DATA.find(x=>x.id===jid);if(!j){toast('Select a target job','warning');return}
  let analysis=[],workouts=[],runPlan=[];
  let rT=parseFloat(j.running.time);
  if(run&&run>rT){analysis.push({icon:'🏃',title:'Running Needs Improvement',text:'Your '+run+'min is slower than required '+rT+'min. Start easy, gradually increase.',color:'#F59E0B'});runPlan.push('Week 1-2: 3km easy pace');runPlan.push('Week 3-4: 3km moderate pace');runPlan.push('Week 5-6: 4km with tempo runs');runPlan.push('Week 7-8: 5km target pace')}
  else if(run){analysis.push({icon:'🏃',title:'Running is Good!',text:'Your '+run+'min meets requirement. Maintain regular practice.',color:'#16A34A'});runPlan.push('Maintain 5km runs 3x/week');runPlan.push('Include interval training');runPlan.push('Add tempo runs')}
  if(push<20){analysis.push({icon:'💪',title:'Push-ups: Beginner',text:'At '+push+' reps, focus on building strength.',color:'#F59E0B'});workouts.push('Push-up Progression: 3x10 Regular, 3x8 Diamond, 3x10 Incline')}
  else if(push<35){analysis.push({icon:'💪',title:'Push-ups: Good',text:'At '+push+' reps, push for 40+.',color:'#2563EB'});workouts.push('Push-up Challenge: 4x15 Regular, 3x12 Decline, 3x10 Clap')}
  else{analysis.push({icon:'💪',title:'Push-ups: Excellent!',text:'At '+push+' reps, outstanding!',color:'#16A34A'})}
  if(pull<5){analysis.push({icon:'🏋️',title:'Pull-ups: Needs Work',text:'At '+pull+' reps, practice dead hangs and assisted pull-ups.',color:'#F59E0B'});workouts.push('Pull-up Training: Dead Hang 3x20s, Negatives 3x5, Band-Assisted 3x8')}
  else if(pull<10){analysis.push({icon:'🏋️',title:'Pull-ups: Developing',text:'At '+pull+' reps, work towards 12+.',color:'#2563EB'});workouts.push('Pull-up Training: 4xMax, 3x8 Wide Grip, 3x6 Chin-ups')}
  else{analysis.push({icon:'🏋️',title:'Pull-ups: Excellent!',text:'At '+pull+' reps, outstanding strength!',color:'#16A34A'})}
  if(sit<30){analysis.push({icon:'🧘',title:'Core: Developing',text:'At '+sit+' reps, build core endurance.',color:'#F59E0B'});workouts.push('Core: 3x20 Crunches, 3x30s Plank, 3x15 Leg Raises')}
  else{analysis.push({icon:'🧘',title:'Core: Good',text:'At '+sit+' reps, solid core!',color:'#16A34A'})}
  if(jump&&jump<4){analysis.push({icon:'🦘',title:'Long Jump: Practice Needed',text:'At '+jump+'m, work on explosive power.',color:'#F59E0B'});workouts.push('Jump Training: Box Jumps 3x10, Jump Squats 3x12, Broad Jumps 3x8')}
  else if(jump){analysis.push({icon:'🦘',title:'Long Jump: Good!',text:'At '+jump+'m, performing well!',color:'#16A34A'})}
  let wp=genWeekPlan(lvl,days);
  document.getElementById('aiResult').innerHTML=`
    <div class="card" style="padding:2rem;margin-bottom:1.5rem"><h2 style="margin-bottom:1.5rem">📊 Performance Analysis</h2><div class="g2">${analysis.map(a=>'<div style="padding:1.25rem;border-radius:var(--rs);border-left:4px solid '+a.color+';background:var(--bg)"><div style="font-size:1.5rem;margin-bottom:.5rem">'+a.icon+'</div><h4 style="margin-bottom:.25rem">'+a.title+'</h4><p style="font-size:.9rem;color:var(--txt2)">'+a.text+'</p></div>').join('')}</div></div>
    <div class="card" style="padding:2rem;margin-bottom:1.5rem"><h2 style="margin-bottom:1.5rem">📅 Your ${days}-Day/Week Plan</h2><div class="wt-timeline">${wp.map(w=>'<div class="wt-item"><div class="time">'+w.day+'</div><div class="activity">'+w.exercises.join(' → ')+'</div></div>').join('')}</div></div>
    ${runPlan.length?'<div class="card" style="padding:2rem;margin-bottom:1.5rem"><h2 style="margin-bottom:1rem">🏃 Running Progression</h2><ul style="list-style:none">'+runPlan.map(r=>'<li style="padding:.75rem 0;border-bottom:1px solid var(--bdr)">🏃 '+r+'</li>').join('')+'</ul></div>':''}
    <div class="card" style="padding:2rem"><h2 style="margin-bottom:1rem">💡 AI Recommendations</h2><ul style="list-style:none"><li style="padding:.5rem 0;border-bottom:1px solid var(--bdr)">💧 Drink 3-4 liters of water daily</li><li style="padding:.5rem 0;border-bottom:1px solid var(--bdr)">😴 Get 7-8 hours sleep</li><li style="padding:.5rem 0;border-bottom:1px solid var(--bdr)">🥗 Eat protein-rich diet</li><li style="padding:.5rem 0;border-bottom:1px solid var(--bdr)">📅 Train at least '+days+' days/week</li><li style="padding:.5rem 0;border-bottom:1px solid var(--bdr)">📝 Log progress daily</li><li style="padding:.5rem 0">🧘 Include stretching & recovery</li></ul></div>`;
  toast('AI Plan generated!','success');
}
function genWeekPlan(lvl,days){
  let plans={
    3:[{day:'Monday (Strength)',exercises:['Warm-up 10min','Push-ups 4x12','Squats 4x15','Core 10min','Stretching']},{day:'Wednesday (Running)',exercises:['Warm-up 5min','Running 20-30min','Cool-down 10min']},{day:'Friday (Endurance)',exercises:['Warm-up 10min','Pull-ups 3xMax','Lunges 3x12','Plank 3x45s','Jump Training 10min','Stretching']}],
    4:[{day:'Monday (Strength)',exercises:['Warm-up 10min','Push-ups 4x15','Pull-ups 3x8','Squats 4x20','Stretching']},{day:'Tuesday (Running)',exercises:['Warm-up 5min','Interval Running 25min','Cool-down 10min']},{day:'Thursday (Endurance)',exercises:['Warm-up 10min','Burpees 3x10','Jump Squats 3x12','Core 15min','Stretching']},{day:'Saturday (Recovery)',exercises:['Easy Walk 30min','Stretching 15min','Yoga 15min']}],
    5:[{day:'Monday (Upper)',exercises:['Warm-up 10min','Push-ups 5x15','Pull-ups 4x10','Dips 3x12','Core 10min']},{day:'Tuesday (Running)',exercises:['Warm-up 5min','Tempo Run 30min','Sprints 6x200m','Cool-down']},{day:'Wednesday (Lower)',exercises:['Squats 4x20','Lunges 4x12','Box Jumps 3x10','Calf Raises 3x20']},{day:'Thursday (Cardio)',exercises:['Interval Running 30min','Jumping Jacks 3x40','High Knees 3x30s']},{day:'Friday (Full Body)',exercises:['Warm-up 10min','Push-ups 4x15','Squats 4x15','Plank 3x60s','Jump Training','Stretching']}],
    6:[{day:'Monday (Push)',exercises:['Push-ups 5x20','Decline Push-ups 3x12','Dips 4x12','Core 15min']},{day:'Tuesday (Pull)',exercises:['Pull-ups 5x10','Wide Grip 3x8','Chin-ups 3x8','Rows 3x12']},{day:'Wednesday (Legs)',exercises:['Squats 5x20','Lunges 4x12','Box Jumps 4x12','Calf Raises 4x20']},{day:'Thursday (Running)',exercises:['Interval Training 35min','Sprints 8x200m','Tempo Run 2km']},{day:'Friday (Full Body)',exercises:['Push-ups 4x15','Pull-ups 4x8','Squats 4x15','Plank 3x90s','Burpees 3x10']},{day:'Saturday (Recovery)',exercises:['Easy Run 3km','Stretching 20min','Yoga 20min']}]
  };
  return plans[days]||plans[5];
}

// ===== WORKOUT =====
function initWorkout(){
  document.getElementById('woTabs').innerHTML=['beginner','intermediate','advanced'].map(l=>'<button class="tab '+(l==='beginner'?'active':'')+'" onclick="setWo(\''+l+'\',this)">'+l.charAt(0).toUpperCase()+l.slice(1)+'</button>').join('');
  setWo('beginner');
}
function setWo(l,btn){
  woLevel=l;
  if(btn){document.querySelectorAll('#woTabs .tab').forEach(t=>t.classList.remove('active'));btn.classList.add('active')}
  let p=WORKOUT_PLANS[l];
  document.getElementById('woTitle').textContent=p.name+' – '+p.weeks;
  document.getElementById('woTimeline').innerHTML=p.schedule.map(s=>'<div class="wt-item"><div class="time">'+s.time+'</div><div class="activity">'+s.activity+'</div><div class="dur">⏱ '+s.dur+'</div></div>').join('');
}

// ===== PROGRESS =====
function logProgress(){
  if(!U){toast('Please login first','warning');openModal('login');return}
  let d={date:new Date().toISOString(),run:+document.getElementById('pgRun').value||0,runT:+document.getElementById('pgRunT').value||0,push:+document.getElementById('pgPush').value||0,sit:+document.getElementById('pgSit').value||0,pull:+document.getElementById('pgPull').value||0,jump:+document.getElementById('pgJump').value||0};
  if(!U.progress)U.progress=[];
  U.progress.push(d);
  U.workoutDays=(U.workoutDays||0)+1;
  saveU();renderProgBars();toast('Progress saved!','success');
  ['pgRun','pgRunT','pgPush','pgSit','pgPull','pgJump'].forEach(id=>document.getElementById(id).value='');
}
function renderProgBars(){
  let c=document.getElementById('progBars');
  if(!U||!U.progress||!U.progress.length){c.innerHTML='<p style="color:var(--txt2);text-align:center;padding:2rem">Log progress to see stats.</p>';drawChart();return}
  let l=U.progress[U.progress.length-1];
  let ms=[{l:'Running',v:l.run||0,m:10,u:'km'},{l:'Push-ups',v:l.push||0,m:50,u:'reps'},{l:'Sit-ups',v:l.sit||0,m:60,u:'reps'},{l:'Pull-ups',v:l.pull||0,m:20,u:'reps'},{l:'Long Jump',v:l.jump||0,m:6,u:'m'}];
  c.innerHTML=ms.map(m=>{let p=Math.min(100,(m.v/m.m)*100),cl=p>=80?'green':p>=50?'blue':p>=30?'yellow':'red';return'<div style="margin-bottom:1rem"><div style="display:flex;justify-content:space-between;margin-bottom:.5rem"><span style="font-weight:600">'+m.l+'</span><span style="font-weight:700">'+m.v+' '+m.u+'</span></div><div class="pbar"><div class="pfill '+cl+'" style="width:'+p+'%"></div></div></div>'}).join('');
  drawChart();
}
function drawChart(){
  let cv=document.getElementById('progChart');if(!cv)return;
  let ctx=cv.getContext('2d'),w=cv.parentElement.offsetWidth;
  cv.width=w;cv.height=250;ctx.clearRect(0,0,w,250);
  let prog=(U&&U.progress)||[];
  if(prog.length<2){ctx.fillStyle='#64748B';ctx.font='14px Inter,sans-serif';ctx.textAlign='center';ctx.fillText('Log 2+ sessions to see chart',w/2,125);return}
  let last=prog.slice(-7),maxP=Math.max(...last.map(p=>p.push||0),1);
  let pad={t:30,r:20,b:40,l:50},cw=w-pad.l-pad.r,ch=250-pad.t-pad.b;
  ctx.strokeStyle='#E2E8F0';ctx.lineWidth=1;
  for(let i=0;i<=5;i++){let y=pad.t+(ch/5)*i;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke()}
  ctx.strokeStyle='#2563EB';ctx.lineWidth=3;ctx.beginPath();
  last.forEach((p,i)=>{let x=pad.l+(cw/(last.length-1))*i,y=pad.t+ch-((p.push||0)/maxP)*ch;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)});ctx.stroke();
  ctx.fillStyle='#2563EB';last.forEach((p,i)=>{let x=pad.l+(cw/(last.length-1))*i,y=pad.t+ch-((p.push||0)/maxP)*ch;ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill()});
  ctx.fillStyle='#64748B';ctx.font='12px Inter,sans-serif';ctx.textAlign='center';
  last.forEach((p,i)=>{let x=pad.l+(cw/(last.length-1))*i;ctx.fillText(new Date(p.date).toLocaleDateString('en',{month:'short',day:'numeric'}),x,250-10)});
}

// ===== FITNESS SCORE =====
function calcFitness(){
  let r=70,s=65,e=70,j=60;
  if(U&&U.progress&&U.progress.length){
    let l=U.progress[U.progress.length-1];
    r=Math.min(100,Math.round((l.run/5)*100))||70;
    s=Math.min(100,Math.round(((l.push||20)/40)*100));
    e=Math.min(100,Math.round(((l.sit||25)/50)*100));
    j=Math.min(100,Math.round(((l.jump||3.5)/5)*100));
  }
  let t=Math.round((r+s+e+j)/4),rot=(t/100)*360;
  document.getElementById('fsVal').textContent=t;
  document.querySelector('.score-circle').style.setProperty('--rot',rot+'deg');
  document.getElementById('fsR').textContent=r+'%';document.getElementById('fsRB').style.width=r+'%';
  document.getElementById('fsS').textContent=s+'%';document.getElementById('fsSB').style.width=s+'%';
  document.getElementById('fsE').textContent=e+'%';document.getElementById('fsEB').style.width=e+'%';
  document.getElementById('fsJ').textContent=j+'%';document.getElementById('fsJB').style.width=j+'%';
  let st,cl;
  if(t>=80){st='🟢 Excellent';cl='#16A34A'}else if(t>=60){st='🟡 Needs Improvement';cl='#F59E0B'}else{st='🔴 Weak';cl='#DC2626'}
  document.getElementById('fsStatus').textContent=st;document.getElementById('fsStatus').style.color=cl;
}

// ===== MOCK TEST =====
function startMock(){
  if(!U){toast('Please login first','warning');openModal('login');return}
  let tests=[
    {key:'run',name:'🏃 Running',target:'Run your target distance as fast as you can',lbl:'Time (minutes)',id:'mRun',step:'0.1'},
    {key:'push',name:'💪 Push-ups',target:'Do as many push-ups as possible',lbl:'Repetitions',id:'mPush',step:'1'},
    {key:'jump',name:'🦘 Long Jump',target:'3 attempts, enter best distance',lbl:'Best distance (m)',id:'mJump',step:'0.1'},
    {key:'sit',name:'🧘 Sit-ups',target:'Do as many sit-ups as possible in 1 minute',lbl:'Repetitions',id:'mSit',step:'1'}
  ];
  document.getElementById('mockBody').innerHTML=tests.map(t=>'<div class="mt-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem"><h3>'+t.name+'</h3><span style="font-weight:600;color:var(--txt2)">'+t.target+'</span></div><div class="fg"><label>'+t.lbl+'</label><input type="number" id="'+t.id+'" step="'+t.step+'" placeholder="Enter value"></div></div>').join('')+'<button class="btn btn-pri btn-lg btn-block" onclick="submitMock()">📝 Submit Mock Test</button>';
  document.getElementById('mockResult').innerHTML='';
}
function submitMock(){
  let rT=+document.getElementById('mRun').value||999,pC=+document.getElementById('mPush').value||0,jD=+document.getElementById('mJump').value||0,sC=+document.getElementById('mSit').value||0;
  let rS=rT<=20?20:rT<=25?18:rT<=30?15:rT<=35?12:8;
  let pS=pC>=40?20:pC>=30?17:pC>=20?14:pC>=15?11:8;
  let jS=jD>=5?20:jD>=4?17:jD>=3.5?14:jD>=3?11:8;
  let sS=sC>=40?20:sC>=30?17:sC>=20?14:sC>=15?11:8;
  let total=rS+pS+jS+sS;
  let cls=v=>v>=16?'green':v>=12?'yellow':'red';
  document.getElementById('mockBody').innerHTML='';
  document.getElementById('mockResult').innerHTML=`
    <div class="card" style="padding:2rem"><h2 style="margin-bottom:1.5rem;text-align:center">🧪 Mock Test Results</h2>
      <div class="g2">
        <div style="padding:1rem"><div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span>🏃 Running</span><span style="font-weight:700">${rS}/20</span></div><div class="pbar" style="margin-top:.5rem"><div class="pfill ${cls(rS)}" style="width:${(rS/20)*100}%"></div></div></div>
        <div style="padding:1rem"><div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span>💪 Push-ups</span><span style="font-weight:700">${pS}/20</span></div><div class="pbar" style="margin-top:.5rem"><div class="pfill ${cls(pS)}" style="width:${(pS/20)*100}%"></div></div></div>
        <div style="padding:1rem"><div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span>🦘 Long Jump</span><span style="font-weight:700">${jS}/20</span></div><div class="pbar" style="margin-top:.5rem"><div class="pfill ${cls(jS)}" style="width:${(jS/20)*100}%"></div></div></div>
        <div style="padding:1rem"><div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span>🧘 Sit-ups</span><span style="font-weight:700">${sS}/20</span></div><div class="pbar" style="margin-top:.5rem"><div class="pfill ${cls(sS)}" style="width:${(sS/20)*100}%"></div></div></div>
      </div>
      <div style="text-align:center;margin-top:2rem;padding:2rem;background:var(--bg);border-radius:var(--r)">
        <div style="font-size:3rem;font-weight:800;color:var(--pri)">${total}/80</div>
        <div style="font-size:1.2rem;font-weight:700;margin-top:.5rem;color:${total>=64?'var(--sec)':total>=48?'var(--warn)':'var(--danger)'}">${total>=64?'🟢 Excellent!':total>=48?'🟡 Good, keep improving!':'🔴 Needs improvement'}</div>
      </div>
      <button class="btn btn-pri btn-block" onclick="startMock()" style="margin-top:1.5rem">🔄 Retake Mock Test</button>
    </div>`;
  toast('Mock test completed!','success');
}

// ===== EXERCISES =====
function initExercises(){
  let cats=['All',...new Set(EXERCISES.map(e=>e.cat))];
  document.getElementById('exTabs').innerHTML=cats.map(c=>'<button class="tab '+(c==='All'?'active':'')+'" onclick="filterEx(\''+c+'\',this)">'+c+'</button>').join('');
  renderEx('All');
}
function filterEx(cat,btn){document.querySelectorAll('#exTabs .tab').forEach(t=>t.classList.remove('active'));btn.classList.add('active');renderEx(cat)}
function renderEx(cat){
  let exs=cat==='All'?EXERCISES:EXERCISES.filter(e=>e.cat===cat);
  document.getElementById('exList').innerHTML=exs.map(e=>'<div class="ex-card"><div class="ex-hdr"><div class="e-icon">'+e.icon+'</div></div><div class="ex-body"><h3>'+e.name+'</h3><span class="difficulty '+e.diff.toLowerCase()+'">'+e.diff+'</span><p style="color:var(--txt2);font-size:.85rem;margin-bottom:.5rem"><strong>Target:</strong> '+e.target+'</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;font-size:.85rem;margin-bottom:.75rem"><div><strong>Sets:</strong> '+e.sets+'</div><div><strong>Reps:</strong> '+e.reps+'</div><div><strong>Rest:</strong> '+e.rest+'</div><div><strong>Category:</strong> '+e.cat+'</div></div><p style="font-size:.85rem;margin-bottom:.5rem"><strong>How:</strong> '+e.how+'</p><p style="font-size:.8rem;color:var(--danger)"><strong>Safety:</strong> '+e.safety+'</p></div></div>').join('');
}

// ===== RUNNING TRACKER =====
function startRun(){if(runOn)return;runOn=true;runStart=Date.now()-runMs;runInt=setInterval(updRun,1000);document.getElementById('runStart').style.display='none';document.getElementById('runStop').style.display=''}
function updRun(){
  runMs=Date.now()-runStart;let s=Math.floor(runMs/1000),h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;
  document.getElementById('runTimer').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');
  document.getElementById('runPace').textContent=runKm>0?((s/60)/runKm).toFixed(0)+':00':'0:00';
  document.getElementById('runCal').textContent=Math.round(runKm*65);
}
function stopRun(){
  runOn=false;clearInterval(runInt);document.getElementById('runStart').style.display='';document.getElementById('runStop').style.display='none';
  if(runKm>0&&U){
    let r={date:new Date().toISOString(),dist:runKm.toFixed(2),time:document.getElementById('runTimer').textContent,cal:document.getElementById('runCal').textContent};
    if(!U.runs)U.runs=[];U.runs.push(r);
    let pb=parseFloat(U.pb?.dist||0);if(runKm>pb)U.pb={dist:runKm.toFixed(2),time:r.time};
    saveU();renderRunHistory();toast('Run saved!','success');
  }
  runMs=0;runKm=0;document.getElementById('runTimer').textContent='00:00:00';document.getElementById('runDist').textContent='0.00';document.getElementById('runPace').textContent='0:00';document.getElementById('runCal').textContent='0';
}
function addKm(){runKm+=1;document.getElementById('runDist').textContent=runKm.toFixed(2)}
function renderRunHistory(){
  let c=document.getElementById('runHistory'),pb=document.getElementById('runPB');
  if(!U||!U.runs||!U.runs.length){c.innerHTML='<p style="color:var(--txt2);text-align:center">No runs recorded.</p>';return}
  c.innerHTML=U.runs.slice(-5).reverse().map(r=>'<div style="display:flex;justify-content:space-between;padding:.75rem 0;border-bottom:1px solid var(--bdr)"><span>🏃 '+r.dist+' km</span><span>⏱ '+r.time+'</span><span>🔥 '+r.cal+' cal</span><span style="color:var(--txt2);font-size:.85rem">'+new Date(r.date).toLocaleDateString()+'</span></div>').join('');
  if(U.pb)pb.innerHTML='🏃 <strong>'+U.pb.dist+' km</strong> in <strong>'+U.pb.time+'</strong>';
}

// ===== GAMIFICATION =====
function initGamification(){
  document.getElementById('badgeList').innerHTML=BADGES.map(b=>{let earned=U&&U.badges&&U.badges.includes(b.id);return'<div class="badge-card '+(earned?'':'locked')+'"><div class="badge-icon">'+b.icon+'</div><div class="badge-name">'+b.name+'</div><div class="badge-desc">'+b.desc+'</div><div class="badge-xp">'+b.xp+' XP</div></div>'}).join('');
  document.getElementById('lbList').innerHTML=LEADERBOARD.map(l=>'<div class="lb-item"><div class="rank '+(l.rank===1?'gold':l.rank===2?'silver':l.rank===3?'bronze':'')+'">#'+l.rank+'</div><div class="avatar">'+l.avatar+'</div><div class="info"><h4>'+l.name+'</h4></div><div class="xp">'+l.xp+' XP</div></div>').join('');
}
function checkBadges(){
  if(!U)return;if(!U.badges)U.badges=[];let nb=[];
  if(U.workoutDays>=1&&!U.badges.includes('first-run')){U.badges.push('first-run');nb.push('First Run')}
  if(U.workoutDays>=7&&!U.badges.includes('7-day-streak')){U.badges.push('7-day-streak');nb.push('7-Day Streak')}
  if(U.progress&&U.progress.some(p=>(p.push||0)>=100)&&!U.badges.includes('100-pushups')){U.badges.push('100-pushups');nb.push('100 Push-ups')}
  if(U.pb&&!U.badges.includes('personal-best')){U.badges.push('personal-best');nb.push('Personal Best')}
  nb.forEach(b=>toast('🏆 Badge Earned: '+b+'!','success'));saveU();
}

// ===== RECRUITMENT =====
function initRecruit(){
  document.getElementById('recTabs').innerHTML=['All','New Vacancy','Application Start','Admit Card','Physical Date','Result','Last Date'].map((c,i)=>'<button class="tab '+(i===0?'active':'')+'" onclick="filterRec(\''+c+'\',this)">'+c+'</button>').join('');
  renderRec('All');
}
function filterRec(cat,btn){document.querySelectorAll('#recTabs .tab').forEach(t=>t.classList.remove('active'));if(btn)btn.classList.add('active');renderRec(cat)}
function renderRec(cat){
  let items=cat==='All'?RECRUITMENT:RECRUITMENT.filter(r=>r.type===cat);
  let tc={'New Vacancy':'type-vacancy','Application Start':'type-application','Last Date':'type-lastdate','Admit Card':'type-admit','Physical Date':'type-physical','Result':'type-result'};
  document.getElementById('recList').innerHTML=items.map(r=>'<div class="rec-card" style="margin-bottom:1rem"><span class="rec-type '+(tc[r.type]||'')+'">'+r.type+'</span><h3 style="margin:.5rem 0">'+r.title+'</h3><p style="color:var(--txt2);font-size:.9rem;margin-bottom:.5rem">'+r.desc+'</p><span style="font-size:.8rem;color:var(--txt2)">📅 '+r.date+'</span></div>').join('');
}

// ===== NOTIFICATIONS =====
function initNotifs(){
  let ns=[
    {icon:'🔔',title:"Today's workout is waiting!",text:'Start your morning with a 20-min run.',time:'2 hours ago'},
    {icon:'🏃',title:'Running target: 3 km today',text:'Based on your current training plan.',time:'5 hours ago'},
    {icon:'🎯',title:'Physical test in 30 days',text:'Keep training consistently.',time:'1 day ago'},
    {icon:'🔥',title:'7-day streak completed!',text:'Amazing consistency!',time:'2 days ago'},
    {icon:'📰',title:'New BSF recruitment!',text:'1500+ Head Constable posts.',time:'3 days ago'},
    {icon:'💪',title:'New push-up personal best!',text:'35 push-ups in one session.',time:'4 days ago'}
  ];
  document.getElementById('notifList').innerHTML=ns.map(n=>'<div class="notif"><div class="n-icon">'+n.icon+'</div><div class="n-text"><h4>'+n.title+'</h4><p>'+n.text+'</p></div><div class="n-time">'+n.time+'</div></div>').join('');
}

// ===== AUTH =====
function openModal(tab){document.getElementById('authModal').classList.add('open');switchTab(tab)}
function closeModal(){document.getElementById('authModal').classList.remove('open')}
function switchTab(t,btn){document.querySelectorAll('.modal-tab').forEach(x=>x.classList.remove('active'));if(btn)btn.classList.add('active');else document.querySelector('.modal-tab:'+(t==='login'?'first-child':'last-child')).classList.add('active');document.getElementById('tabLogin').style.display=t==='login'?'':'none';document.getElementById('tabSignup').style.display=t==='signup'?'':'none'}
function doSignup(){
  let nm=document.getElementById('sName').value.trim(),em=document.getElementById('sEmail').value.trim(),pw=document.getElementById('sPass').value,cf=document.getElementById('sConfirm').value;
  if(!nm||!em||!pw){toast('Fill all fields','warning');return}
  if(pw!==cf){toast('Passwords do not match','error');return}
  if(pw.length<6){toast('Password min 6 chars','warning');return}
  let users=JSON.parse(localStorage.getItem('pn_users')||'[]');
  if(users.find(u=>u.email===em)){toast('Email already registered','error');return}
  let user={id:Date.now().toString(),name:nm,email:em,pass:pw,age:'',gender:'',height:'',weight:'',target:'',progress:[],runs:[],badges:[],workoutDays:0,isAdmin:users.length===0};
  users.push(user);localStorage.setItem('pn_users',JSON.stringify(users));
  U=user;localStorage.setItem('pn_cur',JSON.stringify(user));uiInit();closeModal();toast('Welcome '+nm+'!','success');
}
function doLogin(){
  let em=document.getElementById('lEmail').value.trim(),pw=document.getElementById('lPass').value;
  if(!em||!pw){toast('Fill all fields','warning');return}
  let users=JSON.parse(localStorage.getItem('pn_users')||'[]'),u=users.find(x=>x.email===em&&x.pass===pw);
  if(!u){toast('Invalid email or password','error');return}
  U=u;localStorage.setItem('pn_cur',JSON.stringify(u));uiInit();closeModal();toast('Welcome back, '+u.name+'!','success');
}
function doLogout(){U=null;localStorage.removeItem('pn_cur');uiInit();go('home');toast('Logged out','info');document.getElementById('dropMenu').classList.remove('open')}
function loadU(){let s=localStorage.getItem('pn_cur');if(s)U=JSON.parse(s)}
function saveU(){localStorage.setItem('pn_cur',JSON.stringify(U));let us=JSON.parse(localStorage.getItem('pn_users')||'[]'),i=us.findIndex(u=>u.id===U.id);if(i!==-1)us[i]=U;localStorage.setItem('pn_users',JSON.stringify(us));checkBadges()}
function uiInit(){
  if(U){document.getElementById('navGuest').style.display='none';document.getElementById('navUser').style.display='';document.getElementById('avatarBtn').textContent=U.name.charAt(0).toUpperCase();if(U.isAdmin)document.getElementById('adminLnk').style.display=''}
  else{document.getElementById('navGuest').style.display='';document.getElementById('navUser').style.display='none';document.getElementById('adminLnk').style.display='none'}
}
function toggleDrop(){document.getElementById('dropMenu').classList.toggle('open')}

// ===== DASHBOARD =====
function updDash(){
  if(!U){document.getElementById('dashGreet').textContent='Welcome! 👋';document.getElementById('dashTarget').textContent='Login to access dashboard';return}
  let h=new Date().getHours(),g=h<12?'Good Morning':h<17?'Good Afternoon':'Good Evening';
  document.getElementById('dashGreet').textContent=g+', '+U.name+' 👋';
  let j=JOBS_DATA.find(x=>x.id===U.target);
  document.getElementById('dashTarget').textContent=j?'Target: '+j.icon+' '+j.name:'Set target in Profile';
  document.getElementById('dTarget').textContent=j?j.name.split(' ')[0]:'-';
  document.getElementById('dReady').textContent=calcFScore()+'%';
  document.getElementById('dStreak').textContent=U.workoutDays||0;
  document.getElementById('dWeekly').textContent=Math.min(100,(U.workoutDays||0)*14)+'%';
  let p=WORKOUT_PLANS[U.level||'beginner'];
  document.getElementById('dWorkout').innerHTML=p.schedule.slice(0,4).map(s=>'<div style="padding:.5rem 0;border-bottom:1px solid var(--bdr);display:flex;justify-content:space-between"><span style="font-weight:500">'+s.activity+'</span><span style="color:var(--txt2)">'+s.dur+'</span></div>').join('');
  if(j)document.getElementById('dGoal').innerHTML='<div style="padding:1rem;background:var(--bg);border-radius:var(--rs)"><p style="font-weight:600">🎯 '+j.running.distance+' in '+j.running.time+'</p><p style="color:var(--txt2);font-size:.9rem;margin-top:.5rem">Keep training!</p></div>';
  if(U.progress&&U.progress.length){let r=U.progress.slice(-3).reverse();document.getElementById('dActivity').innerHTML=r.map(p=>'<div style="padding:.5rem 0;border-bottom:1px solid var(--bdr);display:flex;justify-content:space-between"><span>💪 '+(p.push||0)+' push-ups, 🏃 '+(p.run||0)+'km</span><span style="color:var(--txt2);font-size:.85rem">'+new Date(p.date).toLocaleDateString()+'</span></div>').join('')}
}
function calcFScore(){
  if(!U||!U.progress||!U.progress.length)return 72;
  let l=U.progress[U.progress.length-1];
  return Math.round(((Math.min(100,(l.run/5)*100)||70)+Math.min(100,((l.push||20)/40)*100)+Math.min(100,((l.sit||25)/50)*100)+Math.min(100,((l.jump||3.5)/5)*100))/4);
}

// ===== PROFILE =====
function updProfile(){
  if(!U)return;
  document.getElementById('profAvatar').textContent=U.name.charAt(0).toUpperCase();
  document.getElementById('profName').textContent=U.name;
  let j=JOBS_DATA.find(x=>x.id===U.target);
  document.getElementById('profTarget').textContent=j?'Target: '+j.name:'No target set';
  document.getElementById('pName').value=U.name||'';document.getElementById('pAge').value=U.age||'';
  document.getElementById('pGender').value=U.gender||'';document.getElementById('pHeight').value=U.height||'';
  document.getElementById('pWeight').value=U.weight||'';document.getElementById('pTarget').value=U.target||'';
  if(U.badges&&U.badges.length){document.getElementById('profBadges').innerHTML=U.badges.map(bid=>{let b=BADGES.find(x=>x.id===bid);return b?'<span style="display:inline-flex;align-items:center;gap:.5rem;padding:.5rem 1rem;background:rgba(37,99,235,.1);border-radius:50px;font-weight:600;margin:.25rem">'+b.icon+' '+b.name+'</span>':''}).join('')}
  if(U.pb)document.getElementById('profPB').innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem"><div style="padding:1rem;background:var(--bg);border-radius:var(--rs);text-align:center"><div style="font-size:1.5rem;font-weight:800;color:var(--pri)">'+U.pb.dist+' km</div><div style="font-size:.85rem;color:var(--txt2)">Best Distance</div></div><div style="padding:1rem;background:var(--bg);border-radius:var(--rs);text-align:center"><div style="font-size:1.5rem;font-weight:800;color:var(--pri)">'+U.pb.time+'</div><div style="font-size:.85rem;color:var(--txt2)">Best Time</div></div></div>';
}
function saveProfile(){
  if(!U){toast('Login first','warning');return}
  U.name=document.getElementById('pName').value||U.name;U.age=document.getElementById('pAge').value;U.gender=document.getElementById('pGender').value;U.height=document.getElementById('pHeight').value;U.weight=document.getElementById('pWeight').value;U.target=document.getElementById('pTarget').value;
  saveU();updProfile();uiInit();toast('Profile updated!','success');
}

// ===== ADMIN =====
function showAdmin(s){
  document.querySelectorAll('#adminSide a').forEach(a=>a.classList.remove('active'));
  event.target.classList.add('active');
  if(s==='dash')adminDash();else if(s==='jobs')adminJobs();else if(s==='exercises')adminEx();else if(s==='users')adminUsers();else if(s==='recruitment')adminRec();
}
function adminDash(){
  let us=JSON.parse(localStorage.getItem('pn_users')||'[]');
  document.getElementById('adminBody').innerHTML='<h1 style="margin-bottom:2rem">Admin Dashboard</h1><div class="g4" style="margin-bottom:2rem"><div class="dash-card"><div class="s-icon">👥</div><div class="s-val">'+us.length+'</div><div class="s-lbl">Total Users</div></div><div class="dash-card"><div class="s-icon">💼</div><div class="s-val">'+JOBS_DATA.length+'</div><div class="s-lbl">Total Jobs</div></div><div class="dash-card"><div class="s-icon">📱</div><div class="s-val">'+EXERCISES.length+'</div><div class="s-lbl">Exercises</div></div><div class="dash-card"><div class="s-icon">🏃</div><div class="s-val">'+PHYSICAL_TESTS.length+'</div><div class="s-lbl">Physical Tests</div></div></div><div class="card" style="padding:1.5rem"><h3 style="margin-bottom:1rem">Recent Users</h3>'+(us.length?us.slice(-5).reverse().map(u=>'<div style="padding:.75rem 0;border-bottom:1px solid var(--bdr);display:flex;justify-content:space-between"><span><strong>'+u.name+'</strong> ('+u.email+')</span><span style="color:var(--txt2);font-size:.85rem">'+(u.isAdmin?'🛡️ Admin':'👤 User')+'</span></div>').join(''):'<p style="color:var(--txt2)">No users yet.</p>')+'</div>';
}
function adminJobs(){
  document.getElementById('adminBody').innerHTML='<h1 style="margin-bottom:2rem">Manage Jobs</h1><div class="card" style="padding:1.5rem;overflow-x:auto"><table class="admin-table"><thead><tr><th>Job</th><th>Category</th><th>Age</th><th>Height (M)</th><th>Running</th><th>Action</th></tr></thead><tbody>'+JOBS_DATA.map(j=>'<tr><td>'+j.icon+' '+j.name+'</td><td>'+j.category+'</td><td>'+j.age.min+'-'+j.age.max+'</td><td>'+j.height.male+'cm</td><td>'+j.running.distance+' in '+j.running.time+'</td><td><button class="btn btn-sm btn-out" onclick="jobDetail(\''+j.id+'\')">View</button></td></tr>').join('')+'</tbody></table></div>';
}
function adminEx(){
  document.getElementById('adminBody').innerHTML='<h1 style="margin-bottom:2rem">Manage Exercises</h1><div class="card" style="padding:1.5rem;overflow-x:auto"><table class="admin-table"><thead><tr><th>Exercise</th><th>Category</th><th>Difficulty</th><th>Sets</th><th>Reps</th></tr></thead><tbody>'+EXERCISES.map(e=>'<tr><td>'+e.icon+' '+e.name+'</td><td>'+e.cat+'</td><td><span class="difficulty '+e.diff.toLowerCase()+'">'+e.diff+'</span></td><td>'+e.sets+'</td><td>'+e.reps+'</td></tr>').join('')+'</tbody></table></div>';
}
function adminUsers(){
  let us=JSON.parse(localStorage.getItem('pn_users')||'[]');
  document.getElementById('adminBody').innerHTML='<h1 style="margin-bottom:2rem">Manage Users</h1><div class="card" style="padding:1.5rem;overflow-x:auto"><table class="admin-table"><thead><tr><th>Name</th><th>Email</th><th>Target</th><th>Workouts</th><th>Role</th></tr></thead><tbody>'+us.map(u=>{let j=JOBS_DATA.find(x=>x.id===u.target);return'<tr><td>'+u.name+'</td><td>'+u.email+'</td><td>'+(j?j.name:'-')+'</td><td>'+(u.workoutDays||0)+'</td><td>'+(u.isAdmin?'🛡️ Admin':'👤 User')+'</td></tr>'}).join('')+'</tbody></table></div>';
}
function adminRec(){
  document.getElementById('adminBody').innerHTML='<h1 style="margin-bottom:2rem">Manage Recruitment Updates</h1><div class="card" style="padding:1.5rem;overflow-x:auto"><table class="admin-table"><thead><tr><th>Type</th><th>Title</th><th>Date</th><th>Description</th></tr></thead><tbody>'+RECRUITMENT.map(r=>'<tr><td><span class="rec-type type-vacancy">'+r.type+'</span></td><td>'+r.title+'</td><td>'+r.date+'</td><td style="max-width:300px">'+r.desc+'</td></tr>').join('')+'</tbody></table></div>';
}
