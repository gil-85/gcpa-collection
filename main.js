console.log(`main ;:`);

const currentURL= window.location.href;
const body= document.querySelector(`body`);
const content= document.querySelector(`#content`);
const header = document.createElement(`header`);
const nav= document.createElement(`nav`);
const alphanumfilter= document.createElement(`div`);
const contentBody= document.createElement(`div`);


const footer = document.createElement('footer');




content.appendChild(header);
content.appendChild(contentBody);
content.appendChild(footer);


//document.body.appendChild(nav);



body.appendChild(content);






function loadScripts(src) {
  const script = document.createElement('script');
  script.src = src;
  document.head.prepend(script);
}

console.log(window.location.href);

if(window.location.href.includes(`index`)){
  loadScripts(`index.js`);
  loadScripts(`header.js`);
  loadScripts(`contentBody.js`);
  loadScripts(`footer.js`);
}

if(window.location.href.includes(`list`)){
  loadScripts(`../header.js`);
  loadScripts(`../contentBody.js`);
  loadScripts(`../footer.js`);
  loadScripts(`list.js`);

}