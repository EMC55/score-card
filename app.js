/* EMC Alternative Market Score Card: website side.
   All data and scoring live in the Google Sheet / Apps Script. This file only draws screens. */
var S={u:null,tok:null,page:'home',data:null,msg:null,as:null,hq:null,tb:'ALL',pd:null};
var $=function(i){return document.getElementById(i)};
var LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMYAAADMCAYAAAAoANw7AAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOmQ0ZGM1ZmYyLWFmYjEtNDkwNS04YzBlLWRkMzhjNjA5ZDg0OAAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNo88A8IAueaGVt/ktvTXRxKAAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6MTU2MzljYzMtYjgzOS00MjVhLTg0MGMtZDQ4ZGQwOTlkNTgzbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaJvG31boqGUEMZdTAl4b9BsAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIAayS5dV65yexZEtoehy33ToQ958YDzYYUBmVLiREx7SpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2icnSSLWc+MpaQiyiK5mcomAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggIwu99i0uBhdEHbLVTf0P8QLQlZ/sAH0gZK+Y1cXuDxRkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTpkNGRjNWZmMi1hZmIxLTQ5MDUtOGMwZS1kZDM4YzYwOWQ4NDgvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDpkM2JmZjZjMy1mZTMyLTQyNmUtYmUzYi02Y2VjZGQ0YmI5NzByY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggBrJLl1XrnJ7FkS2h6HLfdOhD3nxgPNhhQGZUuJETHtKiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIEKc0Qz9V2c5mkYud9GXEZM4PVuWrfyZh0OTUVuPK5VPomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIH8355MUmrGeBvkie5wYF0LDkNLq1GaxZmxPDumWjMYRdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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';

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
  return '<div class="hdr"><div class="in"><a class="tohub" href="../Sales-Hub/"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Sales Hub</a><div class="top"><div class="brand"><img src="'+LOGO+'" alt="EMC">Alternative Score Card</div>'+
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
  // opened from EMC Sales Hub: the link carries a one-time pass, so no second code is needed
  var hub=/[#&]hub=([^&]+)/.exec(location.hash);
  if(hub){
    history.replaceState(null,'',location.pathname+location.search);
    try{var r=await run('hubLogin',hub[1],ls('amsc_t'));ls('amsc_t',r.token);S.tok=r.token;S.u=r;return enter()}
    catch(e){ls('amsc_t',null);return loginView(e.message)}
  }
  var t=ls('amsc_t');
  if(t){try{S.u=await run('login',t);S.tok=t;return enter()}catch(e){if(/reach the server/.test(e.message)){return draw(shell('Alternative Score Card','',card('<div class="msg err">'+esc(e.message)+'</div><button onclick="location.reload()">Try again</button>')))}ls('amsc_t',null)}}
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
  draw(shell('Sign in','Use your company email',card(h)));
  if(step==='code'){
    $('lback').onclick=function(){loginView()};
    $('lb').onclick=async function(){var c=$('lc').value;$('lb').disabled=true;try{var r=await run('verifyCode',email,c);ls('amsc_t',r.token);S.tok=r.token;S.u=r;enter()}catch(e){loginView(e.message,email,'code')}};
  }else{
    $('lb').onclick=async function(){var em=$('le').value.trim();$('lb').disabled=true;$('lb').textContent='Sending…';try{await run('requestCode',em);loginView(null,em,'code')}catch(e){loginView(e.message,em)}};
  }
}
async function enter(){S.page=S.u.role==='manager'?'team':'home';await load()}
async function load(){
  draw(shell('Alternative Score Card','',card('<div class="muted">Loading…</div>'),null,true));
  try{S.data=(S.u.role==='manager'&&!S.as)?await run('teamData',S.tok,S.tb):await run('myData',S.tok,S.as);render()}
  catch(e){
    if(String(e.message).indexOf('SESSION')>=0){ls('amsc_t',null);return loginView('Please sign in again.')}
    draw(shell('Alternative Score Card','',card('<div class="msg err">'+esc(e.message)+'</div><button id="rt">Try again</button>'),null,true));$('rt').onclick=load}
}
function signout(){var t=S.tok;ls('amsc_t',null);S.u=null;S.tok=null;S.as=null;if(t){run('logout',t).catch(function(){})}loginView()}

/* ---------- pieces ---------- */
function ring(v,max){var r=70,c=2*Math.PI*r,f=Math.min(v/max,1);return '<div class="ring"><svg width="170" height="170"><circle cx="85" cy="85" r="'+r+'" fill="none" stroke="#e6ecf5" stroke-width="14"/><circle cx="85" cy="85" r="'+r+'" fill="none" stroke="#1F3A5A" stroke-width="14" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-f))+'"/></svg><div class="n">'+v+'<small>of '+max+'</small></div></div>'}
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
    '<div class="row"><span>Quotation points used</span><b>'+q.quote+' / '+d.quoteCap+'</b></div></div>'+
    (!S.as&&(S.u.members||[]).length?'<div class="card"><h2>My team member</h2>'+S.u.members.map(function(n){return '<button class="ghost" data-n="'+esc(n)+'" style="margin-top:12px">View '+esc(n)+"'s points</button>"}).join('')+'</div>':'');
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
  [].forEach.call(document.querySelectorAll('[data-n]'),function(b){b.onclick=function(){showPerson(b.dataset.n)}});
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
    alert(e.message);back()}
}
function back(){S.pd=null;S.hq=null;S.msg=null;render()}
function drawPerson(){
  var d=S.pd,q=d.quarters[d.cur];
  var b='<button class="ghost" id="bk" style="margin:0 0 12px">'+(S.u.role==='manager'?'‹ Back to team':'‹ Back to my points')+'</button>'+(S.u.admin?'<button id="act" style="margin:0 0 14px">Log sales / quotations for '+esc(d.name)+'</button>':'')+
  '<div class="card center"><h2>'+esc(q.label)+'</h2>'+ring(q.total,d.qMax)+'<div class="row"><span>This year</span><b>'+d.year+' / '+d.yMax+'</b></div></div>'+
  '<div class="card">'+ptsTable(d)+'</div><div class="muted" style="margin:6px 4px 10px">Every sale and quotation, by quarter:</div>'+histBody(d);
  draw(shell(esc(d.name),esc(d.branch)+' · view only',b,null,true));
  $('bk').onclick=back;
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
