const max = prompt("please enter the maximum range you want to guess");

 const random = Math.floor(Math.random() * max) + 1;
 console.log(random);

let guess= prompt("guess the number");

while(true){
    if(guess == "quit"){
        console.log("quitting the game");
        break;
    }
     if(guess == random){
        console.log("congrasulation! right guess");
        break;
    }
    else{
        guess = prompt("Your guess was wrong! Try again");
    }

}

