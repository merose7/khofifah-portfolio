/**
 * Runs in <head> before first paint. The static HTML is English, so when
 * Indonesian is saved the page stays hidden until the Indonesian text is in
 * place. The timer shows the page anyway if the scripts cannot load.
 */
export const languageScript = `(function(){var l;try{l=localStorage.getItem("language")}catch(e){}if(l==="id"){var d=document.documentElement;d.lang="id";d.setAttribute("data-lang-pending","");setTimeout(function(){d.removeAttribute("data-lang-pending")},4000)}})()`;
