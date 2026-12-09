'use strict';
/* Pema Hospital staff portal (prototype).
   Accounts and records are saved in this browser's localStorage only.
   A real deployment needs a server, a database, secure login and audit logging. */

// Roles, and which departments each role can join
const ROLES={
 surgeon:   {label:'Surgeon',    depts:['Surgery','Maternity','Emergency']},
 doctor:    {label:'Doctor',     depts:['Internal Medicine','Paediatrics','Maternity','Emergency','Surgery']},
 nurse:     {label:'Nurse',      depts:['Surgery','Internal Medicine','Paediatrics','Maternity','Emergency']},
 pharmacist:{label:'Pharmacist', depts:['Pharmacy']}};

// The menu each role sees
const MENUS={
 surgeon:   [['today','My surgeries'],['theatre','Department theatre list'],['dept','Department activity'],['act','My activity']],
 doctor:    [['today','My patients'],['rx','My prescriptions'],['dept','Department activity'],['act','My activity']],
 nurse:     [['today','My ward'],['tasks','Task list'],['dept','Department activity'],['act','My activity']],
 pharmacist:[['today','Prescription queue'],['stock','Stock levels'],['dept','Department activity'],['act','My activity']]};

const ROOMS=['OR 1','OR 2','OR 3','OR 4'];
const KEY='pema.portal.v1',SESSION='pema.portal.session';

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const byTime=(a,b)=>a.t.localeCompare(b.t);
const newest=(a,b)=>b.t.localeCompare(a.t);
function fmt(iso){const d=new Date(iso),hm=d.toTimeString().slice(0,5);
 return d.toDateString()===new Date().toDateString()?hm:d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+' '+hm;}
function at(hm){const d=new Date(),[h,m]=hm.split(':');d.setHours(+h,+m,0,0);if(d>Date.now())d.setDate(d.getDate()-1);return d.toISOString();}

/* ---------- storage ---------- */
function seed(){
 const L=(t,name,role,dept,x)=>({t:at(t),uid:null,name,role,dept,x});
 return{v:1,nextId:100,users:[],
 surgeries:[
  {id:1,dept:'Surgery',  t:'08:00',room:'OR 1',proc:'Laparoscopic cholecystectomy',pt:'Patient A-1042',surgeon:'Dr. Otieno', by:null,st:'In progress'},
  {id:2,dept:'Surgery',  t:'10:30',room:'OR 2',proc:'Appendectomy',               pt:'Patient A-1077',surgeon:'Dr. Mutua',  by:null,st:'Scheduled'},
  {id:3,dept:'Surgery',  t:'13:30',room:'OR 3',proc:'Knee arthroscopy',           pt:'Patient A-1103',surgeon:'Dr. Njoroge',by:null,st:'Scheduled'},
  {id:4,dept:'Emergency',t:'15:00',room:'OR 2',proc:'Emergency laparotomy',       pt:'Patient A-1111',surgeon:'Dr. Mutua',  by:null,st:'Urgent'},
  {id:5,dept:'Maternity',t:'09:30',room:'OR 4',proc:'Caesarean section',          pt:'Patient M-0311',surgeon:'Dr. Achieng',by:null,st:'Scheduled'}],
 patients:[
  {id:1,dept:'Surgery',bed:'3-01',pt:'Patient W-210',note:'Post-op day 1, check wound',due:'09:00'},
  {id:2,dept:'Surgery',bed:'3-02',pt:'Patient W-214',note:'IV antibiotics',due:'10:00'},
  {id:3,dept:'Surgery',bed:'3-04',pt:'Patient W-219',note:'Vitals every 2 hours',due:'11:00'},
  {id:4,dept:'Internal Medicine',bed:'5-03',pt:'Patient W-301',note:'Blood sugar before meals',due:'12:00'},
  {id:5,dept:'Internal Medicine',bed:'5-07',pt:'Patient W-305',note:'Monitor blood pressure',due:'14:00'},
  {id:6,dept:'Paediatrics',bed:'P-02',pt:'Patient C-118',note:'Oral rehydration, weigh daily',due:'10:30'},
  {id:7,dept:'Maternity',bed:'M-05',pt:'Patient M-0298',note:'Post-natal check',due:'11:30'},
  {id:8,dept:'Emergency',bed:'E-01',pt:'Patient E-772',note:'Observe after fall, neuro checks hourly',due:'15:00'}],
 tasks:[
  {id:1,dept:'Surgery',txt:'Record vitals, bed 3-01',on:false},
  {id:2,dept:'Surgery',txt:'Administer IV antibiotics, bed 3-02',on:false},
  {id:3,dept:'Surgery',txt:'Change dressing, bed 3-04',on:false},
  {id:4,dept:'Surgery',txt:'Hand over to afternoon shift',on:false},
  {id:5,dept:'Internal Medicine',txt:'Check blood sugar, bed 5-03',on:false},
  {id:6,dept:'Internal Medicine',txt:'Hand over to afternoon shift',on:false},
  {id:7,dept:'Paediatrics',txt:'Weigh child, bed P-02',on:false},
  {id:8,dept:'Maternity',txt:'Post-natal check, bed M-05',on:false},
  {id:9,dept:'Emergency',txt:'Neuro check, bed E-01',on:false}],
 rx:[
  {id:1,dept:'Surgery',drug:'Amoxicillin 500 mg × 21',pt:'Patient W-214',by:'Dr. Mutua',byId:null,st:'Pending'},
  {id:2,dept:'Surgery',drug:'Paracetamol 1 g × 20',pt:'Patient W-210',by:'Dr. Otieno',byId:null,st:'Pending'},
  {id:3,dept:'Surgery',drug:'Morphine 10 mg × 5',pt:'Patient W-219',by:'Dr. Njoroge',byId:null,st:'Pending',urgent:true},
  {id:4,dept:'Internal Medicine',drug:'Metformin 500 mg × 60',pt:'Patient W-301',by:'Dr. Wafula',byId:null,st:'Pending'}],
 stock:[{d:'Amoxicillin 500 mg',q:40,min:100},{d:'Ceftriaxone 1 g',q:12,min:50},{d:'Paracetamol 500 mg',q:900,min:300},{d:'Metformin 500 mg',q:240,min:200}],
 log:[
  L('07:45','Dr. Otieno','surgeon','Surgery','Started: Laparoscopic cholecystectomy (Patient A-1042)'),
  L('07:30','Brian Kamau','nurse','Surgery','Checked Patient W-210 (bed 3-01)'),
  L('08:10','Dr. Wafula','doctor','Internal Medicine','Prescribed Metformin 500 mg × 60 for Patient W-301'),
  L('08:20','Grace Wanjiru','pharmacist','Pharmacy','Received 200 × Paracetamol 500 mg'),
  L('06:50','Dr. Mutua','surgeon','Emergency','Booked Emergency laparotomy for Patient A-1111 at 15:00 in OR 2'),
  L('07:15','Nurse Atieno','nurse','Maternity','Checked Patient M-0298 (bed M-05)'),
  L('07:40','Dr. Chebet','doctor','Paediatrics','Admitted Patient C-118 to bed P-02')].sort(newest)};}

function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return s;}catch(e){}
 const s=seed();persist(s);return s;}
function persist(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
const save=()=>persist(S);
const nid=()=>++S.nextId;

let S=load(),me=null,view='today';

function logAct(x){S.log.unshift({t:new Date().toISOString(),uid:me.id,name:me.name,role:me.role,dept:me.dept,x});
 if(S.log.length>1000)S.log.length=1000;save();}

/* ---------- passwords (salted SHA-256; never stored in plain text) ---------- */
function newSalt(){const a=new Uint8Array(16);crypto.getRandomValues(a);return hex(a);}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+':'+pw);
 if(window.crypto&&crypto.subtle)return hex(await crypto.subtle.digest('SHA-256',data));
 let h=2166136261;for(const b of data){h^=b;h=Math.imul(h,16777619)>>>0;}return 'f'+h.toString(16); // fallback on non-https pages
}

/* ---------- sign in / sign up ---------- */
function showTab(t){const up=t==='up';
 $('#form-in').hidden=up;$('#form-up').hidden=!up;
 $('#tab-in').setAttribute('aria-selected',String(!up));$('#tab-up').setAttribute('aria-selected',String(up));
 $('#err-in').textContent='';$('#err-up').textContent='';
 (up?$('#su-name'):$('#em')).focus();}
$('#login').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)showTab(b.dataset.tab);});

const roleSel=$('#su-role'),deptSel=$('#su-dept');
roleSel.innerHTML='<option value="">Choose your role</option>'+Object.entries(ROLES).map(([k,r])=>`<option value="${k}">${r.label}</option>`).join('');
function fillDepts(){const r=ROLES[roleSel.value];
 if(!r){deptSel.innerHTML='<option value="">Choose your role first</option>';deptSel.disabled=true;return;}
 deptSel.innerHTML=(r.depts.length>1?'<option value="">Choose your department</option>':'')+r.depts.map(d=>`<option>${esc(d)}</option>`).join('');
 deptSel.disabled=false;}
roleSel.onchange=fillDepts;fillDepts();

$('#form-up').onsubmit=async e=>{e.preventDefault();
 const err=$('#err-up'),fail=(m,el)=>{err.textContent=m;if(el)el.focus();};
 const name=$('#su-name').value.trim(),email=$('#su-em').value.trim().toLowerCase(),
       role=roleSel.value,dept=deptSel.value,pw=$('#su-pw').value,pw2=$('#su-pw2').value;
 if(name.length<2)return fail('Enter your full name.',$('#su-name'));
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail('Enter a valid staff email, like name@pemahospital.org.',$('#su-em'));
 if(S.users.some(u=>u.email===email))return fail('An account with this email already exists. Sign in instead.',$('#su-em'));
 if(!ROLES[role])return fail('Choose whether you are a surgeon, doctor, nurse or pharmacist.',roleSel);
 if(!ROLES[role].depts.includes(dept))return fail('Choose your department.',deptSel);
 if(pw.length<8)return fail('Use a password of at least 8 characters.',$('#su-pw'));
 if(pw!==pw2)return fail('The two passwords don’t match. Type them again.',$('#su-pw2'));
 const salt=newSalt();
 const u={id:'u'+nid(),name,email,role,dept,salt,hash:await hashPw(pw,salt),created:new Date().toISOString()};
 S.users.push(u);save();
 $('#form-up').reset();fillDepts();err.textContent='';
 start(u,`Joined ${dept} as ${ROLES[role].label.toLowerCase()}`);};

$('#form-in').onsubmit=async e=>{e.preventDefault();
 const email=$('#em').value.trim().toLowerCase(),pw=$('#pw').value,u=S.users.find(u=>u.email===email);
 if(u&&u.hash===await hashPw(pw,u.salt)){$('#form-in').reset();$('#err-in').textContent='';start(u,'Signed in');}
 else $('#err-in').textContent='Email or password is incorrect. New staff: choose “Create account”.';};

$('#out').onclick=()=>{logAct('Signed out');me=null;try{localStorage.removeItem(SESSION);}catch(e){}
 $('#app').style.display='none';$('#login').style.display='grid';showTab('in');};

function start(u,msg){me=u;try{localStorage.setItem(SESSION,u.id);}catch(e){}
 if(msg)logAct(msg);
 $('#login').style.display='none';$('#app').style.display='grid';
 $('#wn').textContent=u.name;$('#wr').textContent=ROLES[u.role].label+', '+u.dept;
 view='today';nav();render();}

/* ---------- navigation ---------- */
function nav(){$('#nav').innerHTML=MENUS[me.role].map(([k,l])=>`<button type="button" class="nav" data-k="${k}"${k===view?' aria-current="page"':''}>${l}</button>`).join('');}
$('#nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.k;nav();render();$('#main h1').focus();};

/* ---------- building blocks ---------- */
const card=(title,body,hint)=>`<div class="card"><h3>${title}</h3>${hint?`<p class="hint">${hint}</p>`:''}${body}</div>`;
const table=(heads,rows)=>`<div class="scroll"><table><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr>${rows}</table></div>`;
const stTag=s=>`<span class="tag ${s==='Urgent'?'urgent':s==='Done'||s==='Dispensed'?'done':s==='In progress'?'live':''}">${esc(s)}</span>`;
const opts=a=>a.map(x=>`<option>${esc(x)}</option>`).join('');

function feed(list,showWho){list=[...list].sort(newest);
 return list.length?`<ul class="log">${list.map(l=>`<li><time>${fmt(l.t)}</time><span>${showWho?`<b>${esc(l.name)}</b> <span class="tag">${ROLES[l.role]?.label||''}</span><br>`:''}${esc(l.x)}</span></li>`).join('')}</ul>`
  :'<p class="empty">No activity yet.</p>';}
const myActCard=()=>card('My activity',feed(S.log.filter(l=>l.uid===me.id).slice(0,30),false));

function surgTable(list){
 return table(['Time','Room','Procedure','Surgeon','Status',''],list.map(s=>{const mine=s.by===me.id;
  const act=!mine?'':s.st==='Done'?'':s.st==='In progress'?`<button class="btn sm" data-act="done" data-id="${s.id}">Mark done</button>`:`<button class="btn sm" data-act="startOp" data-id="${s.id}">Start</button>`;
  return `<tr class="${mine?'mine':''}"><td>${esc(s.t)}</td><td>${esc(s.room)}</td><td>${esc(s.proc)}<br><small>${esc(s.pt)}</small></td><td>${esc(s.surgeon)}</td><td>${stTag(s.st)}</td><td>${act}</td></tr>`;}).join(''));}

const deptPatients=()=>S.patients.filter(p=>p.dept===me.dept);

/* ---------- views per role ---------- */
const VIEWS={
 // shared by every role
 dept(){const staff=S.users.filter(u=>u.dept===me.dept);
  return `<div class="grid">${card(`Latest in ${esc(me.dept)}`,feed(S.log.filter(l=>l.dept===me.dept).slice(0,60),true),'Everything your colleagues in this department have recorded.')}
  ${card(`Staff in ${esc(me.dept)} (${staff.length})`,`<ul class="staff">${staff.map(u=>`<li><span>${esc(u.name)}${u.id===me.id?' (you)':''}</span><span class="tag">${ROLES[u.role].label}</span></li>`).join('')}</ul>`)}</div>`;},
 act:()=>myActCard(),

 // Surgeon
 'surgeon.today'(){const mine=S.surgeries.filter(s=>s.by===me.id).sort(byTime);
  return `<div class="grid">${card(`Planned for you (${mine.length})`,
   (mine.length?surgTable(mine):'<p class="empty">No surgeries booked under your name yet. Book one below.</p>')+
   `<div class="sec"><h3>Book a surgery</h3><form class="inline" data-form="surgery">
    <div><label for="f-t">Time</label><input id="f-t" name="t" type="time" required></div>
    <div><label for="f-room">Theatre</label><select id="f-room" name="room">${opts(ROOMS)}</select></div>
    <div class="wide"><label for="f-proc">Procedure</label><input id="f-proc" name="proc" required></div>
    <div><label for="f-pt">Patient</label><input id="f-pt" name="pt" required placeholder="Patient A-1200"></div>
    <button class="btn" type="submit">Book</button></form></div>`)}${myActCard()}</div>`;},
 'surgeon.theatre'(){const list=S.surgeries.filter(s=>s.dept===me.dept).sort(byTime);
  return card(`Theatre list, ${esc(me.dept)}`,list.length?surgTable(list):'<p class="empty">Nothing booked in this department.</p>','Your own operations are marked with a bar on the left.');},

 // Doctor
 'doctor.today'(){const P=deptPatients();
  return `<div class="grid">${card(`Patients in ${esc(me.dept)} (${P.length})`,
   P.length?table(['Bed','Patient','Care note','Next check'],P.map(p=>`<tr><td>${esc(p.bed)}</td><td>${esc(p.pt)}</td><td>${esc(p.note)}</td><td>${esc(p.due)}</td></tr>`).join('')):'<p class="empty">No patients admitted yet.</p>')}
  <div class="card"><h3>Write a prescription</h3><p class="hint">Goes straight to the pharmacy queue.</p>
   ${P.length?`<form class="inline" data-form="rx">
    <div class="wide"><label for="f-rpt">Patient</label><select id="f-rpt" name="pt">${opts(P.map(p=>p.pt))}</select></div>
    <div class="wide"><label for="f-drug">Drug, dose and quantity</label><input id="f-drug" name="drug" required placeholder="Ceftriaxone 1 g × 5"></div>
    <label class="check"><input type="checkbox" name="urgent"> Urgent</label>
    <button class="btn" type="submit">Send to pharmacy</button></form>`:'<p class="empty">Admit a patient first.</p>'}
   <div class="sec"><h3>Admit a patient</h3><form class="inline" data-form="admit">
    <div><label for="f-bed">Bed</label><input id="f-bed" name="bed" required></div>
    <div><label for="f-apt">Patient</label><input id="f-apt" name="pt" required placeholder="Patient W-400"></div>
    <div class="wide"><label for="f-note">Care note for nurses</label><input id="f-note" name="note" required></div>
    <div><label for="f-due">Next check</label><input id="f-due" name="due" type="time" required></div>
    <button class="btn" type="submit">Admit</button></form></div></div></div>`;},
 'doctor.rx'(){const R=S.rx.filter(x=>x.byId===me.id).sort((a,b)=>b.id-a.id);
  return `<div class="grid">${card(`Prescriptions you wrote (${R.length})`,
   R.length?table(['Drug','Patient','Status'],R.map(x=>`<tr><td>${esc(x.drug)} ${x.urgent?'<span class="tag urgent">Urgent</span>':''}</td><td>${esc(x.pt)}</td><td>${stTag(x.st)}${x.dispBy?`<br><small>by ${esc(x.dispBy)}</small>`:''}</td></tr>`).join('')):'<p class="empty">None yet. Write one from “My patients”.</p>')}${myActCard()}</div>`;},

 // Nurse
 'nurse.today'(){const P=deptPatients();
  return card(`Patients in ${esc(me.dept)} (${P.length})`,
   P.length?table(['Bed','Patient','Care note','Next check','Last checked',''],P.map(p=>`<tr><td>${esc(p.bed)}</td><td>${esc(p.pt)}</td><td>${esc(p.note)}</td><td>${esc(p.due)}</td><td>${p.last?`${fmt(p.last)}<br><small>${esc(p.lastBy)}</small>`:'—'}</td><td><button class="btn sm" data-act="check" data-id="${p.id}">Record check</button></td></tr>`).join('')):'<p class="empty">No patients on this ward yet.</p>');},
 'nurse.tasks'(){const T=S.tasks.filter(t=>t.dept===me.dept),left=T.filter(t=>!t.on).length;
  return `<div class="grid">${card(`Shift tasks, ${esc(me.dept)}`,
   (T.length?T.map(t=>`<label class="task ${t.on?'on':''}"><input type="checkbox" data-task="${t.id}" ${t.on?'checked':''}><span>${esc(t.txt)}</span></label>`).join(''):'<p class="empty">No tasks yet.</p>')+
   `<div class="sec"><form class="inline" data-form="task"><div class="wide"><label for="f-task">Add a task</label><input id="f-task" name="txt" required></div><button class="btn" type="submit">Add</button></form></div>`,
   `${left} of ${T.length} still to do. Shared with every nurse in your department.`)}${myActCard()}</div>`;},

 // Pharmacist
 'pharmacist.today'(){const R=[...S.rx].sort((a,b)=>(a.st==='Pending'?0:1)-(b.st==='Pending'?0:1)||(b.urgent?1:0)-(a.urgent?1:0)||a.id-b.id);
  const n=R.filter(x=>x.st==='Pending').length;
  return card(`Prescriptions waiting (${n})`,table(['Drug','Patient','Department','Prescriber',''],R.map(x=>`<tr><td>${esc(x.drug)} ${x.urgent?'<span class="tag urgent">Urgent</span>':''}</td><td>${esc(x.pt)}</td><td>${esc(x.dept)}</td><td>${esc(x.by)}</td><td>${x.st==='Pending'?`<button class="btn sm" data-act="dispense" data-id="${x.id}">Dispense</button>`:stTag('Dispensed')}</td></tr>`).join('')),'From every department, urgent first.');},
 'pharmacist.stock'(){
  return `<div class="grid">${card('Stock levels',table(['Drug','In stock','Reorder at',''],S.stock.map(s=>`<tr><td>${esc(s.d)}</td><td>${s.q}</td><td>${s.min}</td><td>${s.q<s.min?'<span class="tag urgent">Low</span>':'<span class="tag done">OK</span>'}</td></tr>`).join(''))+
   `<div class="sec"><h3>Receive stock</h3><form class="inline" data-form="stock">
    <div class="wide"><label for="f-sd">Drug</label><select id="f-sd" name="d">${opts(S.stock.map(s=>s.d))}</select></div>
    <div><label for="f-sq">Quantity</label><input id="f-sq" name="q" type="number" min="1" step="1" required></div>
    <button class="btn" type="submit">Add to stock</button></form></div>`)}${myActCard()}</div>`;}
};

function render(){const r=me.role,title=MENUS[r].find(x=>x[0]===view)[1];
 $('#main').innerHTML=`<h1 tabindex="-1">${esc(title)}</h1><p class="sub">${esc(me.name)} · ${ROLES[r].label}, ${esc(me.dept)}</p>`+
  (VIEWS[r+'.'+view]||VIEWS[view])()+
  `<p class="note">Prototype: accounts and records are saved only in this browser. Real patient records need a secure server, encrypted storage and audit logging before use. <button type="button" class="link" data-act="reset">Reset prototype data</button></p>`;}

/* ---------- actions ---------- */
const FORMS={
 surgery(d){S.surgeries.push({id:nid(),dept:me.dept,t:d.t,room:d.room,proc:d.proc,pt:d.pt,surgeon:me.name,by:me.id,st:'Scheduled'});
  logAct(`Booked ${d.proc} for ${d.pt} at ${d.t} in ${d.room}`);},
 rx(d){S.rx.push({id:nid(),dept:me.dept,drug:d.drug,pt:d.pt,by:me.name,byId:me.id,st:'Pending',urgent:!!d.urgent});
  logAct(`Prescribed ${d.drug} for ${d.pt}${d.urgent?' (urgent)':''}`);},
 admit(d){S.patients.push({id:nid(),dept:me.dept,bed:d.bed,pt:d.pt,note:d.note,due:d.due});
  logAct(`Admitted ${d.pt} to bed ${d.bed}`);},
 task(d){S.tasks.push({id:nid(),dept:me.dept,txt:d.txt,on:false});logAct('Added task: '+d.txt);},
 stock(d){const s=S.stock.find(s=>s.d===d.d),q=parseInt(d.q,10);if(!s||!(q>0))return false;
  s.q+=q;logAct(`Received ${q} × ${s.d}`);}
};
$('#main').addEventListener('submit',e=>{const f=e.target,k=f.dataset.form;if(!FORMS[k])return;e.preventDefault();
 const d={};for(const [n,v] of new FormData(f))d[n]=String(v).trim();
 if(Object.entries(d).some(([n,v])=>!v&&f.elements[n].required))return;
 if(FORMS[k](d)!==false)render();});

$('#main').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const id=+b.dataset.id;
 switch(b.dataset.act){
  case 'startOp':{const s=S.surgeries.find(s=>s.id===id&&s.by===me.id);if(!s)return;s.st='In progress';logAct(`Started: ${s.proc} (${s.pt})`);break;}
  case 'done':{const s=S.surgeries.find(s=>s.id===id&&s.by===me.id);if(!s)return;s.st='Done';logAct(`Completed: ${s.proc} (${s.pt})`);break;}
  case 'check':{const p=S.patients.find(p=>p.id===id);if(!p)return;p.last=new Date().toISOString();p.lastBy=me.name;logAct(`Checked ${p.pt} (bed ${p.bed})`);break;}
  case 'dispense':{const x=S.rx.find(x=>x.id===id);if(!x||x.st!=='Pending')return;x.st='Dispensed';x.dispBy=me.name;logAct(`Dispensed ${x.drug} for ${x.pt} (${x.dept})`);break;}
  case 'reset':if(confirm('Delete all accounts and records saved in this browser and start again with sample data?')){
    try{localStorage.removeItem(KEY);localStorage.removeItem(SESSION);}catch(e){}location.reload();}return;
  default:return;}
 render();});

$('#main').addEventListener('change',e=>{const id=+e.target.dataset.task;if(!id)return;
 const t=S.tasks.find(t=>t.id===id);if(!t)return;t.on=e.target.checked;
 logAct((t.on?'Completed: ':'Reopened: ')+t.txt);render();});

// Keep people signed in after a page refresh
(()=>{let sid=null;try{sid=localStorage.getItem(SESSION);}catch(e){}
 const u=S.users.find(u=>u.id===sid);if(u)start(u);})();
