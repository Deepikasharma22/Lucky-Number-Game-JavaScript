const Gamername = prompt("enter your name:");

const luckyNum = [3 , 9 , 7 , 10 , 6 , 5];

const playNum = Math.floor(Math.floor.random()*10);

console.log("juwadi Name :" , Gamername);
console.log("you num is :" , playNum);

if(playNum === luckyNum[0]){
    console.log("you win macbook 💻");
}

else if(playNum === luckyNum[1]){
    console.log("150 rupiye dega !")
}

else if(userNum === luckyNum[2]){
    console.log("10 rupiye bss milega!");
}

else if(userNum === luckyNum[3]){
    console.log("Global ke canteen mai ek chaiiiiii");
}

else if(userNum === luckyNum[4]){
    console.log("You Win 3000 rupees");
}

else if(userNum === luckyNum[5]){
    console.log("You Win 500 rupees");
}

else{
    console.log("heeee heeee heee kuch nhi milega re baba!")
}