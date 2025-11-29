function createPlayer (name, tag) {
    return {name,tag}
}

const playerOne = createPlayer("Luc","Images/Vector.png")
const playerTwo = createPlayer("Jean", "Images/Ellipse.png")

const gameBoard = {
    board : ["","","","","","","","",""],
    display() {console.log(this.board)},
    reset() {this.board = ["","","","","","","","",""] },
    placeTag (tag, index) {
        if(this.board[index] ===""){
        this.board[index] = tag
        }
        else {console.log("Already used")}
    }
}


const game = {
    checkWin(){
        if(gameBoard.board[0] === gameBoard.board[1] && gameBoard.board[1] === gameBoard.board[2] && gameBoard.board[0] !=="" ){
            return [0,1,2]
        }
        if(gameBoard.board[3] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[5] && gameBoard.board[3] !=="" ){
            return [3,4,5]
        }
        if(gameBoard.board[6] === gameBoard.board[7] && gameBoard.board[7] === gameBoard.board[8] && gameBoard.board[6] !=="" ){
            return [6,7,8]
        }
        if(gameBoard.board[0] === gameBoard.board[3] && gameBoard.board[3] === gameBoard.board[6] && gameBoard.board[0] !=="" ){
            return [0,3,6]
        }
        if(gameBoard.board[1] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[7] && gameBoard.board[1] !=="" ){
            return [1,4,7]
        }
        if(gameBoard.board[2] === gameBoard.board[5] && gameBoard.board[5] === gameBoard.board[8] && gameBoard.board[2] !=="" ){
            return [2,5,8]
        }
        if(gameBoard.board[0] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[8] && gameBoard.board[0] !=="" ){
            return [0,4,8]
        }
        if(gameBoard.board[2] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[6] && gameBoard.board[2] !=="" ){
            return [2,4,6]
        }
        else if (gameBoard.board.every(index => index !=="")){
            return false
        }
},
    currentPlayer: playerOne,
    switchPlayer () {
        this.currentPlayer = this.currentPlayer === playerOne ? playerTwo : playerOne
    },
    playTurn(choice) {
        gameBoard.placeTag(this.currentPlayer.tag,choice);
        this.checkWin () === true ? console.log("game over") : this.switchPlayer()
    }
}

const casePressed = document.querySelectorAll(".case")

casePressed.forEach(function(cell){
    const caseChoice = cell.dataset.index
    const img = document.createElement("img")
 
    cell.addEventListener("click",function(){
        if (gameBoard.board[caseChoice]=== ""){
        img.src = game.currentPlayer.tag;
        cell.classList.remove("hover")
        if(!game.checkWin()){
        cell.appendChild(img)
        const playerWhoPlayed = game.currentPlayer;
        game.playTurn(caseChoice);
        const result = game.checkWin()
            if(Array.isArray(result)){
                playerTurn.textContent = playerWhoPlayed.name + " won the game!";
                result.forEach(index => {
                    casePressed[index].classList.add("win")
                });
            }
            else if (result === false){
            playerTurn.textContent = "It's a draw";
        }
            else {
            playerTurn.textContent = game.currentPlayer.name + " to play"
            }
        }
        }

       

    })
    
   cell.addEventListener("mouseenter",function (){
        if (gameBoard.board[caseChoice]=== "" && !game.checkWin()){
            img.src = game.currentPlayer.tag;
            cell.appendChild(img)
            cell.classList.add("hover")
        }
    })

    cell.addEventListener("mouseleave",function(){
        if (gameBoard.board[caseChoice]=== ""){
            cell.removeChild(img)
            cell.classList.remove("hover")
        }
    }) 

   
})

const resetBoardButton = document.querySelector("#resetboard");
const playerTurn = document.querySelector(".currentplayer")

resetBoardButton.addEventListener("click",function(){
    gameBoard.reset();
    casePressed.forEach(function(cell){
        cell.innerHTML = "";
        playerTurn.textContent = game.currentPlayer.name + " to play"
        cell.classList.remove("win")
    });

});

playerTurn.textContent = game.currentPlayer.name + " to play"

