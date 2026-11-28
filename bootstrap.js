/* Commit the initial screen only after every feature and stylesheet is registered. */
(function(){
 window.PREZLO_BOOTING=false;
 render();
 document.dispatchEvent(new CustomEvent('prezlo:ready'));
})();
