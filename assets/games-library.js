/* PürInstinct Games — educational library.
   Content slots are deliberately unpublished until the actual rules are approved.
   Fill approved games in the catalogue below; never infer game rules. */
(() => {
  "use strict";
  const zones = [
    {id:"vitesse",number:1,accent:"#ff650d",fr:"Vitesse",en:"Speed",image:"/assets/render-speed.jpg",introFr:"Réaction, accélération et vitesse de déplacement.",introEn:"Reaction, acceleration and movement speed."},
    {id:"agilite",number:2,accent:"#00c7df",fr:"Agilité",en:"Agility",image:"/assets/render-agility.jpg",introFr:"Coordination, changements de direction et contrôle du mouvement.",introEn:"Coordination, changes of direction and movement control."},
    {id:"pieds",number:3,accent:"#1765ff",fr:"Habiletés des pieds",en:"Foot Skills",image:"/assets/render-foot.jpg",introFr:"Contrôle, précision et coordination des pieds.",introEn:"Control, accuracy and foot coordination."},
    {id:"mains",number:4,accent:"#ccff00",fr:"Habiletés des mains",en:"Hand Skills",image:"/assets/render-hand.jpg",introFr:"Contrôle, précision et coordination des mains.",introEn:"Control, accuracy and hand coordination."},
    {id:"iq",number:5,accent:"#9747ff",fr:"Game IQ",en:"Game IQ",image:"/assets/render-iq.jpg",introFr:"Observation, anticipation et prise de décision.",introEn:"Awareness, anticipation and decision making."}
  ];
  // Replace these slots ONLY when each game's title, rules, media and safety are approved.
  const catalogue = zones.flatMap(zone => Array.from({length:3},(_,index)=>({
    id:zone.id+"-"+String(index+1).padStart(2,"0"),
    zoneId:zone.id, number:index+1, status:"draft",
    title:{fr:"",en:""},summary:{fr:"",en:""},
    objective:{fr:"",en:""},equipment:{fr:[],en:[]},
    setup:{fr:"",en:""},steps:{fr:[],en:[]},scoring:{fr:"",en:""},
    levels:{fr:[],en:[]},safety:{fr:"",en:""},teacherTips:{fr:"",en:""},
    videoUrl:"",imageUrl:"",durationMinutes:null,diagrams:[],mediaType:"video",quickVideoUrl:"",fullVideoUrl:"",approvedAt:null
  })));

  // First approved game. Media paths are stable and can be replaced independently.
  const tagMedia="/assets/games/ultimatum-tag/";
  const tagSteps=[
    {fr:"Introduction",en:"Introduction",frText:"PürInstinct Games → Zone Agilité → Ültimatum Tag.",enText:"PürInstinct Games → Agility Zone → Ültimatum Tag.",seconds:5,file:"00-introduction.mp4",diagram:"intro"},
    {fr:"Les équipes",en:"The teams",frText:"Deux équipes de trois joueurs. Un seul lion et une seule antilope en jeu à la fois.",enText:"Two teams of three. Only one lion and one antelope are active at a time.",seconds:5,file:"01-equipes.mp4",diagram:"teams"},
    {fr:"La chasse",en:"The chase",frText:"Le lion sort de sa base et a 7 secondes pour toucher l'antilope, qui esquive autour des cubes.",enText:"The lion leaves the base and has 7 seconds to tag the antelope, who dodges around the cubes.",seconds:5,file:"02-chasse.mp4",diagram:"chase"},
    {fr:"Touché !",en:"Tag!",frText:"Le lion touche l'antilope avant zéro : +1 point. Le même lion reste en jeu.",enText:"The lion tags the antelope before zero: +1 point. The same lion stays in play.",seconds:5,file:"03-touche.mp4",diagram:"tag"},
    {fr:"Enchaîne !",en:"Keep going!",frText:"Dès le toucher, le chrono repart immédiatement à 7 secondes. Le lion fait demi-tour.",enText:"The instant a tag is made, the timer resets to 7 seconds. The lion turns around.",seconds:5,file:"04-enchaine.mp4",diagram:"reset"},
    {fr:"Retour à la base",en:"Back to base",frText:"Le même lion entre complètement dans son enclos, pivote et repart vers une nouvelle antilope. Le chrono continue : aucun nouveau départ à 7 secondes.",enText:"The same lion fully enters the base, turns and chases a new antelope. The timer keeps counting down; it does not reset again.",seconds:10,file:"05-retour-base.mp4",diagram:"base"},
    {fr:"Inversion des rôles",en:"Switch roles",frText:"À zéro sans toucher, les équipes inversent leurs rôles. Un nouveau lion et une nouvelle antilope entrent en jeu. Les équipes gardent leurs couleurs.",enText:"At zero without a tag, the teams switch roles. A new lion and a new antelope enter play. Teams keep their colors.",seconds:8,file:"06-inversion.mp4",diagram:"switch"},
    {fr:"Victoire",en:"Victory",frText:"La première équipe qui atteint 5 points gagne la compétition.",enText:"The first team to reach 5 points wins.",seconds:8,file:"07-victoire.mp4",diagram:"win"}
  ];
  Object.assign(catalogue.find(g=>g.id==="agilite-01"),{
    status:"published",title:{fr:"Ültimatum Tag",en:"Ültimatum Tag"},
    summary:{fr:"3 contre 3 · 7 secondes · 5 points. Poursuis, esquive et enchaîne !",en:"3 vs 3 · 7 seconds · 5 points. Chase, dodge and keep going!"},
    equipment:{fr:["Cubes","Enclos de base","Chronomètre"],en:["Cubes","Base enclosure","Timer"]},
    imageUrl:tagMedia+"regles.jpg",mediaType:"interactive",tutorialSteps:tagSteps
  });

  const byId = id => catalogue.find(game=>game.id===id);
  const zoneById = id => zones.find(zone=>zone.id===id);
  const query = new URLSearchParams(location.search);
  let lang = query.get("lang") || (()=>{try{return localStorage.getItem("pi_lang")||"fr"}catch{return "fr"}})();
  if(lang!=="en") lang="fr";
  const label=(fr,en)=>lang==="en"?en:fr;
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const txt=obj=>escapeHtml(obj?.[lang]||obj?.fr||"");
  const href=(params={})=>{
    const q=new URLSearchParams();
    if(lang==="en")q.set("lang","en");
    for(const [k,v] of Object.entries(params))if(v)q.set(k,v);
    const base=params.jeu==="agilite-01" ? "/jeux/agilite/ultimatum-tag" : params.jeu ? "/jeux/"+params.jeu.replace(/-\d+$/,"")+"/jeu-"+params.jeu.split("-").at(-1) : params.zone ? "/jeux/"+params.zone : "/jeux";
    return base+(q.size?"?"+q.toString():"");
  };
  function pageTitle(fr,en){document.title=label(fr,en)+" | PürInstinct Games";}
  function zoneCard(zone){
    const title=label(zone.fr==="Game IQ"?"Zone Game IQ":"Zone "+zone.fr,zone.en==="Game IQ"?"Game IQ Zone":zone.en+" Zone");
    return `<a class="library-zone" style="--zone-accent:${zone.accent}" href="${href({zone:zone.id})}" aria-label="${escapeHtml(title)}">
      <div class="library-zone-visual"><img src="${zone.image}" loading="lazy" alt="${escapeHtml(label("Installation PürInstinct Games — "+zone.fr,"PürInstinct Games setup — "+zone.en))}"></div>
      <div class="library-zone-overlay"><div class="library-zone-top"><span class="library-zone-number">${String(zone.number).padStart(2,"0")}</span><span class="library-count">${label("03 JEUX","03 GAMES")}</span></div>
      <h2>${escapeHtml(title)}</h2><p class="library-zone-desc">${escapeHtml(label(zone.introFr,zone.introEn))}</p><span class="library-linktext">${label("EXPLORER LA ZONE","EXPLORE ZONE")} <span aria-hidden="true">↗</span></span></div>
    </a>`;
  }
  function gameCard(game){
    const approved=game.status==="published";
    const name=approved?txt(game.title):label("Jeu "+String(game.number).padStart(2,"0"),"Game "+String(game.number).padStart(2,"0"));
    return `<article class="library-game"><span class="library-count">${escapeHtml(game.id.toUpperCase())}</span>
    <h3>${name}</h3><p>${approved?txt(game.summary):label("Tutoriel en préparation. Règles à valider.","Tutorial in preparation. Rules pending approval.")}</p>
    <p class="library-game-meta">${game.durationMinutes?escapeHtml(game.durationMinutes)+" min · ":""}${label("Matériel","Equipment")} : ${approved&&game.equipment?.[lang]?.length?game.equipment[lang].map(escapeHtml).join(", "):label("À confirmer","To be confirmed")}</p>
    ${approved?`<a class="library-button" href="${href({jeu:game.id})}">${label("VOIR LE TUTORIEL","VIEW TUTORIAL")} ↗</a>`:`<a class="library-status library-draft-link" href="${href({jeu:game.id})}">${label("FICHE EN PRÉPARATION","DRAFT TUTORIAL")} ↗</a>`}</article>`;
  }
  function videoBlock(game){
    const video=game.fullVideoUrl || game.videoUrl;
    // Restrict embeds to secure hosts and local assets; never accept arbitrary HTML.
    if(video && (/^https:\/\/(www\.)?(youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/)/.test(video))){
      return `<iframe loading="lazy" src="${escapeHtml(video)}" title="${label("Tutoriel vidéo","Video tutorial")}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    }
    if(video && /^\/assets\/[a-z0-9/_\-.]+\.mp4$/i.test(video)){
      return `<video src="${escapeHtml(video)}" controls playsinline preload="metadata"></video>`;
    }
    return `<div class="library-video-placeholder"><span>${label("VIDÉO EN PRÉPARATION","VIDEO COMING SOON")}</span></div>`;
  }
  const section=(title,body)=>`<section class="library-tutorial-section"><h2>${title}</h2><div>${body||label("À confirmer après validation.","To be confirmed after approval.")}</div></section>`;

  let stopTagPlayer=()=>{};
  function tagTutorial(game){
    const rules=[
      [label("LES ÉQUIPES","THE TEAMS"),label("3 joueurs par équipe. Un lion contre une antilope à la fois.","3 players per team. One lion versus one antelope at a time.")],
      [label("LA CHASSE","THE CHASE"),tagSteps[2][lang+"Text"]],
      [label("TOUCHÉ !","TAG!"),tagSteps[3][lang+"Text"]],
      [label("ENCHAÎNE !","KEEP GOING!"),tagSteps[4][lang+"Text"]+" "+tagSteps[5][lang+"Text"]],
      [label("TEMPS ÉCOULÉ","TIME'S UP"),tagSteps[6][lang+"Text"]]
    ];
    return `<style>
    .tag-page{max-width:1100px;margin:auto;color:#f4f4ef}.tag-page *{box-sizing:border-box}.tag-page h2{font:italic 900 clamp(32px,5vw,58px)/1 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;margin:12px 0 20px}.tag-section{margin:0 0 40px}.tag-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 28px}.tag-stat{padding:16px 8px;border:1px solid #424242;background:#171717;text-align:center}.tag-stat strong{display:block;color:#ccff00;font:italic 900 clamp(28px,5vw,50px)/1 "Barlow Condensed",Impact,sans-serif}.tag-stat span{display:block;margin-top:7px;font-size:12px;letter-spacing:.08em}.tag-poster{display:block;width:100%;height:auto;max-height:1000px;object-fit:contain;background:#111;border:1px solid #353535}.tag-rules{display:grid;gap:6px;margin-top:12px}.tag-rule{display:grid;grid-template-columns:48px 1fr;gap:14px;align-items:center;padding:15px;background:#171717;border:1px solid #343434}.tag-rule b{font:italic 900 34px/1 "Barlow Condensed",Impact,sans-serif;color:#ccff00}.tag-rule h3{font:italic 900 24px/1.1 "Barlow Condensed",Impact,sans-serif;margin:0 0 5px}.tag-rule p{margin:0;color:#ddd;line-height:1.4}.tag-rule.key{border-color:#9662ef}.tag-victory{text-align:center;background:#ccff00;color:#111;padding:16px;font:italic 900 35px/1 "Barlow Condensed",Impact,sans-serif}.tag-player{background:#111;border:1px solid #414141;padding:clamp(12px,3vw,28px)}.tag-modes,.tag-controls{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.tag-page button{font:700 14px "Barlow",sans-serif;cursor:pointer;color:#fff;background:#242424;border:1px solid #505050;padding:12px 15px}.tag-page button[aria-pressed="true"],.tag-page .tag-next{background:#ccff00;color:#111;border-color:#ccff00}.tag-page button:disabled{opacity:.4;cursor:default}.tag-page button:focus-visible{outline:2px solid white;outline-offset:2px}.tag-screen{aspect-ratio:16/9;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 25%,#382053,#10111a 70%);border:1px solid #454052;display:grid;place-items:center}.tag-screen video{width:100%;height:100%;object-fit:contain;position:absolute;inset:0;background:#000}.tag-screen [hidden],.tag-page [hidden]{display:none!important}.tag-fallback{text-align:center;padding:12px;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center}.tag-fallback svg{width:100%;max-height:75%;display:block}.tag-fallback small{color:#ccc;font-size:clamp(10px,2vw,14px);display:block;margin-top:5px}.tag-progress{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin:15px 0}.tag-progress span{height:5px;background:#383838}.tag-progress .on{background:#ccff00}.tag-current{color:#ccff00;font-size:12px;font-weight:700;letter-spacing:.1em}.tag-step-title{font:italic 900 clamp(28px,5vw,48px)/1 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;margin:10px 0}.tag-description{min-height:3em;color:#eee;margin:8px 0 16px;line-height:1.5}.tag-controls button:last-child{margin-left:auto}.tag-chapters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:20px}.tag-chapters button{text-align:left;display:flex;align-items:center;gap:10px}.tag-chapters b{font:italic 900 25px/1 "Barlow Condensed",Impact,sans-serif;color:#ccff00}.tag-chapters button[aria-current="step"]{background:#272e15;border-color:#ccff00}.tag-note{font-size:13px;color:#aaa;line-height:1.4;margin:10px 0}.tag-back{display:inline-block;margin-top:20px;color:#ccff00;font-weight:700;text-decoration:none}.tag-page .tag-rule[hidden]{display:none}@media(max-width:600px){.tag-chapters{grid-template-columns:1fr}.tag-rule{grid-template-columns:33px 1fr;gap:8px;padding:10px}.tag-rule b{font-size:27px}.tag-controls button{padding:10px}.tag-description{min-height:0}}
    </style>
    <div class="tag-page">
      <div class="tag-stats"><div class="tag-stat"><strong>3 VS 3</strong><span>${label("ÉQUIPES","TEAMS")}</span></div><div class="tag-stat"><strong>7 SEC</strong><span>${label("CHRONO","TIMER")}</span></div><div class="tag-stat"><strong>5 PTS</strong><span>${label("VICTOIRE","VICTORY")}</span></div></div>
      <section class="tag-section" aria-labelledby="tag-rules-title">
        <p class="library-eyebrow">01 / ${label("LES RÈGLES","THE RULES")}</p>
        <h2 id="tag-rules-title">${label("COMPRENDRE LE JEU","UNDERSTAND THE GAME")}</h2>
        <a id="tag-poster-link" href="${game.imageUrl}" target="_blank" rel="noopener" hidden><img id="tag-poster" class="tag-poster" alt="${label("Affiche Ültimatum Tag : équipes, chasse, point, retour à la base, inversion et victoire","Ültimatum Tag rules poster")}" src="${game.imageUrl}"></a>
        <div class="tag-rules">${rules.map((r,i)=>`<div class="tag-rule ${i===3?"key":""}"><b>${String(i+1).padStart(2,"0")}</b><div><h3>${escapeHtml(r[0])}</h3><p>${escapeHtml(r[1])}</p></div></div>`).join("")}<div class="tag-victory">5 POINTS = ${label("VICTOIRE","VICTORY")}</div></div>
      </section>
      <section class="tag-section" aria-labelledby="tag-watch-title">
        <p class="library-eyebrow">02 / ${label("TUTORIEL","TUTORIAL")}</p><h2 id="tag-watch-title">${label("VOIR LE JEU EN ACTION","SEE THE GAME IN ACTION")}</h2>
        <div class="tag-player">
          <div class="tag-modes" role="group" aria-label="${label("Mode de lecture","Playback mode")}"><button id="tag-all" aria-pressed="false">${label("▶ Tout regarder","▶ Watch all")}</button><button id="tag-manual" aria-pressed="true">${label("Étape par étape","Step by step")}</button></div>
          <div class="tag-screen"><div id="tag-fallback" class="tag-fallback"></div><video id="tag-video" muted playsinline preload="metadata" hidden></video></div>
          <p id="tag-media-note" class="tag-note"></p>
          <div id="tag-progress" class="tag-progress" aria-hidden="true"></div><div id="tag-current" class="tag-current"></div>
          <div id="tag-step-title" class="tag-step-title"></div><p id="tag-description" class="tag-description"></p>
          <div class="tag-controls"><button id="tag-prev">${label("← Précédent","← Previous")}</button><button id="tag-replay">${label("Rejouer","Replay")}</button><button id="tag-next" class="tag-next">${label("Suivant →","Next →")}</button></div>
          <div id="tag-chapters" class="tag-chapters">${tagSteps.map((s,i)=>`<button data-tag-step="${i}"><b>${String(i).padStart(2,"0")}</b><span>${escapeHtml(s[lang])}</span></button>`).join("")}</div>
        </div>
      </section>
      <a class="tag-back" href="${href({zone:"agilite"})}">← ${label("Retour à la zone Agilité","Back to Agility Zone")}</a>
    </div>`;
  }
  function mountTagPlayer(){
    const $=id=>document.getElementById(id);
    const video=$("tag-video"), fallback=$("tag-fallback"), poster=$("tag-poster");
    if(!video)return;
    let current=0,auto=false,timeout=null,paused=false,version=0;
    const clear=()=>{clearTimeout(timeout);timeout=null;};
    const showPoster=()=>{$("tag-poster-link").hidden=false;};
    poster.addEventListener("load",showPoster);
    if(poster.complete&&poster.naturalWidth)showPoster();
    const diagram=s=>{
      const green="#ccff00",purple="#b78aff",white="#f4f4ef";
      const circle=(x,y,c,n)=>`<circle cx="${x}" cy="${y}" r="16" fill="${c}"/><text x="${x}" y="${y+5}" fill="#111" text-anchor="middle" font-size="13" font-weight="bold">${n}</text>`;
      const arrow=(x,y,X,Y,c)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 7" marker-end="url(#${c===green?"tg":"tp"})"/>`;
      const base=`<rect x="20" y="62" width="82" height="110" rx="8" fill="#29311b" stroke="${green}" stroke-width="2"/><text x="61" y="81" text-anchor="middle" fill="${green}" font-size="11" font-weight="bold">BASE</text>`;
      const cubes=[[145,55],[225,145],[292,55],[350,140]].map(([x,y])=>`<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="#33294c" stroke="#9268dc" stroke-width="2"/>`).join("");
      let scene=base+cubes;
      if(s.diagram==="intro")scene=`<text x="220" y="77" text-anchor="middle" fill="${white}" font-size="25" font-weight="bold">PÜRINSTINCT GAMES</text><text x="220" y="112" text-anchor="middle" fill="${green}" font-size="19" font-weight="bold">${label("ZONE AGILITÉ","AGILITY ZONE")}</text><text x="220" y="154" text-anchor="middle" fill="${white}" font-size="29" font-weight="bold">ÜLTIMATUM TAG</text>`;
      else if(s.diagram==="teams")scene=[70,115,160].map((y,i)=>circle(85,y,green,i+1)+circle(355,y,purple,i+1)).join("")+`<text x="220" y="120" text-anchor="middle" fill="${white}" font-size="31" font-weight="bold">3 VS 3</text>`;
      else if(s.diagram==="chase")scene+=arrow(150,115,245,115,green)+arrow(290,115,395,100,purple)+circle(135,115,green,1)+circle(280,115,purple,1)+`<text x="220" y="32" text-anchor="middle" fill="${white}" font-size="20" font-weight="bold">7 SEC</text>`;
      else if(s.diagram==="tag")scene+=circle(255,110,green,1)+circle(287,110,purple,1)+`<text x="220" y="32" text-anchor="middle" fill="${green}" font-size="25" font-weight="bold">+1 POINT</text>`;
      else if(s.diagram==="reset")scene+=circle(260,110,green,1)+arrow(236,110,109,110,green)+`<text x="220" y="32" text-anchor="middle" fill="${green}" font-size="23" font-weight="bold">7 SEC ↻</text>`;
      else if(s.diagram==="base")scene+=circle(62,122,green,1)+arrow(85,125,195,125,green)+circle(310,105,purple,2)+`<text x="220" y="32" text-anchor="middle" fill="${white}" font-size="16" font-weight="bold">${label("LE CHRONO CONTINUE","TIMER KEEPS RUNNING")}</text>`;
      else if(s.diagram==="switch")scene=circle(100,105,purple,2)+circle(340,105,green,2)+arrow(130,105,305,105,purple)+`<text x="220" y="35" text-anchor="middle" fill="${white}" font-size="22" font-weight="bold">0:00 → 7 SEC</text><text x="220" y="177" text-anchor="middle" fill="${white}" font-size="15" font-weight="bold">${label("NOUVEAUX JOUEURS","NEW PLAYERS")}</text>`;
      else if(s.diagram==="win")scene=`<text x="220" y="85" text-anchor="middle" fill="${green}" font-size="53" font-weight="bold">4 — 5</text><text x="220" y="141" text-anchor="middle" fill="${purple}" font-size="28" font-weight="bold">${label("VICTOIRE !","VICTORY!")}</text>`;
      return `<svg viewBox="0 0 440 210" role="img" aria-label="${escapeHtml(s[lang])}"><defs><marker id="tg" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill="${green}"/></marker><marker id="tp" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill="${purple}"/></marker></defs><rect x="6" y="6" width="428" height="198" rx="12" fill="none" stroke="#685482" stroke-width="1.5"/>${scene}</svg><small>${label("Schéma pédagogique provisoire","Temporary instructional diagram")}</small>`;
    };
    const schedule=()=>{clear();if(auto&&!paused)timeout=setTimeout(advance,tagSteps[current].seconds*1000);};
    const advance=()=>{if(current<7)load(current+1);else{auto=false;paused=false;clear();syncMode();}};
    const syncMode=()=>{$("tag-all").setAttribute("aria-pressed",String(auto));$("tag-all").textContent=auto?label("■ Arrêter la lecture","■ Stop playback"):label("▶ Tout regarder","▶ Watch all");$("tag-manual").setAttribute("aria-pressed",String(!auto));video.loop=!auto;};
    function load(n){
      clear();const v=++version;current=Math.max(0,Math.min(7,n));const s=tagSteps[current];
      video.pause();video.hidden=true;fallback.hidden=false;fallback.innerHTML=diagram(s);
      $("tag-media-note").textContent=label("Animation en préparation sur le site. Les règles restent accessibles ci-dessus.","Animation pending on the site. The rules remain available above.");
      $("tag-progress").innerHTML=tagSteps.map((_,i)=>`<span class="${i<=current?"on":""}"></span>`).join("");
      $("tag-current").textContent=label("ÉTAPE ","STEP ")+String(current).padStart(2,"0")+"  /  08";
      $("tag-step-title").textContent=s[lang];$("tag-description").textContent=s[lang+"Text"];
      $("tag-prev").disabled=current===0;$("tag-next").textContent=current===7?label("Recommencer ↻","Restart ↻"):label("Suivant →","Next →");
      document.querySelectorAll("[data-tag-step]").forEach(b=>b.setAttribute("aria-current",Number(b.dataset.tagStep)===current?"step":"false"));
      video.onloadeddata=()=>{if(v!==version)return;clear();video.hidden=false;fallback.hidden=true;$("tag-media-note").textContent="";video.loop=!auto;video.play().catch(()=>{video.controls=true;});};
      video.onerror=()=>{if(v!==version)return;video.hidden=true;fallback.hidden=false;schedule();};
      video.onended=()=>{if(v===version&&auto)advance();};
      video.src=tagMedia+s.file;video.load();syncMode();schedule();
    }
    $("tag-all").onclick=()=>{if(auto){auto=false;clear();syncMode();}else{auto=true;paused=false;load(0);}};
    $("tag-manual").onclick=()=>{auto=false;clear();syncMode();};
    $("tag-prev").onclick=()=>load(current-1);
    $("tag-next").onclick=()=>{if(current===7)auto=false;load(current===7?0:current+1);};
    $("tag-replay").onclick=()=>load(current);
    document.querySelectorAll("[data-tag-step]").forEach(b=>b.onclick=()=>load(Number(b.dataset.tagStep)));
    stopTagPlayer=()=>{clear();version++;video.onended=null;video.onloadeddata=null;video.onerror=null;video.pause();};
    load(0);
  }

  function tutorial(game){
    if(game.id==="agilite-01")return tagTutorial(game);
    const zone=zoneById(game.zoneId);
    const string=value=>txt(value)||label("À confirmer après validation.","To be confirmed after approval.");
    const steps=(game.steps?.[lang]||[]).map(s=>`<li>${escapeHtml(s)}</li>`).join("");
    const equipment=(game.equipment?.[lang]||[]).map(s=>`<li>${escapeHtml(s)}</li>`).join("");
    const levels=(game.levels?.[lang]||[]).map(s=>`<li>${escapeHtml(s)}</li>`).join("");
    const siblings=catalogue.filter(g=>g.zoneId===game.zoneId);
    const pos=siblings.findIndex(g=>g.id===game.id);
    return `<div class="library-tutorial">
      <p class="library-eyebrow">${escapeHtml(label(zone.fr,zone.en))}</p>
      <h2>${txt(game.title)||label("Jeu ","Game ")+String(game.number).padStart(2,"0")}</h2><p class="library-status">${game.status==="published"?label("OFFICIEL","OFFICIAL"):label("BROUILLON — NON VALIDÉ","DRAFT — UNAPPROVED")}</p>
      <div class="library-video">${game.status==="published"?videoBlock(game):`<div class="library-video-placeholder">${label("VIDÉO EN PRÉPARATION","VIDEO COMING SOON")}</div>`}</div>
      ${section(label("OBJECTIF","OBJECTIVE"),`<p>${string(game.objective)}</p>`)}
      ${section(label("MATÉRIEL","EQUIPMENT"),equipment?`<ul>${equipment}</ul>`:"")}
      ${section(label("PRÉPARATION DU TERRAIN","FIELD SETUP"),`<p>${string(game.setup)}</p>`)}
      ${section(label("COMMENT JOUER","HOW TO PLAY"),steps?`<ol>${steps}</ol>`:"")}
      ${section(label("POINTAGE","SCORING"),`<p>${string(game.scoring)}</p>`)}
      ${section(label("NIVEAUX","LEVELS"),levels?`<ul>${levels}</ul>`:"")}
      ${section(label("SÉCURITÉ","SAFETY"),`<p>${string(game.safety)}</p>`)}
      ${section(label("CONSEILS POUR LES ENSEIGNANTS","TEACHER TIPS"),`<p>${string(game.teacherTips)}</p>`)}
      <div class="library-tutorial-nav">${pos>0?`<a href="${href({jeu:siblings[pos-1].id})}">← ${label("JEU PRÉCÉDENT","PREVIOUS GAME")}</a>`:""}
      <a href="${href({zone:zone.id})}">${label("RETOUR À LA ZONE","BACK TO ZONE")}</a>
      ${pos>=0 && pos<siblings.length-1?`<a href="${href({jeu:siblings[pos+1].id})}">${label("JEU SUIVANT","NEXT GAME")} →</a>`:""}</div></div>`;
  }
  function render(){
    stopTagPlayer();stopTagPlayer=()=>{};
    const parts=location.pathname.split("/").filter(Boolean);
    const pathZone=parts[0]==="jeux"?parts[1]:null;
    const pathGame=pathZone==="agilite" && parts[2]==="ultimatum-tag" ? "agilite-01" : parts[0]==="jeux" && /^jeu-\d{2}$/.test(parts[2]||"")?pathZone+"-"+parts[2].slice(4):null;
    const chosenGame=byId(pathGame||query.get("jeu")),chosenZone=zoneById(pathZone||query.get("zone"));
    const activeGame=chosenGame||null;
    const zone=activeGame?zoneById(activeGame.zoneId):chosenZone;
    const title=document.getElementById("library-title");
    const intro=document.getElementById("library-intro");
    const disclaimer=document.getElementById("library-disclaimer");
    const crumb=document.getElementById("library-breadcrumb");
    const root=document.getElementById("library-content");
    document.getElementById("library-eyebrow").textContent=label("BIBLIOTHÈQUE PÉDAGOGIQUE","LEARNING LIBRARY");
    if(activeGame){
      title.innerHTML=txt(activeGame.title)||label("Jeu ","Game ")+String(activeGame.number).padStart(2,"0");intro.textContent=activeGame.summary?.[lang]||"";
      disclaimer.hidden=activeGame.status==="published";
      disclaimer.textContent=label("Fiche en préparation : les informations pédagogiques ne sont pas encore validées.","Draft tutorial: pedagogical information has not yet been approved.");
      root.innerHTML=tutorial(activeGame);
      if(activeGame.id==="agilite-01")mountTagPlayer();
      crumb.innerHTML=`<a href="${href()}">${label("Jeux","Games")}</a> / <a href="${href({zone:zone.id})}">${escapeHtml(label(zone.fr,zone.en))}</a>`;
      pageTitle(activeGame.title.fr,activeGame.title.en);
    }else if(zone){
      title.textContent=label(zone.fr,zone.en).toUpperCase();
      intro.textContent=label(zone.introFr,zone.introEn);
      disclaimer.hidden=false;
      disclaimer.textContent=label("Découvre les jeux disponibles. Les autres tutoriels sont en préparation.","Discover the available games. Other tutorials are in preparation.");
      crumb.innerHTML=`<a href="${href()}">${label("Jeux","Games")}</a> / ${escapeHtml(label(zone.fr,zone.en))}`;
      root.innerHTML=`<img class="library-zone-banner" src="${zone.image}" style="--zone-accent:${zone.accent}" alt="${escapeHtml(label(zone.fr,zone.en))}"><div class="library-game-grid">${catalogue.filter(g=>g.zoneId===zone.id).map(gameCard).join("")}</div>`;
      pageTitle(zone.fr,zone.en);
    }else{
      title.innerHTML=label("15 JEUX. <em>5 ZONES.</em> UNE EXPÉRIENCE.","15 GAMES. <em>5 ZONES.</em> ONE EXPERIENCE.");
      intro.textContent=label("Découvre les jeux, apprends les règles et prépare-toi aux PürInstinct Games.","Discover the games, learn the rules and get ready for PürInstinct Games.");
      disclaimer.hidden=false;disclaimer.textContent=label("Les jeux sont publiés progressivement, au fur et à mesure de leur validation.","Games are published progressively as they are approved.");
      crumb.innerHTML="";root.innerHTML=`<div class="library-zone-grid">${zones.map(zoneCard).join("")}</div>`;
      pageTitle("Jeux et tutoriels","Games and tutorials");
    }
    document.querySelector('[data-library-nav-zones]').textContent=label("Les 5 zones","The 5 Zones");
    document.querySelector('[data-library-nav-games]').textContent=label("JEUX","GAMES");
    document.querySelector('[data-library-nav-program]').textContent=label("Le programme","The Program");
    document.querySelector('[data-library-nav-budget]').textContent=label("Estimer mon budget","Estimate My Budget");
    document.querySelector('[data-library-nav-contact]').textContent="Contact";
    document.querySelectorAll(".site-language button").forEach(b=>b.setAttribute("aria-pressed",String(b.lang===lang)));
    document.documentElement.lang=lang;
    document.querySelectorAll('a[href^="/"]').forEach(a=>{
      if(a.classList.contains("home-logo"))return;
      const u=new URL(a.href);if(u.origin!==location.origin)return;
      if(lang==="en")u.searchParams.set("lang","en");else u.searchParams.delete("lang");
      a.href=u.pathname+u.search+u.hash;
    });
  }
  document.querySelectorAll(".site-language button").forEach(button=>button.addEventListener("click",()=>{
    lang=button.lang;
    try{localStorage.setItem("pi_lang",lang)}catch{}
    if(lang==="en")query.set("lang","en");else query.delete("lang");
    history.replaceState(null,"",location.pathname+(query.size?"?"+query.toString():""));
    render();
  }));
  render();
})();
