
let random;
let min=50;
let max=100;

random= Math.floor(Math.random() *(max-min+1))+min;
console.log(random);

let running =true;

while(running){
let userinput=window.prompt("guess the number?");


if(userinput==""|| userinput==0){
   window.alert("please the the valid number");
}
else if(userinput>max || userinput<min){
    window.alert("please the the valid number");
}


else{
  
if(userinput<random){
       window.alert("too low!!1");
}
else if(userinput>random)
    {
       window.alert("too high!!1");
}else{
     window.alert("correct");
     running=false;
     
}
}
}








// let usename=window.prompt("what is your name?");



// console.log(username);