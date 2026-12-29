/* EMC Alternative Market Score Card: website side.
   All data and scoring live in the Google Sheet / Apps Script. This file only draws screens. */
var S={u:null,tok:null,page:'home',data:null,msg:null,as:null,hq:null,tb:'ALL',pd:null};
var $=function(i){return document.getElementById(i)};

/* ---------- talking to Apps Script ---------- */
function run(fn){
  var a=[].slice.call(arguments,1);
  return fetch(window.CONFIG.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:a})})
    .then(function(r){return r.json()},function(){throw new Error('Cannot reach the server. Please check your internet and try again.')})
    .then(function(j){if(!j.ok)throw new Error(j.error||'Something went wrong.');return j.data});
}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(n){return Number(n).toLocaleString('en-MY')}
function dmy(s){var p=s.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function z(n){return n?n:'–'}function sum(a,k){return a.reduce(function(s,r){return s+r[k]},0)}

/* ---------- page frame (same look as EMC Sales Hub) ---------- */
function shell(title,sub,body,navItems,showOut){
  return '<div class="hdr"><div class="in"><div class="top"><div class="brand"><img src="assets/logo-mark.png" alt="EMC">EMC Score Card</div>'+
    (showOut?'<a href="#" class="out" id="so">Sign out</a>':'')+'</div><h1>'+title+'</h1><div class="sub">'+(sub||'')+'</div></div></div>'+
    '<div class="main">'+body+'</div>'+(navItems?nav(navItems):'');
}
function nav(items){return '<div class="nav">'+items.map(function(i){return '<a href="#" data-p="'+i[0]+'" class="'+(S.page===i[0]?'on':'')+'">'+i[1]+'</a>'}).join('')+'</div>'}
function bindShell(){
  [].forEach.call(document.querySelectorAll('.nav a'),function(a){a.onclick=function(e){e.preventDefault();S.page=a.dataset.p;S.msg=null;render()}});
  var so=$('so');if(so)so.onclick=function(e){e.preventDefault();signout()};
}
function draw(html){$('app').innerHTML=html;bindShell();window.scrollTo(0,0)}

/* ---------- sign in ---------- */
async function boot(){
  var t=ls('amsc_t');
  if(t){try{S.u=await run('login',t);S.tok=t;return enter()}catch(e){if(/reach the server/.test(e.message)){return draw(shell('Score Card','',card('<div class="msg err">'+esc(e.message)+'</div><button onclick="location.reload()">Try again</button>')))}ls('amsc_t',null)}}
  loginView();
}
function card(x){return '<div class="card">'+x+'</div>'}
function loginView(err,email,step){
  var h='';
  if(step==='code'){
    h='<div class="muted">We sent a 6-digit code to<br><b style="color:var(--text)">'+esc(email)+'</b><br>It can take a minute. Check your junk folder too.</div><label>Code</label><input id="lc" inputmode="numeric" autocomplete="one-time-code" maxlength="6"><button id="lb">Sign in</button><button class="ghost" id="lback">Use another email</button>';
  }else{
    h='<label style="margin-top:0">Company email</label><input id="le" type="email" inputmode="email" autocomplete="email" autocapitalize="none" placeholder="name@emum.com.my" value="'+esc(email||'')+'"><button id="lb">Send me a code</button>';
  }
  if(err)h+='<div class="msg err">'+esc(err)+'</div>';
  draw(shell('Sign in','Alternative Market Score Card',card(h)));
  if(step==='code'){
    $('lback').onclick=function(){loginView()};
    $('lb').onclick=async function(){var c=$('lc').value;$('lb').disabled=true;try{var r=await run('verifyCode',email,c);ls('amsc_t',r.token);S.tok=r.token;S.u=r;enter()}catch(e){loginView(e.message,email,'code')}};
  }else{
    $('lb').onclick=async function(){var em=$('le').value.trim();$('lb').disabled=true;$('lb').textContent='Sending…';try{await run('requestCode',em);loginView(null,em,'code')}catch(e){loginView(e.message,em)}};
  }
}
async function enter(){S.page=S.u.role==='manager'?'team':'home';await load()}
async function load(){
  draw(shell('Score Card','',card('<div class="muted">Loading…</div>'),null,true));
  try{S.data=(S.u.role==='manager'&&!S.as)?await run('teamData',S.tok,S.tb):await run('myData',S.tok,S.as);render()}
  catch(e){
    if(String(e.message).indexOf('SESSION')>=0){ls('amsc_t',null);return loginView('Please sign in again.')}
    draw(shell('Score Card','',card('<div class="msg err">'+esc(e.message)+'</div><button id="rt">Try again</button>'),null,true));$('rt').onclick=load}
}
function signout(){var t=S.tok;ls('amsc_t',null);S.u=null;S.tok=null;S.as=null;if(t){run('logout',t).catch(function(){})}loginView()}

/* ---------- pieces ---------- */
function ring(v,max){var r=70,c=2*Math.PI*r,f=Math.min(v/max,1);return '<div class="ring"><svg width="170" height="170"><circle cx="85" cy="85" r="'+r+'" fill="none" stroke="#e6ecf5" stroke-width="14"/><circle cx="85" cy="85" r="'+r+'" fill="none" stroke="#1f5fbf" stroke-width="14" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-f))+'"/></svg><div class="n">'+v+'<small>of '+max+'</small></div></div>'}
function tags(e){var t='';if(e.pAcct)t+=' <span class="pill g">NEW ACCOUNT +'+e.pAcct+'</span>';if(e.p10)t+=' <span class="pill g">RM 10k +'+e.p10+'</span>';if(e.p30)t+=' <span class="pill g">RM 30k +'+e.p30+'</span>';return t}
function delBtn(type,e){return e.canDelete?'<button class="small" data-del="'+type+'" data-row="'+e.row+'">Cancel</button>':''}
function saleRow(e){return '<div class="row"><span>'+dmy(e.date)+' · '+esc(e.customer)+'<br><span class="muted">RM '+fmt(e.amount)+'</span>'+tags(e)+'</span>'+delBtn('sale',e)+'</div>'}
function quoteRow(e){return '<div class="row"><span>'+dmy(e.date)+' · '+e.count+' quotation'+(e.count>1?'s':'')+'<br><span class="muted">'+esc(e.customer||'—')+'</span></span>'+delBtn('quote',e)+'</div>'}
function list(t,rows){return '<div class="card"><div class="muted" style="margin-bottom:4px">'+t+'</div>'+(rows.length?rows.join(''):'<div class="muted">No entries yet.</div>')+'</div>'}
function ptsTable(d){return '<table><tr><th>Quarter</th><th>New Account</th><th>RM 10k</th><th>RM 30k</th><th>Quote</th><th>Total</th></tr>'+d.quarters.map(function(r){return '<tr><td>'+r.short+'</td><td>'+z(r.acct)+'</td><td>'+z(r.m10)+'</td><td>'+z(r.m30)+'</td><td>'+z(r.quote)+'</td><td><b>'+z(r.total)+'</b></td></tr>'}).join('')+'<tr><td><b>Year</b></td><td>'+z(sum(d.quarters,'acct'))+'</td><td>'+z(sum(d.quarters,'m10'))+'</td><td>'+z(sum(d.quarters,'m30'))+'</td><td>'+z(sum(d.quarters,'quote'))+'</td><td><b>'+d.year+'</b></td></tr></table>'}
function histBody(d){
  if(S.hq==null)S.hq=d.cur;
  var q=d.quarters[S.hq],ss=d.sales.filter(function(e){return e.q===S.hq}),qq=d.quotes.filter(function(e){return e.q===S.hq});
  var chips=d.quarters.map(function(r,i){return '<button class="qb'+(i===S.hq?' on':'')+'" data-hq="'+i+'">'+r.short+'<br><small>'+r.total+' pts</small></button>'}).join('');
  return '<div class="qrow">'+chips+'</div>'+
  '<div class="card"><div class="row"><span>'+esc(q.label)+'</span><b>'+q.total+' pts</b></div><div class="row"><span>New customers</span><b>'+q.newAcc+'</b></div><div class="row"><span>Quotation points</span><b>'+q.quote+' / '+d.quoteCap+'</b></div></div>'+
  '<div id="out">'+(S.msg||'')+'</div>'+list('Sales ('+ss.length+')',ss.map(saleRow))+list('Quotations ('+qq.length+')',qq.map(quoteRow));
}

/* ---------- customer name helper (avoids typing mistakes) ---------- */
function lev(a,b){var m=a.length,n=b.length,p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){var t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=t}}return p[n]}
function dist(n,v){return Math.min(lev(n,v),lev(n.slice(0,v.length),v))}
function similar(v,names){var lim=Math.max(2,Math.round(v.length*0.12));return names.filter(function(n){return n!==v&&dist(n,v)<=lim})}
function updateSuggest(){
  var box=$('sg'),inp=$('f_c');if(!box||!inp)return;
  var v=inp.value.trim().toUpperCase(),names=S.data.suggest||[],html='';
  function chip(n,w){return '<span class="chip'+(w?' warn':'')+'" data-pick="'+esc(n)+'">'+esc(n)+'</span>'}
  if(!v){if(names.length)html='<div class="muted">Your customers, tap to pick:</div>'+names.slice(0,8).map(function(n){return chip(n)}).join('')}
  else if(names.indexOf(v)>=0){html='<div class="muted" style="color:var(--ok)">✓ Existing customer</div>'}
  else{
    var m=names.filter(function(n){return n.indexOf(v)>=0}).slice(0,6),s=similar(v,names).filter(function(n){return m.indexOf(n)<0}).slice(0,3);
    if(m.length||s.length)html='<div class="muted">Did you mean:</div>'+m.map(function(n){return chip(n)}).join('')+s.map(function(n){return chip(n,1)}).join('');
    if(S.page==='sale'&&v.length>=3)html+='<div class="muted" style="margin-top:6px">New customer: this will count as a new account.</div>';
  }
  box.innerHTML=html;
  [].forEach.call(box.querySelectorAll('[data-pick]'),function(c){c.onclick=function(){inp.value=c.dataset.pick;updateSuggest()}});
}

/* ---------- salesperson screens ---------- */
function render(){
  var d=S.data;
  if(S.u.role==='manager'&&!S.as)return renderTeam();
  var title,sub,b='';
  var bn=S.as?'<div class="banner">Logging for <b>'+esc(S.as)+'</b> &nbsp;·&nbsp; <a href="#" id="exitas">Exit</a></div>':'';
  if(S.page==='home'){
    var q=d.quarters[d.cur];title='Hi, '+esc(d.name);sub=esc(d.branch)+' · '+esc(q.label);
    b='<div class="card center"><h2>This quarter</h2>'+ring(q.total,d.qMax)+'<div class="bar"><i style="width:'+Math.min(100,d.year/d.yMax*100)+'%"></i></div><div class="row"><span>This year</span><b>'+d.year+' / '+d.yMax+'</b></div></div>'+
    '<div class="card"><div class="row"><span>New customers this quarter</span><b>'+q.newAcc+' <span class="pill '+(q.minMet?'g':'r')+'">'+(q.minMet?'Minimum met':'Need '+d.minAcc)+'</span></b></div>'+
    '<div class="row"><span>Quotation points used</span><b>'+q.quote+' / '+d.quoteCap+'</b></div></div>';
  }else if(S.page==='sale'){
    title='Log a Sale';sub='Enter the sale for one customer';
    b='<div class="card"><label style="margin-top:0">Date</label><input id="f_d" type="date" value="'+d.today+'" min="'+d.start+'"><label>Customer</label><input id="f_c" class="up" placeholder="CUSTOMER NAME" autocapitalize="characters" autocomplete="off"><div id="sg" class="chips"></div><label>Sales amount (RM)</label><input id="f_a" type="number" inputmode="decimal" min="0" placeholder="0"><button id="go">Submit</button><div id="out">'+(S.msg||'')+'</div></div>'+
    list('Recent sales: tap Cancel to remove a mistake',d.sales.slice(0,6).map(saleRow))+'<div class="muted center" style="margin:-4px 0 10px">All older entries are under History.</div>';
  }else if(S.page==='quote'){
    title='Log Quotations';sub='How many quotations did you send out?';
    b='<div class="card"><label style="margin-top:0">Date</label><input id="f_d" type="date" value="'+d.today+'" min="'+d.start+'"><label>Customer (optional)</label><input id="f_c" class="up" placeholder="CUSTOMER NAME" autocapitalize="characters" autocomplete="off"><div id="sg" class="chips"></div><label>Number of quotations</label><input id="f_n" type="number" inputmode="numeric" min="1" placeholder="1"><button id="go">Submit</button><div id="out">'+(S.msg||'')+'</div></div>'+
    list('Recent quotations: tap Cancel to remove a mistake',d.quotes.slice(0,6).map(quoteRow))+'<div class="muted center" style="margin:-4px 0 10px">All older entries are under History.</div>';
  }else if(S.page==='hist'){
    title='History';sub='Every sale and quotation you keyed in';b=histBody(d);
  }else{
    title='My Points';sub='Out of '+d.yMax+' for the year';
    b='<div class="card">'+ptsTable(d)+'</div><div class="card"><div class="muted" style="margin-bottom:6px">New customers (minimum '+d.minAcc+' a quarter)</div>'+d.quarters.map(function(r){return '<div class="row"><span>'+r.short+'</span><b>'+r.newAcc+' <span class="pill '+(r.minMet?'g':'r')+'">'+(r.minMet?'Met':'—')+'</span></b></div>'}).join('')+'</div>';
  }
  draw(shell(title,sub,bn+b,[['home','Home'],['sale','Log Sale'],['quote','Quotations'],['hist','History'],['pts','My Points']],true));
  bindForms();
  var ex=$('exitas');if(ex)ex.onclick=function(e){e.preventDefault();S.as=null;S.page='team';S.msg=null;load()};
}
function bindForms(){
  var fc=$('f_c');if(fc){fc.oninput=updateSuggest;updateSuggest()}
  [].forEach.call(document.querySelectorAll('[data-hq]'),function(b){b.onclick=function(){S.hq=Number(b.dataset.hq);S.msg=null;S.pd?drawPerson():render()}});
  var go=$('go');
  if(go)go.onclick=async function(){
    go.disabled=true;var o=$('out');o.innerHTML='';
    try{
      if(S.page==='sale'){
        var cv=$('f_c').value.trim().toUpperCase(),sim=similar(cv,S.data.suggest||[]).filter(function(n){return dist(n,cv)<=2});
        if(cv&&(S.data.suggest||[]).indexOf(cv)<0&&sim.length){
          if(confirm('You typed:\n'+cv+'\n\nDo you mean:\n'+sim[0]+'\n\nOK = use '+sim[0]+'\nCancel = keep what I typed (new customer)')){$('f_c').value=sim[0]}
        }
        var r=await run('submitSale',S.tok,{date:$('f_d').value,customer:$('f_c').value.toUpperCase(),amount:$('f_a').value},S.as);
        var m='Saved. '+esc(r.customer)+': RM '+fmt(r.after)+' in total.';
        if(r.after<10000)m+=' RM '+fmt(10000-r.after)+' more to reach the RM10k milestone.';
        else if(r.after<30000)m+=' RM '+fmt(30000-r.after)+' more to reach the RM30k milestone.';
        else m+=' Both milestones reached.';
        if(r.isNew)m='New customer! '+m;
        S.msg='<div class="msg ok">'+m+'</div>';
      }else{
        await run('submitQuote',S.tok,{date:$('f_d').value,customer:$('f_c').value.toUpperCase(),count:$('f_n').value},S.as);
        S.msg='<div class="msg ok">Saved.</div>';
      }
      await load();
    }catch(e){go.disabled=false;o.innerHTML='<div class="msg err">'+esc(e.message)+'</div>'}
  };
  [].forEach.call(document.querySelectorAll('[data-del]'),function(b){b.onclick=async function(){
    if(!confirm('Cancel this entry?\nYour points will be recalculated.'))return;b.disabled=true;
    try{await run('deleteEntry',S.tok,b.dataset.del,b.dataset.row,S.as);S.msg='<div class="msg ok">Entry cancelled. Points updated.</div>';await load()}catch(e){alert(e.message);b.disabled=false}}});
}

/* ---------- manager screens (view only) ---------- */
async function showPerson(n){
  draw(shell(esc(n),'',card('<div class="muted">Loading…</div>'),null,true));
  try{S.pd=await run('personView',S.tok,n);S.hq=S.pd.cur;S.msg=null;drawPerson()}
  catch(e){
    if(String(e.message).indexOf('SESSION')>=0){ls('amsc_t',null);return loginView('Please sign in again.')}
    alert(e.message);renderTeam()}
}
function drawPerson(){
  var d=S.pd,q=d.quarters[d.cur];
  var b='<button class="ghost" id="bk" style="margin:0 0 12px">‹ Back to team</button>'+(S.u.admin?'<button id="act" style="margin:0 0 14px">Log sales / quotations for '+esc(d.name)+'</button>':'')+
  '<div class="card center"><h2>'+esc(q.label)+'</h2>'+ring(q.total,d.qMax)+'<div class="row"><span>This year</span><b>'+d.year+' / '+d.yMax+'</b></div></div>'+
  '<div class="card">'+ptsTable(d)+'</div><div class="muted" style="margin:6px 4px 10px">Every sale and quotation, by quarter:</div>'+histBody(d);
  draw(shell(esc(d.name),esc(d.branch)+' · view only',b,null,true));
  $('bk').onclick=function(){S.pd=null;renderTeam()};
  var ac=$('act');if(ac)ac.onclick=function(){S.as=d.name;S.pd=null;S.page='sale';S.msg=null;load()};
  [].forEach.call(document.querySelectorAll('[data-hq]'),function(x){x.onclick=function(){S.hq=Number(x.dataset.hq);drawPerson()}});
}
function renderTeam(){
  S.pd=null;
  var d=S.data,low=d.rows.filter(function(r){return !r.minMet}).length,all=d.branch.toUpperCase()==='ALL';
  var b=(d.isHost?'<div class="card" style="padding:14px"><label style="margin:0 0 6px">View as branch</label><select id="tb"><option value="ALL">All branches</option>'+d.branches.map(function(x){return '<option'+(x===S.tb?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'</select></div>':'')+
  '<div class="card"><div class="row"><span>Salespersons</span><b>'+d.rows.length+'</b></div><div class="row"><span>Below '+d.minAcc+' new customers</span><b>'+low+'</b></div></div>'+
  '<div class="card" style="padding:12px"><table><tr><th>Name</th><th>'+d.curLabel+'</th><th>New</th><th>Year</th></tr>'+d.rows.map(function(r){
    return '<tr><td><a href="#" class="pn" data-n="'+esc(r.name)+'">'+esc(r.name)+'</a>'+(all?'<br><span class="muted">'+esc(r.branch)+'</span>':'')+'</td><td><b>'+r.qTotal+'</b></td><td><span class="pill '+(r.minMet?'g':'r')+'">'+r.newAcc+'/'+d.minAcc+'</span></td><td>'+r.year+' / '+d.yMax+'</td></tr>'}).join('')+'</table></div>'+
  '<div class="muted" style="margin:0 4px 10px">Tap a name to see the full detail.</div><div class="card" style="padding:12px"><div class="muted" style="margin:4px 6px">Points by quarter</div><table><tr><th>Name</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr>'+d.rows.map(function(r){return '<tr><td>'+esc(r.name)+'</td>'+r.quarters.map(function(v){return '<td>'+z(v)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'+
  '<button class="ghost" id="rf">Refresh</button>';
  draw(shell('Team: '+(all?'All branches':esc(d.branch)),'View only · '+d.curLabel+' this quarter',b,null,true));
  var tb=$('tb');if(tb)tb.onchange=function(){S.tb=tb.value;load()};
  $('rf').onclick=load;
  [].forEach.call(document.querySelectorAll('a.pn'),function(a){a.onclick=function(e){e.preventDefault();showPerson(a.dataset.n)}});
}
boot();
