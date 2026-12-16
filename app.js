const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const characters=[
{name:"Aarav",emoji:"🧑🏻‍🚀",type:"boy",style:"Space explorer"},
{name:"Kabir",emoji:"🧑🏽‍🎮",type:"boy",style:"Gamer"},
{name:"Rey",emoji:"🧑🏾‍🎤",type:"boy",style:"Rock star"},
{name:"Dev",emoji:"👨🏻‍🎨",type:"boy",style:"Artist"},
{name:"Kai",emoji:"🧑🏼‍🚀",type:"boy",style:"Explorer"},
{name:"Arjun",emoji:"👨🏽‍💻",type:"boy",style:"Creator"},
{name:"Zoya",emoji:"👩🏽‍🎤",type:"girl",style:"Rock star"},
{name:"Mira",emoji:"👩🏻‍🚀",type:"girl",style:"Space explorer"},
{name:"Anya",emoji:"👩🏾‍🎨",type:"girl",style:"Artist"},
{name:"Tara",emoji:"👩🏼‍🎮",type:"girl",style:"Gamer"},
{name:"Ira",emoji:"👩🏻‍💻",type:"girl",style:"Creator"},
{name:"Kiara",emoji:"👩🏽‍🚀",type:"girl",style:"Explorer"}
];
const avatars=characters.map(c=>c.emoji);
const sample=[["Nova","👩🏽‍🎤","Online"],["PixelFox","🧑🏻‍🎮","In a match"],["Mira","👩🏻‍🚀","Online"],["Ace","🧑🏾‍🎨","Online"],["Sky","👩🏼‍🎮","In a match"],["Rex","🧑🏻‍🎤","Online"],["Luna","👩🏾‍🎨","Online"],["Kai","🧑🏼‍🚀","Online"]];
let profile={name:"PlayerOne",avatar:"🧑🏻‍🚀"},coins=120,wins=8,scoreYou=0,scoreBot=0,round=1,matchDone=false,chosenAvatar=profile.avatar;
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function renderPlayers(){let html=sample.map(p=>`<div class="player-card"><div class="avatar">${p[1]}</div><div><strong>${p[0]}</strong><small><span class="online-dot"></span>${p[2]}</small></div></div>`).join("");$("#playerCards").innerHTML=html;$("#peopleList").innerHTML=sample.map(p=>`<div class="person-row"><div class="avatar">${p[1]}</div><div><strong>${p[0]}</strong><small><span class="online-dot"></span>${p[2]}</small></div><button class="secondary small" onclick="toast('Friend requests are preview-only in this demo.')">＋ Add friend</button></div>`).join("")}
function renderCharacters(filter="all"){
 const grid=$("#characterGrid"); if(!grid)return;
 grid.innerHTML=characters.filter(c=>filter==="all"||c.type===filter).map(c=>`<button class="character-card ${profile.avatar===c.emoji?"selected":""}" data-char="${c.name}"><span class="char-art">${c.emoji}</span><b>${c.name}</b><small>${c.style}</small></button>`).join("");
 $$(".character-card").forEach(b=>b.onclick=()=>{
   const c=characters.find(x=>x.name===b.dataset.char); profile.avatar=c.emoji;
   $("#sideAvatar").textContent=c.emoji;$("#topAvatar").textContent=c.emoji;
   renderCharacters(filter);renderLeaderboard();toast(c.name+" selected!");
 });
}
$$(".character-filter").forEach(b=>b.addEventListener("click",()=>{
 $$(".character-filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderCharacters(b.dataset.filter);
}));
function renderLeaderboard(){let rows=[["1","Nova","2,450","👩🏽‍🎤"],["2","PixelFox","2,180","🧑🏻‍🎮"],["3","Mira","1,960","👩🏻‍🚀"],["4",profile.name,"1,420",profile.avatar],["5","Ace","1,280","🧑🏾‍🎨"]];$("#leaderboard").innerHTML=rows.map(r=>`<div class="leader-row"><span class="rank">#${r[0]}</span><div class="avatar">${r[3]}</div><div><strong>${r[1]}</strong><small>Weekly XP</small></div><span class="points">${r[2]} XP</span></div>`).join("")}
function showTab(tab){$$(".tab-panel").forEach(p=>p.classList.add("hidden"));$("#"+tab+"Panel").classList.remove("hidden");$$(".nav-item[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));let titles={lobby:"Welcome to the Arena",play:"Rock Paper Scissors",challenges:"Friendly Challenges",friends:"Find your people",leaderboard:"Arena leaderboard"};$("#pageTitle").textContent=titles[tab]}
$$(".nav-item[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.goto)));
const beats={rock:"scissors",paper:"rock",scissors:"paper"},emoji={rock:"✊",paper:"📄",scissors:"✂️"};
function updateGame(){ $("#yourScore").textContent=scoreYou;$("#botScore").textContent=scoreBot;$("#roundLabel").textContent=matchDone?"Match complete":`Round ${round} of 3`; }
function play(move){if(matchDone){toast("Start a new match to play again.");return}let bot=Object.keys(emoji)[Math.floor(Math.random()*3)];$("#yourMove").textContent=emoji[move];$("#botMove").textContent=emoji[bot];let msg;if(move===bot)msg="It's a tie! No point this round.";else if(beats[move]===bot){scoreYou++;msg="You win this round! ✨"}else{scoreBot++;msg="Arena Bot wins this round. Try again!"}$("#resultBox").textContent=msg;round++;if(scoreYou===2||scoreBot===2||round>3){matchDone=true;if(scoreYou>scoreBot){$("#resultBox").textContent="🏆 Match won! +20 coins and +50 XP";coins+=20;wins++;$("#coins").textContent=coins;$("#wins").textContent=wins;$("#level").textContent="Level "+(Math.floor(wins/3)+2)}else if(scoreBot>scoreYou){$("#resultBox").textContent="Good game! The bot takes this match. Rematch?";}else{$("#resultBox").textContent="🤝 Match tied! Nice game."}}updateGame()}
$$(".choice").forEach(b=>b.addEventListener("click",()=>play(b.dataset.move)));
$("#resetGame").onclick=()=>{scoreYou=0;scoreBot=0;round=1;matchDone=false;$("#yourMove").textContent="?";$("#botMove").textContent="?";$("#resultBox").textContent="Choose your move to start the round!";updateGame()};
const prompts={silly:[["😂","Try to describe your favourite food like a sports commentator."],["🎭","Invent a funny superhero name for yourself."],["🤖","Say one ordinary sentence like a robot."]],creative:[["🎨","Invent a new ice-cream flavour and name it."],["✨","Create a 5-word story using the word 'moon'."],["🎵","Make up a tiny theme song for your day."]],chat:[["🌟","What's one skill you'd love to learn?"],["🎮","Which game world would you visit for one day?"],["🐾","If you could have any friendly animal as a companion, what would it be?"]]};
let activeCategory="silly";
function newPrompt(){let p=prompts[activeCategory][Math.floor(Math.random()*prompts[activeCategory].length)];$("#promptEmoji").textContent=p[0];$("#promptText").textContent=p[1];$("#promptCard").classList.remove("hidden")}
$$(".challenge-tile").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.category;newPrompt()});
$("#anotherPrompt").onclick=newPrompt;$("#skipPrompt").onclick=()=>$("#promptCard").classList.add("hidden");
function openModal(title,body,eyebrow="ARENA"){ $("#modalTitle").textContent=title;$("#modalBody").innerHTML=body;$("#modalEyebrow").textContent=eyebrow;$("#modal").classList.remove("hidden")}
function closeModal(){$("#modal").classList.add("hidden")}
$("#closeModal").onclick=closeModal;$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal()};
function editProfile(){chosenAvatar=profile.avatar;openModal("Make it yours",`<label class="muted">Choose a display name</label><input id="nameInput" maxlength="18" value="${profile.name.replace(/"/g,"&quot;")}" placeholder="Your name"><label class="muted">Pick an avatar</label><div class="avatar-picker">${characters.map(c=>`<button class="avatar-option ${c.emoji===chosenAvatar?"selected":""}" data-avatar="${c.emoji}" title="${c.name}">${c.emoji}</button>`).join("")}</div><button class="primary" id="saveProfile">Save profile</button>`,"YOUR PROFILE");$$(".avatar-option").forEach(b=>b.onclick=()=>{$$(".avatar-option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");chosenAvatar=b.dataset.avatar});$("#saveProfile").onclick=()=>{let n=$("#nameInput").value.trim();if(!n){toast("Please enter a display name.");return}profile.name=n;profile.avatar=chosenAvatar;$("#sideName").textContent=n;$("#sideAvatar").textContent=chosenAvatar;$("#topAvatar").textContent=chosenAvatar;renderLeaderboard();renderCharacters();closeModal();toast("Profile updated!")}}
$("#editProfile").onclick=editProfile;$("#topAvatar").onclick=editProfile;
$("#inviteBtn").onclick=()=>openModal("Invite your crew",`<p class="muted">Share this demo invite code with a friend:</p><div class="coin-pill" style="font-size:22px;text-align:center;margin:18px 0">ARENA-PLAY</div><button class="primary" id="copyCode">Copy invite code</button>`,"BRING YOUR FRIENDS");$("#modalBody").addEventListener("click",e=>{if(e.target.id==="copyCode"){navigator.clipboard?.writeText("ARENA-PLAY").then(()=>toast("Invite code copied!")).catch(()=>toast("Your invite code is ARENA-PLAY"))}});
$("#helpBtn").onclick=()=>openModal("Stay safe in the arena",`<p class="muted">• Use a nickname; don't share your address, phone number, school or passwords.<br><br>• Only use voice chat with people you trust, and ask permission before using your microphone.<br><br>• Dares are optional. Skip anything uncomfortable or unsafe.<br><br>• Block and report anyone who is rude, pressures you or asks for private information.</p><button class="primary" id="safeDone">Got it</button>`,"SAFETY FIRST");
$("#modalBody").addEventListener("click",e=>{if(e.target.id==="safeDone")closeModal()});
$("#comingBtn").onclick=()=>toast("Emoji Guess is on the coming-soon list!");
renderPlayers();renderLeaderboard();renderCharacters();updateGame();

// Animated local reaction preview
$$(".reaction-btn").forEach(btn=>btn.addEventListener("click",()=>{
  const stage=$("#reactionStage");
  stage.querySelectorAll(".reaction-float,.reaction-caption").forEach(n=>n.remove());
  const hint=stage.querySelector(".reaction-hint"); if(hint)hint.remove();
  const emoji=document.createElement("div");
  emoji.className="reaction-float"; emoji.textContent=btn.dataset.reaction;
  emoji.style.left=(35+Math.random()*30)+"%";
  stage.appendChild(emoji);
  const caption=document.createElement("div");
  caption.className="reaction-caption"; caption.textContent=btn.dataset.label.toUpperCase();
  stage.appendChild(caption);
  setTimeout(()=>{emoji.remove();caption.remove();if(!stage.children.length){const h=document.createElement("div");h.className="reaction-hint";h.textContent="Choose a reaction to light up the arena ✨";stage.appendChild(h)}},1500);
}));
