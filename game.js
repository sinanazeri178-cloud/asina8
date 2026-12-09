(() => {
 const $ = id => document.getElementById(id);
 const fa = n => String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[+d]);
 let stage = +(localStorage.asinaStage || 1), coins = +(localStorage.asinaCoins || 250), sound = true;
 let answer="", chosen=[], tiles=[];
 const stages = window.ASINA_STAGES || [];
 const screens = ["homeScreen","gameScreen","levelsScreen"];
 function show(id){screens.forEach(s=>$(s).classList.toggle("active",s===id));}
 function save(){localStorage.asinaStage=stage;localStorage.asinaCoins=coins; $("coins").textContent=fa(coins);}
 function shuffle(a){return [...a].sort(()=>Math.random()-.5);}
 function loadStage(){
   const item=stages[(stage-1)%stages.length]; answer=item.answer; chosen=[]; tiles=shuffle([...answer]);
   $("stageNo").textContent=fa(stage); $("progressBar").style.width=(stage/500*100)+"%";
   $("answerSlots").innerHTML=""; [...answer].forEach((_,i)=>{const s=document.createElement("button");s.className="slot";s.dataset.i=i;s.textContent="";s.addEventListener("click",()=>removeAt(i));$("answerSlots").append(s);});
   renderLetters(); $("message").textContent="حروف را انتخاب کن"; $("nextBtn").hidden=true;
 }
 function renderLetters(){const box=$("letters");box.innerHTML="";tiles.forEach((ch,i)=>{const b=document.createElement("button");b.className="letter"+(chosen.some(x=>x.tile===i)?" used":"");b.textContent=ch;b.addEventListener("click",()=>pick(i));box.append(b);});}
 function pick(i){if(chosen.some(x=>x.tile===i))return;const slot=chosen.length;if(slot>=answer.length)return;chosen.push({tile:i,ch:tiles[i]});$("answerSlots").children[slot].textContent=tiles[i];$("answerSlots").children[slot].classList.add("filled");renderLetters();if(chosen.length===answer.length)check();}
 function removeAt(i){if(!chosen[i])return;chosen.splice(i,1);[...$("answerSlots").children].forEach((s,j)=>{s.textContent=chosen[j]?.ch||"";s.classList.toggle("filled",!!chosen[j]);});renderLetters();$("message").textContent="";}
 function check(){const guess=chosen.map(x=>x.ch).join("");if(guess===answer){$("message").textContent="آفرین! واژه درست است ✨";coins+=10;save();$("nextBtn").hidden=false;}else{$("message").textContent="این واژه درست نیست؛ دوباره تلاش کن.";setTimeout(()=>{chosen=[];[...$("answerSlots").children].forEach(s=>{s.textContent="";s.classList.remove("filled")});renderLetters()},750);}}
 function clear(){chosen=[];[...$("answerSlots").children].forEach(s=>{s.textContent="";s.classList.remove("filled")});renderLetters();$("message").textContent="حروف را انتخاب کن";}
 function modal(title,msg){$("modalTitle").textContent=title;$("modalText").textContent=msg;$("modal").hidden=false;}
 function levels(){const grid=$("levelGrid");grid.innerHTML="";for(let n=1;n<=500;n++){const b=document.createElement("button");b.className="level"+(n>stage?" locked":"")+(n===stage?" current":"");b.textContent=n>stage?"🔒 "+fa(n):fa(n);b.disabled=n>stage;b.onclick=()=>{stage=n;save();loadStage();show("gameScreen")};grid.append(b)}}
 $("playBtn").onclick=()=>{loadStage();show("gameScreen")};$("backBtn").onclick=()=>show("homeScreen");document.querySelectorAll(".home-return").forEach(b=>b.onclick=()=>show("homeScreen"));
 $("levelsBtn").onclick=()=>{levels();show("levelsScreen")};$("helpBtn").onclick=()=>modal("راهنمای آسینا","حروف به‌هم‌ریخته را انتخاب کن تا واژه‌ی درست ساخته شود. با هر پاسخ درست ۱۰ سکه می‌گیری. برای باز کردن راهنمایی ۵۰ سکه لازم است.");
 $("closeModal").onclick=$("modalOk").onclick=()=>$("modal").hidden=true;
 $("shuffleBtn").onclick=()=>{tiles=shuffle(tiles);clear()};$("clearBtn").onclick=clear;
 $("hintBtn").onclick=()=>{if(coins<50){modal("سکه کافی نیست","برای راهنمایی به ۵۰ سکه نیاز داری.");return;}coins-=50;save();$("message").textContent="راهنمایی: واژه با «"+[...answer][0]+"» شروع می‌شود."};
 $("nextBtn").onclick=()=>{if(stage<500)stage++;else stage=1;save();loadStage()};
 $("soundBtn").onclick=()=>{sound=!sound;$("soundBtn").textContent=sound?"♫":"♪"};
 save(); 
})();
if ("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
