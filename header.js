header.innerHTML= `
<header>
${window.location.href.includes(`index`) 
? `<h1>GROS CPA COLLECT 💩</h1>`
: `<a href="../index.html"><h1>GROS CPA COLLECT 💩</h1></a>`}
</header>`;



header.appendChild(nav);


nav.innerHTML=`
<div id="nav-child-1">
  <div id="link-platforms">Platforms</div>
  <div id="link-figurines">Figurines</div>
  <div id="link-diver">Diver</div>
</div>
<div id="nav-child-2">
  <input type="text" placeholder="🔎" name="search">
</div>
`;

const navChild1= document.querySelector(`#nav-child-1`);

for (const child of navChild1.children) {
   const dDropdown = document.createElement("div");
   dDropdown.classList.add("d-dropdown");
   child.appendChild(dDropdown);


   child.addEventListener(`mouseover`, e=> {
     child.querySelector(`.d-dropdown`).style.height= `auto`;
     child.querySelector(`.d-dropdown`).style.width= `20em`;
     child.querySelector(`.d-dropdown`).style.padding= `1em`;
   });

   child.addEventListener(`mouseleave`, e=> {
     child.querySelector(`.d-dropdown`).style.height= `0`;
     child.querySelector(`.d-dropdown`).style.width= `0`;
     child.querySelector(`.d-dropdown`).style.padding= `0`;
   });
}

const platformsPNG= [
`3do`, `32x`, `arcade`, `atomiswave`,`dos`, `dreamcast`, `game-gear`, `gb`, `gba`, `gbc`, `master-system`, `mega-cd`, `megadrive`, `n64`, `nds`, `neo-geo`,
 `nes`, `ngc`, `pc`, `ps2`,`ps3`,`ps4`,`ps5`, `psp`, `psx`, `saturn`,`snes`, `wii`, `win3x`, `xbox`
];

const pathStart= window.location.href.includes(`index`) ? ``: `../`

for (let i= 0; i< platformsPNG.length; i ++){
  document.querySelector(`#link-platforms> div`).innerHTML+=`
  <div><img src="${pathStart}ressources/consoles_icons/${platformsPNG[i]}.png" alt="console img"><a href="${pathStart}LIST/list.html?search=${platformsPNG[i]}&&alphanumfilter=ALL">${platformsPNG[i].toUpperCase()}</a></div>
  `; 
}


 document.querySelector(`#link-figurines> div`).innerHTML=
 `<div>
  <img src="${pathStart}ressources/stellar-blade-figurine-eve.jpg">
  <img src="${pathStart}ressources/mr-slave.gif">
 </div>
 `;

  document.querySelector(`#link-diver> div`).innerHTML=
 `<div>
  
 </div>
 `;




//  document.querySelector(`#link-platforms> div`).innerHTML= `
//  <div><img src="ressources/consoles_icons/3do.png" alt="console img"><a href="#">3DO</a></div>
//  <div><img src="ressources/consoles_icons/32x.png" alt="console img"><a href="#">32X</a></div>
//  <div><img src="ressources/consoles_icons/arcade.png" alt="console img"><a href="#">ARCADE</a></div>
//  <div><img src="ressources/consoles_icons/atomiswave.png" alt="console img"><a href="#">ATOMISWAVE</a></div>
//  <div><img src="ressources/consoles_icons/dos.png" alt="console img"><a href="#">DOS</a></div>
//  <div><img src="ressources/consoles_icons/dreamcast.png" alt="console img"><a href="#">DREAMCAST</a></div>
//  <div><img src="ressources/consoles_icons/game-gear.png" alt="console img"><a href="#">GAME GEAR</a></div>
//  <div><img src="ressources/consoles_icons/gb.png" alt="console img"><a href="#">GAME BOY</a></div>
//  <div><img src="ressources/consoles_icons/gba.png" alt="console img"><a href="#">GAME BOY ADVANCE</a></div>
//  <div><img src="ressources/consoles_icons/gbc.png" alt="console img"><a href="#">GAME BOY COLOR</a></div>
//  <div><img src="ressources/consoles_icons/master-system.png" alt="console img"><a href="#">MASTER SYSTEM</a></div>
//  <div><img src="ressources/consoles_icons/mega-cd.png" alt="console img"><a href="#">MEGA CD</a></div>
//  <div><img src="ressources/consoles_icons/megadrive.png" alt="console img"><a href="#">MEGADRIVE</a></div>
//  <div><img src="ressources/consoles_icons/n64.png" alt="console img"><a href="#">N64</a></div>
//  <div><img src="ressources/consoles_icons/nds.png" alt="console img"><a href="#">NDS</a></div>
//  <div><img src="ressources/consoles_icons/neo-geo.png" alt="console img"><a href="#">NEO GEO</a></div>
//  <div><img src="ressources/consoles_icons/nes.png" alt="console img"><a href="#">NES</a></div>
//  <div><img src="ressources/consoles_icons/ngc.png" alt="console img"><a href="#">NGC</a></div>
//  <div><img src="ressources/consoles_icons/pc.png" alt="console img"><a href="#">PC</a></div>
//  <div><img src="ressources/consoles_icons/ps2.png" alt="console img"><a href="#">PS2</a></div>
//  <div><img src="ressources/consoles_icons/ps2.png" alt="console img"><a href="#">PS2</a></div>
//  <div><img src="ressources/consoles_icons/ps3.png" alt="console img"><a href="#">PS3</a></div>
//  <div><img src="ressources/consoles_icons/psp.png" alt="console img"><a href="#">PSP</a></div>
//  <div><img src="ressources/consoles_icons/psx.png" alt="console img"><a href="#">PSX</a></div>
//  <div><img src="ressources/consoles_icons/saturn.png" alt="console img"><a href="#">SATURN</a></div>
//  <div><img src="ressources/consoles_icons/snes.png" alt="console img"><a href="#">SNES</a></div>
//  <div><img src="ressources/consoles_icons/wii.png" alt="console img"><a href="#">WII</a></div>
//  <div><img src="ressources/consoles_icons/win3x.png" alt="console img"><a href="#">WIN 3X</a></div>
//  <div><img src="ressources/consoles_icons/xbox.png" alt="console img"><a href="#">XBOX</a></div>
 
 
 
//  `;





console.log(`header ;:`);