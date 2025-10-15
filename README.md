# Two Player Chess Game

A fully functional two-player chess game built with vanilla JavaScript, HTML, and CSS. Features complete chess rules, move validation, check/checkmate detection, and an intuitive user interface.

## Features

### Core Gameplay
- **Complete Chess Rules**: All pieces move according to standard chess rules
- **Move Validation**: Prevents illegal moves and checks for check/checkmate
- **Turn-based Gameplay**: Alternates between white and black players
- **Visual Feedback**: Highlights selected pieces and possible moves

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Board**: Click to select pieces and make moves
- **Move History**: Displays all moves in algebraic notation
- **Captured Pieces**: Shows captured pieces for each player
- **Game Status**: Indicates current player and check status

### Game Features
- **Check Detection**: Automatically detects when a king is in check
- **Checkmate Detection**: Ends the game when checkmate occurs
- **Stalemate Detection**: Handles stalemate situations
- **Undo Move**: Allows players to undo their last move
- **New Game**: Restart the game at any time
- **Move Highlighting**: Shows the last move made

## Technical Implementation

### Architecture
- **Object-Oriented Design**: Clean class-based structure
- **Event-Driven**: Uses DOM events for user interactions
- **State Management**: Maintains game state and validates moves
- **Modular Code**: Separated concerns for different game aspects

### Key Components
1. **ChessGame Class**: Main game controller
2. **Board Management**: 8x8 array representation
3. **Move Validation**: Piece-specific movement rules
4. **Check Detection**: King safety validation
5. **UI Updates**: Real-time display updates

### Technologies Used
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with flexbox and grid
- **Vanilla JavaScript**: No external dependencies
- **Font Awesome**: Chess piece icons
- **Google Fonts**: Typography

## File Structure
```
chess-game/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript game logic
└── README.md           # This documentation
```

## How to Play

1. **Starting the Game**: Open `index.html` in a web browser
2. **Making Moves**: 
   - Click on a piece to select it (highlighted in blue)
   - Click on a valid destination square (highlighted in green)
   - The piece will move and the turn will switch
3. **Game Controls**:
   - **New Game**: Restart the game
   - **Undo Move**: Undo the last move made
4. **Game End**: The game ends when checkmate or stalemate occurs

## Chess Rules Implemented

### Piece Movements
- **Pawn**: Forward movement, diagonal capture, two-square initial move
- **Rook**: Horizontal and vertical movement
- **Knight**: L-shaped movement (2+1 squares)
- **Bishop**: Diagonal movement
- **Queen**: Combines rook and bishop movements
- **King**: One square in any direction

### Special Rules
- **Check Detection**: Prevents moves that put own king in check
- **Checkmate**: Game ends when king is in check with no valid moves
- **Stalemate**: Game ends in draw when no valid moves but not in check
- **Move Validation**: All moves are validated according to chess rules

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Castling implementation
- [ ] En passant capture
- [ ] Pawn promotion
- [ ] Timer/clock functionality
- [ ] Save/load game state
- [ ] AI opponent
- [ ] Online multiplayer
- [ ] Sound effects
- [ ] Animation effects

## Development

### Running Locally
1. Clone or download the project
2. Open `index.html` in a web browser
3. No build process or dependencies required

### Customization
- Modify `styles.css` for visual changes
- Update `script.js` for game logic modifications
- Add new features by extending the `ChessGame` class

## Author

**Afeefuddin Mohammed**
- Computer Science Student at Toronto Metropolitan University
- Passionate about software development and game programming

## License

This project is open source and available under the MIT License.
