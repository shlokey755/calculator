//display 
const result = document.getElementById("result");
const num1Input = document.getElementById("1");
const num2Input = document.getElementById("2");
const num3Input = document.getElementById("3");
const num4Input = document.getElementById("4");
const num5Input = document.getElementById("5");
const num6Input = document.getElementById("6");
const num7Input = document.getElementById("7");
const num8Input = document.getElementById("8");
const num9Input = document.getElementById("9");
const num0Input = document.getElementById("0");

//special nums
const num00Input = document.getElementById("00");
const decInput = document.getElementById(".");

//operations
const add = document.getElementById("+");
const sub = document.getElementById("-");
const mul = document.getElementById("*");
const div = document.getElementById("/");

const per = document.getElementById("%");
const eql = document.getElementById("=");

//controls
const ac = document.getElementById("ac");
const bk = document.getElementById("bk");

//calculation result
function displayNum(num){
    result.textContent = num;
}

ac.addEventListener('click',() => {
    ac.textContent = "C";
    
})