const params = new URLSearchParams(window.location.search);

const search = params.get("search");
 
// const searchType = params.get("search-type");

// switch(search){

//    case `ps5` : contentBody.style.backgroundImage= `url(../ressources/theme_ps5.jpeg)`;
  

//    break;



// }




header.appendChild(alphanumfilter);
alphanumfilter.id= `alphanumfilter`;

alphanumfilter.innerHTML=`
  <span>ALL</span>
  |
  <a href="${search}&0-9">0-9</a>   
  |
  <a href="${search}&A">A</a>
   |
  <a href="${search}&B">B</a>
   |
  <a href="${search}&C">C</a>
   |
  <a href="${search}&D">D</a>
   |
  <a href="${search}&E">E</a>   
   |
  <a href="${search}&F">F</a>
   |
  <a href="${search}&G">G</a>
   |
  <a href="${search}&H">H</a>
   |
  <a href="${search}&I">I</a>
  |
  <a href="${search}&J">J</a>
   |
  <a href="${search}&K">K</a>
   |
  <a href="${search}&L">L</a>
   |
  <a href="${search}&M">M</a>
   |
  <a href="${search}&N">N</a>   
  |
  <a href="${search}&O">O</a>
   |
  <a href="${search}&P">P</a>
   |
  <a href="${search}&Q">Q</a>
   |
  <a href="${search}&R">R</a>
  |
  <a href="${search}&S">S</a>
   |
  <a href="${search}&T">T</a>
   |
  <a href="${search}&U">U</a>
   |
  <a href="${search}&V">V</a>
   |
  <a href="${search}&W">W</a>   
  |
  <a href="${search}&X">X</a>
   |
  <a href="${search}&Y">Y</a>
   |
  <a href="${search}&Z">Z</a>
   |
`


if(search=== `ps5`)
contentBody.style.backgroundImage= `url(../ressources/theme_${search}.jpeg)`;
console.log(`list ;:`)

const dList= document.createElement(`div`);

dList.id= `d-list`;
contentBody.appendChild(dList);


for(let i= 0; i< 100; i++){
   const item= document.createElement(`div`);
   item.classList= `item`;
   item.innerHTML= `<div><img src="../ressources/consoles_icons/${search}.png" alt="console img"></div><p>${i}</p>`;   
   dList.appendChild(item);

}
