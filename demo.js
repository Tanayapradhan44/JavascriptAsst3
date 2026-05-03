//change box color by mouse click
let body=document.querySelector("body");

let boxes1=document.querySelector('.box1');
boxes1.addEventListener("click",(event)=>{
    event.target.style.backgroundColor ="red";
})

let boxes2=document.querySelector('.box2');
boxes2.addEventListener("click",(event)=>{
    event.target.style.backgroundColor="green";
})

let boxes3=document.querySelector('.box3');
boxes3.addEventListener("click",(event)=>{
    event.target.style.backgroundColor="blue";
})

let boxes4=document.querySelector('.box4');
boxes4.addEventListener("click",(event)=>{
    event.target.style.backgroundColor="yellow";
})




//display the input text in header section
const Uname1=document.getElementById('Uname');
const btn1=document.getElementById('btn');
const tophead1=document.getElementById('tophead');


    btn1.addEventListener("click",(e)=>{
    tophead1.innerText=Uname1.value;
    console.log(Uname1.innerText);

});


