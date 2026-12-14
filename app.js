(() => {
  const $ = id => document.getElementById(id);
  const STORAGE_KEY = "volleyball-scoreboard-v1";
  const initial = () => ({names:["TEAM RED","TEAM BLUE"],score:[0,0],sets:[0,0],results:[],serving:0,winner:-1,saved:[]});
  let state = load();
  let history = [];

  function load(){
    try { const raw=localStorage.getItem(STORAGE_KEY); return raw ? {...initial(),...JSON.parse(raw)} : initial(); }
    catch { return initial(); }
  }
  function persist(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); }
  function snapshot(){ return JSON.parse(JSON.stringify(state)); }
  function toast(message){
    const el=$("toast"); el.textContent=message; el.classList.add("show");
    clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),1800);
  }
  function render(){
    $("teamAName").value=state.names[0]; $("teamBName").value=state.names[1];
    $("historyNameA").textContent=state.names[0]; $("historyNameB").textContent=state.names[1];
    $("scoreA").textContent=state.score[0]; $("scoreB").textContent=state.score[1];
    $("setsA").textContent=state.sets[0]; $("setsB").textContent=state.sets[1];
    $("serveA").classList.toggle("hidden",state.serving!==0||state.winner!==-1);
    $("serveB").classList.toggle("hidden",state.serving!==1||state.winner!==-1);
    $("pointA").disabled=$("pointB").disabled=state.winner!==-1;
    $("undoBtn").disabled=history.length===0;
    $("setLabel").textContent=state.winner===-1 ? `SET ${state.results.length+1} · BEST OF 5` : "MATCH COMPLETED";
    $("matchStatus").textContent=state.winner===-1?"LIVE MATCH":"FINISHED";
    $("matchStatus").classList.toggle("finished",state.winner!==-1);
    $("winnerPanel").classList.toggle("hidden",state.winner===-1);
    $("winnerName").textContent=state.winner===-1?"":state.names[state.winner];
    $("currentSetRow").classList.toggle("hidden",state.winner!==-1);
    $("currentScore").textContent=`${state.score[0]} : ${state.score[1]}`;
    $("setHistory").innerHTML=state.results.length ? state.results.map((r,i)=>`<div class="set-row"><span>SET ${i+1}</span><strong>${r[0]} : ${r[1]}</strong></div>`).join("") : '<p class="empty">Completed sets will appear here.</p>';
    $("savedMatches").innerHTML=state.saved.length ? state.saved.map(m=>`<div class="saved-item"><div><strong>${escapeHtml(m.names[0])} vs ${escapeHtml(m.names[1])}</strong><small>${m.results.map((r,i)=>`S${i+1} ${r[0]}-${r[1]}`).join(" · ")}</small></div><span class="saved-score">${m.sets[0]}-${m.sets[1]}</span></div>`).join("") : '<p class="empty">No saved matches yet.</p>';
    persist();
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function addPoint(team){
    if(state.winner!==-1)return;
    history.push(snapshot());
    state.score[team]++;
    state.serving=team;
    const target=state.results.length===4?15:25;
    const [a,b]=state.score;
    if(state.score[team]>=target && Math.abs(a-b)>=2){
      state.sets[team]++;
      state.results.push([...state.score]);
      state.score=[0,0];
      if(state.sets[team]===3){state.winner=team;toast(`${state.names[team]} wins the match!`);}
      else toast(`Set ${state.results.length} won by ${state.names[team]}`);
    }
    render();
  }
  $("pointA").addEventListener("click",()=>addPoint(0));
  $("pointB").addEventListener("click",()=>addPoint(1));
  $("undoBtn").addEventListener("click",()=>{
    if(!history.length)return;
    state=history.pop();render();toast("Last action undone");
  });
  $("newBtn").addEventListener("click",()=>{
    if(!confirm("Start a new match? The current match will be cleared, but saved matches will remain."))return;
    const names=[...state.names],saved=[...state.saved];state=initial();state.names=names;state.saved=saved;history=[];render();toast("New match ready");
  });
  $("teamAName").addEventListener("change",e=>{state.names[0]=e.target.value.trim()||"TEAM RED";render();});
  $("teamBName").addEventListener("change",e=>{state.names[1]=e.target.value.trim()||"TEAM BLUE";render();});
  $("saveBtn").addEventListener("click",()=>{
    if(!state.results.length){toast("Complete at least one set first");return;}
    state.saved.unshift({names:[...state.names],sets:[...state.sets],results:state.results.map(r=>[...r]),winner:state.winner});
    render();toast("Match result saved on this device");
  });
  $("clearSavedBtn").addEventListener("click",()=>{
    if(!state.saved.length)return;
    if(confirm("Delete all saved match results?")){state.saved=[];render();toast("Saved matches cleared");}
  });
  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();window.deferredInstall=e;
    $("connectionState").textContent="INSTALL AVAILABLE";
  });
  if("serviceWorker" in navigator){
    window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js")
      .then(()=>{$("connectionState").textContent=navigator.onLine?"OFFLINE READY":"OFFLINE MODE";})
      .catch(()=>{$("connectionState").textContent="BROWSER MODE";}));
  }
  window.addEventListener("online",()=>$("connectionState").textContent="ONLINE");
  window.addEventListener("offline",()=>$("connectionState").textContent="OFFLINE MODE");
  render();
})();