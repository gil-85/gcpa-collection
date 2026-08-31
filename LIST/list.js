const params = new URLSearchParams(window.location.search);

const urlSearch = params.get("search");
const urlAlphaNumFilter= params.get("alphanumfilter");
 
// const searchType = params.get("search-type");

// switch(search){

//    case `ps5` : contentBody.style.backgroundImage= `url(../ressources/theme_ps5.jpeg)`;
  

//    break;



// }




header.appendChild(alphanumfilter);
alphanumfilter.id= `alphanumfilter`;





alphanumfilter.innerHTML=
`
   ${urlAlphaNumFilter=== "ALL" ? `<span>${urlAlphaNumFilter}</span>` : `<a href="list.html?search=${urlSearch}&alphanumfilter=ALL">ALL</a>`}
   |
   ${urlAlphaNumFilter=== "0-9" ? `<span>${urlAlphaNumFilter}</span>` : `<a href="list.html?search=${urlSearch}&alphanumfilter=0-9">0-9</a>`}
   |
`

for (let i = 65; i< 91; i++){
   alphanumfilter.innerHTML+= ` ${urlAlphaNumFilter=== String.fromCharCode(i) ? `<span>${urlAlphaNumFilter}</span>` : `<a href="list.html?search=${urlSearch}&alphanumfilter=${String.fromCharCode(i)}">${String.fromCharCode(i)}</a>`}`;
   if(i < 90 ) alphanumfilter.innerHTML+= ` |`;
}




if(urlSearch=== `ps5`)
contentBody.style.backgroundImage= `url(../ressources/theme_${urlSearch}.jpeg)`;
console.log(`list ;:`)

const dList= document.createElement(`div`);

dList.id= `d-list`;
contentBody.appendChild(dList);


for(let i= 0; i< 100; i++){
   const item= document.createElement(`div`);
   item.classList= `item`;
   item.innerHTML= `<div><img src="../ressources/consoles_icons/${urlSearch}.png" alt="console img"></div><p>${i}</p>`;   
   dList.appendChild(item);

}
