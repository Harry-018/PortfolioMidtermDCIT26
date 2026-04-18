const form = document.getElementById("contactForm");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeModal");

form.addEventListener("submit", function(e){
    e.preventDefault(); // prevent page reload

    modal.style.display = "flex";
});

closeBtn.addEventListener("click", function(){
    modal.style.display = "none";
});