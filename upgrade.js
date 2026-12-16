
/* Character creator upgrade. Avatars are original layered SVG illustrations.
   Online names/statuses remain demo data until a multiplayer backend is connected. */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const defaults = {
    skin:"#c98662", hair:"#30213b", outfit:"#6557d9",
    hairStyle:"waves", accessory:"headset", body:"street"
  };
  const palette = {
    Aarav:{skin:"#c98662",hair:"#30213b",outfit:"#6557d9",hairStyle:"waves",accessory:"headset"},
    Kabir:{skin:"#a96e4e",hair:"#211b24",outfit:"#257e9b",hairStyle:"short",accessory:"cap"},
    Rey:{skin:"#d7a27c",hair:"#51302a",outfit:"#a3447d",hairStyle:"spikes",accessory:"none"},
    Dev:{skin:"#edbd9a",hair:"#382a26",outfit:"#d18a35",hairStyle:"curly",accessory:"glasses"},
    Kai:{skin:"#d5a17b",hair:"#242c3b",outfit:"#287d70",hairStyle:"fringe",accessory:"none"},
    Arjun:{skin:"#a96e4e",hair:"#211b24",outfit:"#4773c7",hairStyle:"short",accessory:"glasses"},
    Zoya:{skin:"#b8795e",hair:"#211b2c",outfit:"#c04c83",hairStyle:"long",accessory:"headset"},
    Mira:{skin:"#efc6a4",hair:"#51302a",outfit:"#4773c7",hairStyle:"long",accessory:"star"},
    Anya:{skin:"#a96e4e",hair:"#2b1b24",outfit:"#d18a35",hairStyle:"curly",accessory:"glasses"},
    Tara:{skin:"#d5a17b",hair:"#30213b",outfit:"#257e9b",hairStyle:"bob",accessory:"headset"},
    Ira:{skin:"#edbd9a",hair:"#51302a",outfit:"#6557d9",hairStyle:"fringe",accessory:"none"},
    Kiara:{skin:"#b8795e",hair:"#211b2c",outfit:"#a3447d",hairStyle:"waves",accessory:"star"}
  };
  let look = {...defaults, ...(JSON.parse(localStorage.getItem("rpsLook") || "{}"))};
  const safe = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function avatarSVG(p={}) {
    const x={...defaults,...p};
    let hairBack = x.hairStyle==="long" || x.hairStyle==="waves" || x.hairStyle==="bob"
      ? `<path d="M27 48 Q17 10 50 9 Q83 10 73 48 L75 91 Q64 108 62 76 L38 76 Q35 107 25 91Z" fill="${x.hair}"/>` : "";
    let hairFront = ({
      short:`<path d="M27 42 Q23 8 50 12 Q77 8 73 42 Q60 29 50 31 Q37 28 27 42Z" fill="${x.hair}"/>`,
      waves:`<path d="M25 43 Q18 7 48 11 Q78 6 75 43 Q68 34 65 26 Q55 40 47 27 Q37 41 25 43Z" fill="${x.hair}"/>`,
      spikes:`<path d="M25 42 L22 22 36 29 39 10 51 27 63 9 65 30 79 21 74 46Z" fill="${x.hair}"/>`,
      curly:`<path d="M25 42 Q15 28 25 19 Q28 5 41 15 Q52 2 60 15 Q78 8 76 30 L74 44 Q62 30 51 33 Q38 29 25 42Z" fill="${x.hair}"/>`,
      fringe:`<path d="M25 43 Q20 9 50 11 Q78 9 75 43 Q61 27 50 38 Q39 25 25 43Z" fill="${x.hair}"/>`,
      long:`<path d="M25 43 Q18 7 49 10 Q80 8 75 45 Q69 34 66 28 L70 90 Q60 105 61 76 L39 76 Q35 104 25 91 L29 31Z" fill="${x.hair}"/>`,
      bob:`<path d="M25 43 Q18 7 49 10 Q80 8 75 45 L72 76 Q62 85 61 70 L39 70 Q35 85 26 76Z" fill="${x.hair}"/>`
    })[x.hairStyle] || "";
    let accessory = ({
      headset:`<path d="M23 48 Q20 15 50 14 Q80 15 77 48" fill="none" stroke="#9cecff" stroke-width="5"/><rect x="19" y="43" width="9" height="19" rx="4" fill="#9cecff"/><rect x="72" y="43" width="9" height="19" rx="4" fill="#9cecff"/>`,
      cap:`<path d="M23 34 Q29 13 52 15 Q72 16 76 35 L24 37Z" fill="#27324f"/><path d="M23 35 Q49 29 79 38 Q66 46 27 42Z" fill="#4a6c9e"/>`,
      glasses:`<g fill="none" stroke="#25243a" stroke-width="3"><rect x="29" y="47" width="17" height="12" rx="4"/><rect x="54" y="47" width="17" height="12" rx="4"/><path d="M46 52H54"/></g>`,
      star:`<path d="M72 17 L75 24 83 25 77 30 79 38 72 34 65 38 67 30 61 25 69 24Z" fill="#ffd66e"/>`,
      none:""
    })[x.accessory] || "";
    return `<svg class="avatar-illustration" viewBox="0 0 100 132" role="img" aria-label="Custom player avatar">
      <defs><linearGradient id="shirt${Math.abs(x.outfit.charCodeAt(1)||1)}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${x.outfit}"/><stop offset="1" stop-color="#171a38"/></linearGradient></defs>
      <ellipse cx="50" cy="125" rx="29" ry="5" fill="#050711" opacity=".38"/>
      ${hairBack}
      <path d="M22 128 Q22 91 36 83 L64 83 Q79 91 78 128Z" fill="url(#shirt${Math.abs(x.outfit.charCodeAt(1)||1)})"/>
      <path d="M38 78 L38 91 Q50 101 62 91 L62 78Z" fill="${x.skin}"/>
      <ellipse cx="50" cy="49" rx="25" ry="31" fill="${x.skin}"/>
      <path d="M25 48 Q24 18 50 17 Q77 17 75 49 Q68 37 61 34 Q44 43 25 48Z" fill="${x.hair}" opacity=".24"/>
      ${hairFront}
      <ellipse cx="40" cy="52" rx="2.2" ry="2.8" fill="#252033"/><ellipse cx="60" cy="52" rx="2.2" ry="2.8" fill="#252033"/>
      <path d="M44 66 Q50 71 57 65" fill="none" stroke="#8f4c4a" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 128 Q24 100 38 91 L50 101 62 91 Q76 100 78 128" fill="${x.outfit}"/>
      <path d="M43 93 L50 103 57 93" fill="none" stroke="#ffffff" opacity=".45" stroke-width="2"/>
      ${accessory}
    </svg>`;
  }
  function paintAvatar(el, data=look) { if(el) el.innerHTML=avatarSVG(data); }
  function paintProfile() {
    paintAvatar($("#sideAvatar")); paintAvatar($("#topAvatar"));
    $$(".fighter-avatar").forEach(el => paintAvatar(el));
  }
  function renderGallery() {
    if(typeof renderCharacters==="function") renderCharacters();
    $$(".character-card").forEach(card => {
      const name=card.querySelector("b")?.textContent || "Aarav";
      const art=card.querySelector(".char-art");
      if(art) art.innerHTML=avatarSVG(palette[name] || defaults);
    });
  }
  function openCustomizer() {
    const modal=$("#modal"), body=$("#modalBody");
    $("#modalTitle").textContent="Build your character";
    $("#modalEyebrow").textContent="AVATAR STUDIO";
    body.innerHTML=`
      <div class="customizer">
        <div class="customizer-preview" id="customPreview">${avatarSVG(look)}</div>
        <div class="customizer-controls">
          <label>Skin tone<select id="skinPick"><option value="#c98662">Warm tan</option><option value="#edbd9a">Light</option><option value="#a96e4e">Deep tan</option><option value="#7e503f">Brown</option><option value="#f0c9ae">Peach</option></select></label>
          <label>Hair style<select id="hairStylePick"><option value="short">Short</option><option value="waves">Wavy</option><option value="spikes">Spiky</option><option value="curly">Curly</option><option value="fringe">Fringe</option><option value="long">Long</option><option value="bob">Bob</option></select></label>
          <label>Hair colour<input id="hairPick" type="color" value="${look.hair}"></label>
          <label>Outfit colour<input id="outfitPick" type="color" value="${look.outfit}"></label>
          <label>Accessory<select id="accessoryPick"><option value="none">None</option><option value="headset">Gaming headset</option><option value="cap">Cap</option><option value="glasses">Glasses</option><option value="star">Star clip</option></select></label>
          <label>Style<select id="bodyPick"><option value="street">Street gamer</option><option value="cyber">Cyber</option><option value="sport">Sport</option></select></label>
          <div class="customizer-actions"><button class="primary" id="saveLook">Save character</button><button class="secondary" id="randomLook">Surprise me ✨</button></div>
        </div>
      </div>
      <p class="realistic-note">Your look is saved on this device in this preview. More advanced 3D models, clothing inventory and cloud profiles can be added in the multiplayer build.</p>`;
    $("#modal").classList.remove("hidden");
    $("#skinPick").value=look.skin; $("#hairStylePick").value=look.hairStyle; $("#accessoryPick").value=look.accessory;
    const read=()=>({skin:$("#skinPick").value,hair:$("#hairPick").value,outfit:$("#outfitPick").value,
      hairStyle:$("#hairStylePick").value,accessory:$("#accessoryPick").value,body:$("#bodyPick").value});
    ["skinPick","hairStylePick","hairPick","outfitPick","accessoryPick","bodyPick"].forEach(id=>$("#"+id).addEventListener("input",()=>{$("#customPreview").innerHTML=avatarSVG(read())}));
    $("#saveLook").onclick=()=>{look=read();localStorage.setItem("rpsLook",JSON.stringify(look));paintProfile();$("#modal").classList.add("hidden");if(typeof toast==="function")toast("Your custom character is saved!");};
    $("#randomLook").onclick=()=>{const skins=["#c98662","#edbd9a","#a96e4e","#7e503f","#f0c9ae"],hairs=["#30213b","#211b24","#51302a","#d19a42","#273b55"],outfits=["#6557d9","#257e9b","#c04c83","#d18a35","#287d70"];
      $("#skinPick").value=skins[Math.floor(Math.random()*skins.length)];$("#hairPick").value=hairs[Math.floor(Math.random()*hairs.length)];$("#outfitPick").value=outfits[Math.floor(Math.random()*outfits.length)];
      $("#hairStylePick").value=["short","waves","spikes","curly","fringe","long","bob"][Math.floor(Math.random()*7)];
      $("#accessoryPick").value=["none","headset","cap","glasses","star"][Math.floor(Math.random()*5)];
      $("#customPreview").innerHTML=avatarSVG(read());};
  }
  // Make sample lobby avatars illustrated too, and label the online count honestly.
  function upgradeLobbyAvatars() {
    $$(".player-card,.person-row,.leader-row").forEach(row=>{
      const avatar=row.querySelector(".avatar");
      if(!avatar) return;
      const text=row.querySelector("strong")?.textContent || "";
      const preset=palette[text] || {...defaults,skin:"#d7a27c",outfit:"#287d70"};
      paintAvatar(avatar,preset);
    });
    const count=$("#onlineCount");
    if(count) count.textContent="8";
    const caption=count?.parentElement?.querySelector("small");
    if(caption) caption.innerHTML='Demo players <i class="live-dot"></i>';
  }
  const oldRenderPlayers=window.renderPlayers;
  if(typeof oldRenderPlayers==="function") {
    window.renderPlayers=()=>{oldRenderPlayers();upgradeLobbyAvatars();};
  }
  const oldRenderLeaderboard=window.renderLeaderboard;
  if(typeof oldRenderLeaderboard==="function") {
    window.renderLeaderboard=()=>{oldRenderLeaderboard();upgradeLobbyAvatars();};
  }
  $("#customizeBtn")?.addEventListener("click",openCustomizer);
  $("#editProfile")?.addEventListener("click",openCustomizer);
  $("#topAvatar")?.addEventListener("click",openCustomizer);
  renderGallery(); paintProfile(); upgradeLobbyAvatars();
  // Refresh character gallery after existing filter controls are used.
  $$(".character-filter").forEach(btn=>btn.addEventListener("click",()=>setTimeout(renderGallery,0)));
})();
