/* RAFORI FANTASY — extension narrative EDENE / royaumes (V32.9.x)
   Extension additive : ne remplace pas les systèmes de combat, sauvegarde ou déplacement existants. */
(function(){
  "use strict";
  if(window.__RAFORI_EDENE_EXTENSION__) return;
  window.__RAFORI_EDENE_EXTENSION__ = true;

  window.RAFORI_KINGDOMS = [
    {id:"durnharg",name:"Durnharg",people:"Nains",emblem:"⚒️",color:0x78818e,biome:"Montagnes et cités de pierre"},
    {id:"vaeloria",name:"Vaeloria",people:"Elfes",emblem:"🌿",color:0x4f9a69,biome:"Forêts anciennes"},
    {id:"alderane",name:"Aldérane",people:"Humains",emblem:"☀️",color:0xd5ae58,biome:"Plaines et terres cultivées"},
    {id:"tharok",name:"Tharok",people:"Semi-humains",emblem:"🐺",color:0x9a6548,biome:"Hautes terres sauvages"},
    {id:"elyndor",name:"Elyndor",people:"Peuples mêlés",emblem:"🔮",color:0x8174b5,biome:"Vallées et terres mystiques"},
    {id:"drakarys",name:"Drakarys",people:"Dragons",emblem:"🐉",color:0xb95742,biome:"Terres volcaniques"}
  ];
  window.RAFORI_NEW_VEGETATION = [
    "Saule-lanterne","Arbre aux feuilles d'argent","Cèdre rouge","Épine-de-lune","Fougère géante",
    "Fleur des brumes","Champignon-lanterne","Roseau cristallin","Arbre tortueux","Herbe étoilée"
  ];
  window.RAFORI_MAGICAL_CREATURES = [
    {id:"luciole_geante",name:"Luciole géante",emoji:"✨",habitat:"forêt",night:true},
    {id:"renard_spectral",name:"Renard spectral",emoji:"🦊",habitat:"forêt",night:true},
    {id:"cerf_lunaire",name:"Cerf lunaire",emoji:"🦌",habitat:"clairière",night:true},
    {id:"griffon_juvenile",name:"Jeune griffon",emoji:"🦅",habitat:"montagne",night:false},
    {id:"serpent_cristal",name:"Serpent de cristal",emoji:"🐍",habitat:"grotte",night:true}
  ];

  const waitForGame = () => {
    const g = window.__game || window.game;
    if(!g || !g.scene || !g.player || !g.renderer || !window.THREE) return false;
    if(g._rafEdeneBuilt) return true;
    g._rafEdeneBuilt = true;
    try { buildWorld(g); } catch(err) { console.error("[RAF EDENE]",err); g._rafEdeneBuilt=false; return false; }
    return true;
  };

  function buildWorld(g){
    const T = window.THREE;
    const waterY = (typeof CONFIG!=="undefined" ? CONFIG.waterLevel : 0) + 1.2;
    const island = {x:1600,z:-1600};
    const humanPort = {x:-650,z:-650};
    const city = {x:-590,z:-650};
    const group = new T.Group();
    group.name = "RAFORI_EDENE_ISLAND";
    group.position.set(island.x,waterY,island.z);
    const mat = (color,roughness=0.9)=>new T.MeshStandardMaterial({color,roughness,flatShading:true});
    const add=(geo,m,x,y,z,sx=1,sy=1,sz=1,parent=group)=>{
      const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
    };
    const sand=mat(0xd8c18c),grass=mat(0x567c45),darkGrass=mat(0x345b38),wood=mat(0x765034),stone=mat(0x777c78),roof=mat(0x704632),gold=mat(0xd5aa54,0.45),water=mat(0x2c8eaa,0.35);
    // Île isolée au nord-est : anneau côtier, plateau naturel et petite forêt.
    add(new T.CylinderGeometry(82,96,5,48),sand,0,0,0,1,1,0.78);
    add(new T.CylinderGeometry(68,76,8,40),grass,0,4,0,1,1,0.78);
    add(new T.ConeGeometry(20,18,8),darkGrass,-12,14,-8,1.3,1,1);
    add(new T.ConeGeometry(13,12,7),grass,22,10,14,1.1,1,1);
    // 10 silhouettes végétales variées, réparties sans surcharge.
    const treePositions=[[-38,-24],[-24,26],[-8,-34],[12,30],[34,-20],[43,8],[-44,4],[4,44],[26,42],[-15,8]];
    treePositions.forEach((p,i)=>{
      const trunk=add(new T.CylinderGeometry(.7,.95,6,6),wood,p[0],7,p[1]);
      const colors=[0x4f7c43,0x628b55,0x78966a,0x426b4c,0x6b8c48];
      add(new T.ConeGeometry(5+i%3,10+i%4,6),mat(colors[i%colors.length]),p[0],13,p[1],1,1,1);
      if(i===5||i===8) add(new T.SphereGeometry(2.2,7,5),mat(0xb8a5e8,.5),p[0]+2,18,p[1],1,1,1);
    });
    // Sentier forestier jusqu'au port.
    add(new T.BoxGeometry(6,.25,42),sand,12,8,34,1,1,1);
    // Quai d'EDENE et petite capitainerie.
    add(new T.BoxGeometry(18,1.1,34),wood,0,6,83);
    for(let z=70;z<=96;z+=13) for(let x of [-7,7]) add(new T.CylinderGeometry(.65,.8,5,6),wood,x,4,z);
    add(new T.BoxGeometry(15,9,12),stone,-22,9,73);
    add(new T.ConeGeometry(12,5,4),roof,-22,16,73,1,1,1);
    add(new T.BoxGeometry(3,5,.5),wood,-22,8,79);
    // Bateau de traversée, visible au quai.
    const boat=new T.Group();boat.position.set(0,6,105);group.add(boat);
    add(new T.BoxGeometry(13,2,27),wood,0,0,0,1,1,1,boat);
    add(new T.ConeGeometry(8,5,4),wood,0,2,-10,1,1,1,boat);
    add(new T.CylinderGeometry(.25,.25,14,6),wood,0,8,-2,1,1,1,boat);
    add(new T.BoxGeometry(0.3,8,7),mat(0xe8dfc7),0,13,-2,1,1,1,boat);
    g.scene.add(group);

    // Petit port humain sur le continent, à proximité de la route vers la ville.
    const hp=new T.Group();hp.name="RAFORI_HUMAN_PORT";hp.position.set(humanPort.x,waterY,humanPort.z);
    const dock=(geo,m,x,y,z,sx=1,sy=1,sz=1)=>add(geo,m,x,y,z,sx,sy,sz,hp);
    dock(new T.BoxGeometry(28,1.2,42),wood,0,1,28);
    for(let z=12;z<=46;z+=16) for(let x of [-11,11]) dock(new T.CylinderGeometry(.7,.9,6,6),wood,x,-1,z);
    dock(new T.BoxGeometry(17,10,13),stone,22,5,12);
    dock(new T.ConeGeometry(13,5,4),roof,22,13,12,1,1,1);
    dock(new T.BoxGeometry(3,5,.5),wood,22,4,19);
    dock(new T.BoxGeometry(2,12,2),gold,-13,6,7);
    dock(new T.ConeGeometry(3,3,6),gold,-13,13,7);
    g.scene.add(hp);

    // Balisage de l'ancien aventurier et chemin vers la ville humaine.
    const marker=new T.Group();marker.position.set(city.x,waterY,city.z);
    add(new T.CylinderGeometry(.5,.8,4,7),wood,0,2,0,1,1,1,marker);
    add(new T.SphereGeometry(1.2,8,6),gold,0,4.8,0,1,1,1,marker);
    g.scene.add(marker);

    const stateKey="rafori_edene_story_v1";
    let story={stage:"forest",paid:false,arrived:false,metElder:false};
    try{const saved=JSON.parse(localStorage.getItem(stateKey)||"null");if(saved&&typeof saved==="object")story=Object.assign(story,saved);}catch(_){}
    const save=()=>{try{localStorage.setItem(stateKey,JSON.stringify(story));}catch(_){}};
    const player=g.player;
    // Départ dans la forêt de l'île d'EDENE : le port se découvre après le sentier.
    if(!story.arrived && story.stage==="forest"){
      player.position.set(island.x-25,waterY+9,island.z+18);
      if(player.vel&&player.vel.set)player.vel.set(0,0,0);
      if(g.world&&g.world.update)for(let i=0;i<8;i++)g.world.update(player.position.x,player.position.z);
    }
    const panel=document.createElement("div");
    panel.id="rafEdenePanel";
    panel.style.cssText="position:fixed;z-index:15000;left:50%;bottom:max(22px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(440px,92vw);padding:16px 18px;border:1px solid rgba(232,199,122,.65);border-radius:14px;background:linear-gradient(145deg,rgba(18,31,38,.97),rgba(7,15,23,.98));box-shadow:0 12px 40px #0009;color:#f8efd9;font:14px system-ui;display:none;pointer-events:auto";
    panel.innerHTML='<div id="rafEdeneTitle" style="font-weight:800;color:#edcf87;font-size:17px;margin-bottom:7px"></div><div id="rafEdeneText" style="line-height:1.45;margin-bottom:12px"></div><button id="rafEdeneAction" style="border:1px solid #d5aa54;background:#8b652f;color:#fff4d8;border-radius:9px;padding:10px 15px;font-weight:800;cursor:pointer;width:100%"></button><button id="rafEdeneClose" style="border:0;background:transparent;color:#c9c2b2;padding:8px;width:100%;cursor:pointer">Fermer</button>';
    document.body.appendChild(panel);
    const title=panel.querySelector("#rafEdeneTitle"),body=panel.querySelector("#rafEdeneText"),action=panel.querySelector("#rafEdeneAction");
    const open=(t,b,a,fn)=>{title.textContent=t;body.textContent=b;action.textContent=a;action.onclick=fn;panel.style.display="block";g.menuOpen=true;if(g.input&&g.input.keys)g.input.keys.clear();};
    const close=()=>{panel.style.display="none";g.menuOpen=false;};
    panel.querySelector("#rafEdeneClose").onclick=close;
    let near="";let lastInteract=0;
    function payAndSail(){
      if(story.paid){close();return;}
      if(!g.rpg||g.rpg.gold<10){open("Le navigateur","La traversée coûte 10 pièces d’or. Il t’en manque pour embarquer.","Compris",close);return;}
      g.rpg.gold-=10;story.paid=true;story.stage="sailing";save();
      if(g.rpg.refresh)g.rpg.refresh();if(g.rpg.save)g.rpg.save(true);
      open("La traversée","Tu remets 10 pièces d’or au navigateur. Le bateau quitte EDENE et met le cap sur le royaume des humains.","Continuer",()=>{
        close();
        boat.position.set(0,6,105);
        const start=performance.now(),duration=2400;
        const animate=now=>{
          const p=Math.min(1,(now-start)/duration);
          boat.position.x=Math.sin(p*Math.PI)*8;
          boat.position.z=105-p*260;
          boat.position.y=6+Math.sin(p*Math.PI)*1.5;
          if(p<1)requestAnimationFrame(animate);
          else{
            story.arrived=true;story.stage="human_port";save();
            player.position.set(humanPort.x+4,waterY+2,humanPort.z+38);
            if(player.vel&&player.vel.set)player.vel.set(0,0,0);
            g.cam.yaw=Math.PI/2;
            if(g.world&&g.world.update)for(let i=0;i<8;i++)g.world.update(player.position.x,player.position.z);
            open("Port du royaume humain","Le navigateur t’a déposé au port d’Aldérane. L’ancien aventurier t’attend dans la ville, au bout du chemin.","Voir la direction",()=>{
              close();g.waypoint={x:city.x,y:waterY,z:city.z};story.stage="find_elder";save();
              if(g.rpg&&g.rpg.toast)g.rpg.toast("Nouvel objectif : retrouver l’ancien aventurier dans la ville humaine.");
            });
          }
        };
        requestAnimationFrame(animate);
      });
    }
    function meetElder(){
      if(story.metElder){open("Ancien aventurier","Tu as déjà rencontré l’ancien aventurier. Il t’a parlé des six royaumes et des dangers qui se réveillent.","Fermer",close);return;}
      story.metElder=true;story.stage="elder_met";save();
      open("L’ancien aventurier","Enfin te voilà. Les six royaumes — Durnharg, Vaeloria, Aldérane, Tharok, Elyndor et Drakarys — sont liés par d’anciennes frontières. Ton voyage ne fait que commencer. Je vais t’apprendre ce que les cartes ne racontent pas…","Poursuivre l’aventure",()=>{
        close();if(g.rpg&&g.rpg.toast)g.rpg.toast("Quête accomplie : rencontre avec l’ancien aventurier.");if(g.rpg&&g.rpg.save)g.rpg.save(true);
      });
    }
    const keyHandler=e=>{
      if(e.code!=="KeyF"||!g.started||g.menuOpen||panel.style.display==="block")return;
      const p=player.position;
      const dIsland=Math.hypot(p.x-(island.x+0),p.z-(island.z+78));
      const dHuman=Math.hypot(p.x-(humanPort.x+22),p.z-(humanPort.z+12));
      const dElder=Math.hypot(p.x-city.x,p.z-city.z);
      if(dIsland<18){e.preventDefault();open("Le navigateur d’EDENE","Je peux te conduire au port du royaume des humains. La traversée coûte 10 pièces d’or.","Payer 10 pièces d’or et embarquer",payAndSail);}
      else if(dHuman<22){e.preventDefault();open("Port d’Aldérane","Le port est animé. La ville où vit l’ancien aventurier se trouve juste au-delà du quai.","Continuer",()=>{close();g.waypoint={x:city.x,y:waterY,z:city.z};story.stage="find_elder";save();});}
      else if(dElder<18){e.preventDefault();meetElder();}
    };
    window.addEventListener("keydown",keyHandler);
    // Petit rappel contextuel à proximité des points narratifs.
    const oldStep=g.step;
    if(typeof oldStep==="function"&&!g._rafEdeneStepWrapped){
      g._rafEdeneStepWrapped=true;
      g.step=function(dt){
        const result=oldStep.call(this,dt);
        if(this.started&&!this.menuOpen){
          const p=this.player.position;
          const d=Math.hypot(p.x-island.x,p.z-(island.z+78));
          const h=Math.hypot(p.x-(humanPort.x+22),p.z-(humanPort.z+12));
          const e=Math.hypot(p.x-city.x,p.z-city.z);
          const next=d<18?"navigator":(h<22?"human_port":(e<18?"elder":""));
          if(next!==near){near=next;if(this.rpg&&this.rpg.toast&&next)this.rpg.toast(next==="navigator"?"Appuie sur F pour parler au navigateur d’EDENE.":next==="human_port"?"Appuie sur F pour examiner le port humain.":"Appuie sur F pour rencontrer l’ancien aventurier.");}
        }
        return result;
      };
    }
    window.addEventListener("beforeunload",()=>{window.removeEventListener("keydown",keyHandler);});
    console.info("[RAFORI] Extension EDENE installée : île NE, navigateur, traversée et rencontre.");
  }

  let tries=0;
  const timer=setInterval(()=>{if(waitForGame())clearInterval(timer);if(++tries>100)clearInterval(timer);},300);
})();