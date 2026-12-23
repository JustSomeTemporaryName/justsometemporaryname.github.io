// Theme: "light" or "dark". Loaded in <head> so the right colours are set before the first paint (no flash).
// Order of choice: the visitor's saved choice, else the device setting (prefers-color-scheme), else light.
(function(){
  var KEY="theme",mq=matchMedia("(prefers-color-scheme: dark)"),root=document.documentElement;
  var BAR={light:"#f6f6f4",dark:"#060b18"}; // browser bar colour on phones = --bg of each theme
  function saved(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function apply(t,persist){
    root.dataset.theme=t;
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=BAR[t];
    if(persist){try{localStorage.setItem(KEY,t)}catch(e){}}
    dispatchEvent(new Event("themechange")); // app.js redraws the product bitmaps
  }
  window.getTheme=function(){return root.dataset.theme};
  window.setTheme=function(t,persist){apply(t,persist)};
  root.dataset.theme=saved()||(mq.matches?"dark":"light");
  // follow the device setting live, unless the visitor chose one themselves
  mq.addEventListener("change",function(){if(!saved())apply(mq.matches?"dark":"light",false)});
  // the <meta> tag does not exist yet while <head> is still being read: set the bar colour once the page is parsed
  addEventListener("DOMContentLoaded",function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=BAR[root.dataset.theme]});
})();
