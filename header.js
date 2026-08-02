header.innerHTML= `
<header>
   <h1>C P A</h1>
</header>`;

header.appendChild(nav);


nav.innerHTML=`
<div id="nav-child-1">
  <div id="link-platforms">Platforms</div>
  <div>Figurines</div>
  <div>Diver</div>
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
     child.querySelector(`.d-dropdown`).style.height= `40em`;
     child.querySelector(`.d-dropdown`).style.width= `32dvw`;
     child.querySelector(`.d-dropdown`).style.padding= `1em`;
   });

   child.addEventListener(`mouseleave`, e=> {
     child.querySelector(`.d-dropdown`).style.height= `0`;
     child.querySelector(`.d-dropdown`).style.width= `0dvw`;
     child.querySelector(`.d-dropdown`).style.padding= `0`;
   });
}

 document.querySelector(`#link-platforms> div`).innerHTML= `
 <div><img src="ressources/consoles_icons/3do.png" alt="console img"><a href="#">3DO</a></div>
 <div><img src="ressources/consoles_icons/32x.png" alt="console img"><a href="#">32X</a></div>
 <div><img src="ressources/consoles_icons/arcade.png" alt="console img"><a href="#">ARCADE</a></div>
 <div><img src="ressources/consoles_icons/atomiswave.png" alt="console img"><a href="#">ATOMISWAVE</a></div>
 <div><img src="ressources/consoles_icons/dos.png" alt="console img"><a href="#">DOS</a></div>
 <div><img src="ressources/consoles_icons/dreamcast.png" alt="console img"><a href="#">DREAMCAST</a></div>
 <div><img src="ressources/consoles_icons/game-gear.png" alt="console img"><a href="#">GAME GEAR</a></div>
 <div><img src="ressources/consoles_icons/gb.png" alt="console img"><a href="#">GAME BOY</a></div>
 <div><img src="ressources/consoles_icons/gba.png" alt="console img"><a href="#">GAME BOY ADVANCE</a></div>
 
 
 
 `;





console.log(`header ;:`);