let btn = document.getElementById("theme-switch");

btn.onclick = function () {
  document.body.classList.toggle("darkmode");
  if(document.body.classList.contains("darkmode")){
        localStorage.setItem("theme", "darkmode");
    }else{
        localStorage.setItem("theme", "light");
    }
}; 
if(localStorage.getItem("theme") === "darkmode"){
    document.body.classList.add("darkmode");
}
var typed = new Typed('#element', {
  strings: ['Actions for Accessibility in Design'],
  typeSpeed: 70,
//   backSpeed: 70,
//   loop: true
});


