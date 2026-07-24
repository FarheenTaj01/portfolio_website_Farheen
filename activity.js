const demoForm=document.querySelector('#activityForm');
const input = document.querySelector("#taskinput");

demoForm.addEventListener("submit", function(event) {

    alert("button clicked");
    event.preventDefault();

    console.log(input.value);
});