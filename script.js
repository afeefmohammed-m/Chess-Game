// Chess Game JavaScript Implementation
// Author: Afeefuddin Mohammed

class ChessGame {
    constructor() {
        this.board = this.initializeBoard();
        this.currentPlayer = 'white';
        this.selectedSquare = null;
        this.moveHistory = [];
        this.capturedPieces = { white: [], black: [] };
        this.gameOver = false;
        this.checkStatus = { white: false, black: false };
        
        this.pieceSymbols = {
            white: {
                king: '♔',
                queen: '♕',
                rook: '♖',
                bishop: '♗',
                knight: '♘',
                pawn: '♙'
            },
            black: {
                king: '♚',
                queen: '♛',
                rook: '♜',
                bishop: '♝',
                knight: '♞',
                pawn: '♟'
            }
        };
        
        this.initializeGame();
    }
    
    initializeBoard() {
        // Initialize empty 8x8 board
        const board = Array(8).fill(null).map(() => Array(8).fill(null));
        
        // Place pieces in starting positions
        const pieceOrder = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
        
        // Black pieces (top)
        for (let col = 0; col < 8; col++) {
            board[0][col] = { type: pieceOrder[col], color: 'black' };
            board[1][col] = { type: 'pawn', color: 'black' };
        }
        
        // White pieces (bottom)
        for (let col = 0; col < 8; col++) {
            board[7][col] = { type: pieceOrder[col], color: 'white' };
            board[6][col] = { type: 'pawn', color: 'white' };
        }
        
        return board;
    }
    
    initializeGame() {
        this.createBoard();
        this.bindEvents();
        this.updateDisplay();
    }
    
    createBoard() {
        const boardElement = document.getElementById('chess-board');
        boardElement.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                square.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
                square.dataset.row = row;
                square.dataset.col = col;
                
                const piece = this.board[row][col];
                if (piece) {
                    const pieceElement = document.createElement('div');
                    pieceElement.className = `piece ${piece.color}`;
                    pieceElement.textContent = this.pieceSymbols[piece.color][piece.type];
                    square.appendChild(pieceElement);
                }
                
                boardElement.appendChild(square);
            }
        }
    }
    
    bindEvents() {
        const boardElement = document.getElementById('chess-board');
        boardElement.addEventListener('click', (e) => this.handleSquareClick(e));
        
        document.getElementById('restart-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('undo-btn').addEventListener('click', () => this.undoMove());
        document.getElementById('modal-btn').addEventListener('click', () => this.restartGame());
    }
    
    handleSquareClick(e) {
        if (this.gameOver) return;
        
        const square = e.target.closest('.square');
        if (!square) return;
        
        const row = parseInt(square.dataset.row);
        const col = parseInt(square.dataset.col);
        
        if (this.selectedSquare) {
            if (this.selectedSquare.row === row && this.selectedSquare.col === col) {
                // Deselect if clicking the same square
                this.clearSelection();
                return;
            }
            
            if (this.isValidMove(this.selectedSquare, { row, col })) {
                this.makeMove(this.selectedSquare, { row, col });
                this.clearSelection();
            } else {
                // Select new piece if clicking on own piece
                const piece = this.board[row][col];
                if (piece && piece.color === this.currentPlayer) {
                    this.selectSquare(row, col);
                } else {
                    this.clearSelection();
                }
            }
        } else {
            // Select piece if it belongs to current player
            const piece = this.board[row][col];
            if (piece && piece.color === this.currentPlayer) {
                this.selectSquare(row, col);
            }
        }
    }
    
    selectSquare(row, col) {
        this.clearSelection();
        this.selectedSquare = { row, col };
        
        const square = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        square.classList.add('selected');
        
        // Highlight possible moves
        this.highlightPossibleMoves(row, col);
    }
    
    clearSelection() {
        this.selectedSquare = null;
        document.querySelectorAll('.square').forEach(square => {
            square.classList.remove('selected', 'possible-move');
        });
    }
    
    highlightPossibleMoves(row, col) {
        const piece = this.board[row][col];
        if (!piece) return;
        
        for (let targetRow = 0; targetRow < 8; targetRow++) {
            for (let targetCol = 0; targetCol < 8; targetCol++) {
                if (this.isValidMove({ row, col }, { row: targetRow, col: targetCol })) {
                    const square = document.querySelector(`[data-row="${targetRow}"][data-col="${targetCol}"]`);
                    square.classList.add('possible-move');
                }
            }
        }
    }
    
    isValidMove(from, to) {
        const piece = this.board[from.row][from.col];
        if (!piece) return false;
        
        // Can't move to the same square
        if (from.row === to.row && from.col === to.col) return false;
        
        // Can't capture own piece
        const targetPiece = this.board[to.row][to.col];
        if (targetPiece && targetPiece.color === piece.color) return false;
        
        // Check piece-specific movement rules
        if (!this.isValidPieceMove(piece, from, to)) return false;
        
        // Check if move would put own king in check
        const tempBoard = this.simulateMove(from, to);
        if (this.isKingInCheck(tempBoard, piece.color)) return false;
        
        return true;
    }
    
    isValidPieceMove(piece, from, to) {
        const rowDiff = to.row - from.row;
        const colDiff = to.col - from.col;
        const absRowDiff = Math.abs(rowDiff);
        const absColDiff = Math.abs(colDiff);
        
        switch (piece.type) {
            case 'pawn':
                return this.isValidPawnMove(piece, from, to, rowDiff, colDiff);
            case 'rook':
                return this.isValidRookMove(from, to, rowDiff, colDiff);
            case 'knight':
                return this.isValidKnightMove(absRowDiff, absColDiff);
            case 'bishop':
                return this.isValidBishopMove(from, to, absRowDiff, absColDiff);
            case 'queen':
                return this.isValidQueenMove(from, to, absRowDiff, absColDiff);
            case 'king':
                return this.isValidKingMove(absRowDiff, absColDiff);
            default:
                return false;
        }
    }
    
    isValidPawnMove(piece, from, to, rowDiff, colDiff) {
        const direction = piece.color === 'white' ? -1 : 1;
        const startRow = piece.color === 'white' ? 6 : 1;
        
        // Forward move
        if (colDiff === 0 && this.board[to.row][to.col] === null) {
            if (rowDiff === direction) return true;
            if (from.row === startRow && rowDiff === 2 * direction) return true;
        }
        
        // Diagonal capture
        if (Math.abs(colDiff) === 1 && rowDiff === direction) {
            return this.board[to.row][to.col] !== null;
        }
        
        return false;
    }
    
    isValidRookMove(from, to, rowDiff, colDiff) {
        if (rowDiff !== 0 && colDiff !== 0) return false;
        return this.isPathClear(from, to);
    }
    
    isValidKnightMove(absRowDiff, absColDiff) {
        return (absRowDiff === 2 && absColDiff === 1) || (absRowDiff === 1 && absColDiff === 2);
    }
    
    isValidBishopMove(from, to, absRowDiff, absColDiff) {
        if (absRowDiff !== absColDiff) return false;
        return this.isPathClear(from, to);
    }
    
    isValidQueenMove(from, to, absRowDiff, absColDiff) {
        if (absRowDiff !== absColDiff && (from.row !== to.row && from.col !== to.col)) return false;
        return this.isPathClear(from, to);
    }
    
    isValidKingMove(absRowDiff, absColDiff) {
        return absRowDiff <= 1 && absColDiff <= 1;
    }
    
    isPathClear(from, to) {
        const rowStep = from.row === to.row ? 0 : (to.row - from.row) / Math.abs(to.row - from.row);
        const colStep = from.col === to.col ? 0 : (to.col - from.col) / Math.abs(to.col - from.col);
        
        let currentRow = from.row + rowStep;
        let currentCol = from.col + colStep;
        
        while (currentRow !== to.row || currentCol !== to.col) {
            if (this.board[currentRow][currentCol] !== null) return false;
            currentRow += rowStep;
            currentCol += colStep;
        }
        
        return true;
    }
    
    makeMove(from, to) {
        const piece = this.board[from.row][from.col];
        const capturedPiece = this.board[to.row][to.col];
        
        // Record move
        const move = {
            from: { ...from },
            to: { ...to },
            piece: { ...piece },
            captured: capturedPiece ? { ...capturedPiece } : null,
            moveNumber: Math.floor(this.moveHistory.length / 2) + 1
        };
        
        // Make the move
        this.board[to.row][to.col] = piece;
        this.board[from.row][from.col] = null;
        
        // Handle captured piece
        if (capturedPiece) {
            this.capturedPieces[capturedPiece.color].push(capturedPiece);
        }
        
        // Add to move history
        this.moveHistory.push(move);
        
        // Check for check/checkmate
        this.updateCheckStatus();
        
        // Switch players
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        
        // Update display
        this.updateDisplay();
        
        // Check for game over
        this.checkGameOver();
    }
    
    updateCheckStatus() {
        this.checkStatus.white = this.isKingInCheck(this.board, 'white');
        this.checkStatus.black = this.isKingInCheck(this.board, 'black');
    }
    
    isKingInCheck(board, color) {
        const kingPos = this.findKing(board, color);
        if (!kingPos) return false;
        
        // Check if any opponent piece can attack the king
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                if (piece && piece.color !== color) {
                    if (this.isValidPieceMove(piece, { row, col }, kingPos)) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }
    
    findKing(board, color) {
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                if (piece && piece.type === 'king' && piece.color === color) {
                    return { row, col };
                }
            }
        }
        return null;
    }
    
    checkGameOver() {
        const hasValidMoves = this.hasValidMoves(this.currentPlayer);
        
        if (!hasValidMoves) {
            if (this.checkStatus[this.currentPlayer]) {
                // Checkmate
                this.gameOver = true;
                this.showGameOverModal('Checkmate!', `${this.currentPlayer === 'white' ? 'Black' : 'White'} wins!`);
            } else {
                // Stalemate
                this.gameOver = true;
                this.showGameOverModal('Stalemate!', 'The game is a draw!');
            }
        }
    }
    
    hasValidMoves(color) {
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.color === color) {
                    for (let targetRow = 0; targetRow < 8; targetRow++) {
                        for (let targetCol = 0; targetCol < 8; targetCol++) {
                            if (this.isValidMove({ row, col }, { targetRow, targetCol })) {
                                return true;
                            }
                        }
                    }
                }
            }
        }
        return false;
    }
    
    simulateMove(from, to) {
        const newBoard = this.board.map(row => row.map(piece => piece ? { ...piece } : null));
        newBoard[to.row][to.col] = newBoard[from.row][from.col];
        newBoard[from.row][from.col] = null;
        return newBoard;
    }
    
    updateDisplay() {
        // Update current player
        const currentPlayerElement = document.getElementById('current-player');
        currentPlayerElement.textContent = this.currentPlayer.charAt(0).toUpperCase() + this.currentPlayer.slice(1);
        currentPlayerElement.className = `player-name ${this.currentPlayer}`;
        
        // Update game status
        const gameStatusElement = document.getElementById('game-status');
        if (this.checkStatus[this.currentPlayer]) {
            gameStatusElement.textContent = `${this.currentPlayer.charAt(0).toUpperCase() + this.currentPlayer.slice(1)} is in check!`;
        } else {
            gameStatusElement.textContent = 'Game in Progress';
        }
        
        // Update move history
        this.updateMoveHistory();
        
        // Update captured pieces
        this.updateCapturedPieces();
        
        // Highlight last move
        this.highlightLastMove();
    }
    
    updateMoveHistory() {
        const moveListElement = document.getElementById('move-list');
        moveListElement.innerHTML = '';
        
        for (let i = 0; i < this.moveHistory.length; i += 2) {
            const whiteMove = this.moveHistory[i];
            const blackMove = this.moveHistory[i + 1];
            
            const moveItem = document.createElement('div');
            moveItem.className = 'move-item white-move';
            moveItem.innerHTML = `
                <span>${whiteMove.moveNumber}. ${this.getMoveNotation(whiteMove)}</span>
                <span>${blackMove ? this.getMoveNotation(blackMove) : ''}</span>
            `;
            moveListElement.appendChild(moveItem);
        }
    }
    
    getMoveNotation(move) {
        const piece = move.piece;
        const fromSquare = this.getSquareNotation(move.from);
        const toSquare = this.getSquareNotation(move.to);
        const capture = move.captured ? 'x' : '';
        
        return `${piece.type.toUpperCase()}${fromSquare}${capture}${toSquare}`;
    }
    
    getSquareNotation(pos) {
        const col = String.fromCharCode(97 + pos.col); // a-h
        const row = 8 - pos.row; // 1-8
        return col + row;
    }
    
    updateCapturedPieces() {
        const whiteCapturedElement = document.getElementById('white-captured');
        const blackCapturedElement = document.getElementById('black-captured');
        
        whiteCapturedElement.innerHTML = '';
        blackCapturedElement.innerHTML = '';
        
        this.capturedPieces.white.forEach(piece => {
            const pieceElement = document.createElement('div');
            pieceElement.className = 'captured-piece';
            pieceElement.textContent = this.pieceSymbols.white[piece.type];
            whiteCapturedElement.appendChild(pieceElement);
        });
        
        this.capturedPieces.black.forEach(piece => {
            const pieceElement = document.createElement('div');
            pieceElement.className = 'captured-piece';
            pieceElement.textContent = this.pieceSymbols.black[piece.type];
            blackCapturedElement.appendChild(pieceElement);
        });
    }
    
    highlightLastMove() {
        // Clear previous highlights
        document.querySelectorAll('.square').forEach(square => {
            square.classList.remove('last-move');
        });
        
        if (this.moveHistory.length > 0) {
            const lastMove = this.moveHistory[this.moveHistory.length - 1];
            const fromSquare = document.querySelector(`[data-row="${lastMove.from.row}"][data-col="${lastMove.from.col}"]`);
            const toSquare = document.querySelector(`[data-row="${lastMove.to.row}"][data-col="${lastMove.to.col}"]`);
            
            if (fromSquare) fromSquare.classList.add('last-move');
            if (toSquare) toSquare.classList.add('last-move');
        }
    }
    
    showGameOverModal(title, message) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-message').textContent = message;
        document.getElementById('game-modal').style.display = 'block';
    }
    
    hideGameOverModal() {
        document.getElementById('game-modal').style.display = 'none';
    }
    
    restartGame() {
        this.board = this.initializeBoard();
        this.currentPlayer = 'white';
        this.selectedSquare = null;
        this.moveHistory = [];
        this.capturedPieces = { white: [], black: [] };
        this.gameOver = false;
        this.checkStatus = { white: false, black: false };
        
        this.createBoard();
        this.updateDisplay();
        this.hideGameOverModal();
    }
    
    undoMove() {
        if (this.moveHistory.length === 0 || this.gameOver) return;
        
        const lastMove = this.moveHistory.pop();
        
        // Restore board state
        this.board[lastMove.from.row][lastMove.from.col] = lastMove.piece;
        this.board[lastMove.to.row][lastMove.to.col] = lastMove.captured;
        
        // Restore captured piece
        if (lastMove.captured) {
            this.capturedPieces[lastMove.captured.color].pop();
        }
        
        // Switch players back
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        
        // Update check status
        this.updateCheckStatus();
        
        // Update display
        this.createBoard();
        this.updateDisplay();
        this.clearSelection();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ChessGame();
});
