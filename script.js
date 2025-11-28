function createPlayer (name, tag) {
    return {name,tag}
}

const playerOne = createPlayer("Luc","X")
const playerTwo = createPlayer("Jean", "O")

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
            console.log("There is a winenr")
            return true
        }
        if(gameBoard.board[3] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[5] && gameBoard.board[3] !=="" ){
            console.log("There is a winenr")
            return true
        }
        if(gameBoard.board[6] === gameBoard.board[7] && gameBoard.board[7] === gameBoard.board[8] && gameBoard.board[6] !=="" ){
            console.log("There is a winenr")
            return true 
        }
        if(gameBoard.board[0] === gameBoard.board[3] && gameBoard.board[3] === gameBoard.board[6] && gameBoard.board[0] !=="" ){
            console.log("There is a winenr")
            return true
        }
        if(gameBoard.board[1] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[7] && gameBoard.board[1] !=="" ){
            console.log("There is a winenr")
            return true
        }
        if(gameBoard.board[2] === gameBoard.board[5] && gameBoard.board[5] === gameBoard.board[8] && gameBoard.board[2] !=="" ){
            console.log("There is a winenr")
            return true
        }
        if(gameBoard.board[0] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[8] && gameBoard.board[0] !=="" ){
            console.log("There is a winenr")
            return true
        }
        if(gameBoard.board[2] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[6] && gameBoard.board[2] !=="" ){
            console.log("There is a winenr")
            return true
        }
        else if (gameBoard.board.every(index => index !=="")){
            console.log("There is a draw")
            return false
        }
},
    currentPlayer: playerOne,
    switchPlayer () {
        this.currentPlayer = this.currentPlayer === playerOne ? playerTwo : playerOne
    },
    playTurn() {
        const caseChoice = prompt ("Quelle case ?");
        gameBoard.placeTag(this.currentPlayer.tag,caseChoice);
        this.checkWin () === true ? console.log("game over") : this.switchPlayer()
    }
}



const playTurnButton = document.querySelector("#playTurn");
const displayBoardButton = document.querySelector("#displayBoard");

playTurnButton.addEventListener("click",function(){
    game.playTurn()
});

displayBoardButton.addEventListener("click",function(){
    gameBoard.display()
});