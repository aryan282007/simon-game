let Gamesqu = [];
let usersqu = [];
let btns = ["red", "green", "yellow", "blue"]

let h3 = document.querySelector("h2");

let stared = false;
let level = 0;

document.addEventListener("keypress", function (){
  if (stared == false) {   
    console.log("true");
    stared = true;

    levelup();
  }
});

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
    }, 200);
}

function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
    }, 200);
}

function checkAns(idx){

  if(Gamesqu[idx] === usersqu[idx]){
    if(usersqu.length==Gamesqu.length){
      setTimeout(levelup,1000);
    }
  }else{
     h3.innerHTML = `Game over! your score is <b>${level}</b>. <br>Press any key to restart`;
     document.querySelector("body").style.backgroundColor = "red";
      setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
      },150);
     reset();
  }
}

function levelup() {
  usersqu = [];
  level++;
  h3.innerText = `Level ${level}`;
  let random = Math.floor(Math.random() * 3);
  let randomcolor = btns[random];
  let btn = document.querySelector(`.${randomcolor}`);
  Gamesqu.push(randomcolor);
  btnFlash(btn);
}

function btnPressed(btn){
  let btn2 = this ;
  userFlash(btn2);
  console.log(this);

  let userColor = btn2.getAttribute("id");
  usersqu.push(userColor);

  checkAns(usersqu.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
  btn.addEventListener("click", btnPressed);
}

function reset(){
  Gamesqu = [];
  usersqu = [];
  level = 0;
  stared = false;
}
