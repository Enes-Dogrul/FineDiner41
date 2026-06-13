let myButton = document.getElementById("scroll-to-top");

function ShowScrollButton() {
  if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
    myButton.style.display = "block";
  } else {
    myButton.style.display = "none";
  }
}

function ScrollTop() {
  document.documentElement.scrollTop = 0;
}

window.onscroll = function() { ShowScrollButton() };