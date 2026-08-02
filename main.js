console.log(`main ;:`);

const currentURL = window.location.href;
const body= document.querySelector(`body`);
const content= document.querySelector(`#content`);
const header = document.createElement(`header`);
const nav = document.createElement('nav');


const footer = document.createElement('footer');




content.appendChild(header);
content.appendChild(footer);


//document.body.appendChild(nav);



body.appendChild(content);






function loadScripts(src) {
  const script = document.createElement('script');
  script.src = src;
  document.head.prepend(script);
}

loadScripts(`index.js`);
loadScripts(`header.js`);
loadScripts(`footer.js`);