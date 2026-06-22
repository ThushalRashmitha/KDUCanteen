document.addEventListener("DOMContentLoaded", () => {

const form =
document.getElementById("contactForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

alert(
"Thank You " +
name +
"! Your message has been received successfully."
);

form.reset();

});

});