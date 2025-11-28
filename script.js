function createPlayer (name, tag) {
    return {name,tag}
}

const playerOne = createPlayer("Luc","X")
const playerTwo = createPlayer("Jean", "O")

const gameBoard = {
    board : ["X","O","X","O","O","X","O","X","O"],
    displayBoard () {console.log(this.board)},
    resetBoard () {this.board = ["","","","","","","","",""] },
    placeTag (tag, index) {
        if(this.board[index] ===""){
        this.board[index] = tag
        }
        else {console.log("Already used")}
    }
}

gameBoard.displayBoard()


const game = {
    checkwin(){
        if(gameBoard.board[0] === gameBoard.board[1] && gameBoard.board[1] === gameBoard.board[2] && gameBoard.board[0] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[3] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[5] && gameBoard.board[3] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[6] === gameBoard.board[7] && gameBoard.board[7] === gameBoard.board[8] && gameBoard.board[6] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[0] === gameBoard.board[3] && gameBoard.board[3] === gameBoard.board[6] && gameBoard.board[0] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[1] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[7] && gameBoard.board[1] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[2] === gameBoard.board[5] && gameBoard.board[5] === gameBoard.board[8] && gameBoard.board[2] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[0] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[8] && gameBoard.board[0] !=="" ){
            console.log("There is a winenr")
            return
        }
        if(gameBoard.board[2] === gameBoard.board[4] && gameBoard.board[4] === gameBoard.board[6] && gameBoard.board[2] !=="" ){
            console.log("There is a winenr")
            return
        }
        else if (gameBoard.board.every(index => index !=="")){
            console.log("There is a draw")
        }
},
    currentPlayer: playerOne,
    switchPlayer () {
        this.currentPlayer === playerOne ? playerTwo : playerOne
    }
}

game.checkwin()