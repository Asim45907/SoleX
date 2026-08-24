const feedbackForm=document.querySelector("#feedbackForm");
feedbackForm.addEventListener("submit",function(e){
e.preventDefault();
const username=document.querySelector("#username").value.trim();
const email=document.querySelector("#email").value.trim();
const message=document.querySelector("#message").value.trim();
const nameError=document.querySelector("#nameError");
const emailError=document.querySelector("#emailError");
const messageError=document.querySelector("#messageError");
const success=document.querySelector("#success");
nameError.textContent="";
emailError.textContent="";
messageError.textContent="";
success.textContent="";
let valid=true;
if(username===""){
nameError.textContent="Please enter your name";
valid=false;
}else if(username.length<3){
nameError.textContent="Name must be at least 3 characters";
valid=false;
}
if(email===""){
emailError.textContent="Please enter your email";
valid=false;
}else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
emailError.textContent="Please enter a valid email";
valid=false;
}
if(message===""){
messageError.textContent="Please write your feedback";
valid=false;
}else if(message.length<10){
messageError.textContent="Feedback must be at least 10 characters";
valid=false;
}
if(valid){
success.textContent="Thank you! Your feedback has been submitted.";
feedbackForm.reset();
}
}
);
const shoes=document.querySelectorAll(".shoe");
const next=document.querySelector(".next");
const prev=document.querySelector(".prev");
let current=0;
function showSlide(){
shoes.forEach((shoe,index)=>{
shoe.classList.remove("active");
if(index===current){
shoe.classList.add("active");
}
});
}
next.addEventListener("click",function(){
current++;
if(current>=shoes.length){
current=0;
}
showSlide();
});
prev.addEventListener("click",function(){
current--;
if(current<0){
current=shoes.length-1;
}
showSlide();
});
showSlide();
