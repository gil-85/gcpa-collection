const params = new URLSearchParams(window.location.search);

const search = params.get("search");
 
// const searchType = params.get("search-type");

// switch(search){

//    case `ps5` : contentBody.style.backgroundImage= `url(../ressources/theme_ps5.jpeg)`;
  

//    break;



// }

if(search=== `ps5`)
contentBody.style.backgroundImage= `url(../ressources/theme_${search}.jpeg)`;
console.log(`list ;:`)

const dList= document.createElement(`div`);

dList.id= `d-list`;
contentBody.appendChild(dList);


for(let i= 0; i< 100; i++){
   const item= document.createElement(`div`);
   item.classList= `item`;
   item.innerHTML= `<p>GAME ${i}</p>`;   
   dList.appendChild(item);

}
