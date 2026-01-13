let box = document.querySelectorAll(".box");
let reset_btn = document.querySelector(".reset-button");
let winner_container  = document.querySelector(".winner");
let winner_result  = document.querySelector(".winner_result");
let new_game_button  = document.querySelector(".btn");
let turnO = true;
let draw = 0;

//adding Draw functionality
let flag = false;

const winningPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let newGame = () => {
    for (let boxes of box) {
        boxes.disabled = false;
        boxes.innerText = "";
    }
    turnO = true;
    draw = 0;
    flag = false;
    winner_container.classList.add("hide");
};


let announceDraw = ()=>{
    winner_result.innerText = "The Match Is Draw !!!"
    //remove .hide from hidden the data
    winner_container.classList.remove("hide");
    //we used in here
    disableBox();
    draw=0;
}
//querySelectorAll ---> NodeList so uses for each
box.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText = "O"
            turnO = false;
        }else{
            box.innerText = "X"
            turnO = true;
        }
        
        //disabled----> make the button unclickable
        box.disabled = true
        checkWinner();
        
        //even 9th move decide winner so adding this if winner have then flag is true .. exit from program

        if(flag) return ;

        draw++;
        if(draw == 9){
            announceDraw()
        }

    })
})

// Resolving after winning the game still the boxes are clicked 
let disableBox = () =>{
    for(let boxes of box){
        boxes.disabled = true;
    }
}

let announceWinner = (winner)=>{
    winner_result.innerText = `Congratulations !! The Winner Is ${winner}`
    //remove .hide from hidden the data
    winner_container.classList.remove("hide");
    //we used in here
    disableBox();
    flag = true;
    

}


let checkWinner=()=>{
    for(let win of winningPattern){

        let pos1 = box[win[0]].innerText;
        let pos2 = box[win[1]].innerText;
        let pos3 = box[win[2]].innerText;

        //even if empty it also tell this is winner so we avoid it
        if(pos1!="" && pos2!=""&&pos3!=""){
             if(pos1==pos2 && pos2==pos3){
                announceWinner(pos1);

             }
             
        }
        

    }
}

new_game_button.addEventListener("click",newGame);
reset_btn.addEventListener("click",newGame);
