import { equal } from "assert";

export function didWin(rows: number, cols: number, index: number, squares: Array<string | null>): boolean {
    /*
    Task
    - Given number index
    - Given 1-dimensional array of string (imagine these represent elements in a tic-tac-toe board)
    - Determine if the element at current index is non-empty and in a matching path
    - A path is a matching path if one of the following are true:
        - The other elements in the same row as it match the current element
        - The other elements in the same column as it match the current element
        - The other elements in the same diagonal (either diagonals) match the current element
    
    Pseudocode
    1. Convert 1-dimensional array into three dimensional
    create an empty array of three arrays each of size three, call it grid
    loop over elements in squares
        use modulo and quotient to map element to correct spot in grid
        example: 3 % 3 = 1 r 0 therefore we map element at row 1, col 0
    target = element at index
    row = row that index corresponds to
    col = col that index corresponds to

    2. Create three seperate methods that check for matching in row, column, or along diagonal

    2a. function elementsMatchInRow()
    iterate over all elements in the current row
        if element = target, return true
    return false

    2b. function elementsMatchInCol()
    iterate over all elements in current col
        if element = target, return true 
    return false

    2c. functionn elementsMatchInDiag()
    iterate over all elements in diagonal
        if element = target, return true
    return false
    */

    // If element at index is null, return False
    if (squares[index] == null) {
        return false;
    }

    // Create new grid
    const grid = Array.from({length: rows}, () => Array(cols).fill(null));
    const target_row = index % rows;
    const target_col = Math.floor(index / cols);
    const target = squares[index];
    
    for (let i = 0; i < rows * cols; i++) {
        const row = i % rows;
        const col = Math.floor(i / cols);
        grid[row][col] = squares[i];
    }

    // Check if criteria met
    function checkEqualsCount(count: number, requiredCount: number): boolean {
        return count == requiredCount;
    }

    // Determine if elemnents in row match
    function elementsMatchInRow(): boolean {
        var equalCount = 0
        
        for (let col = 0; col < cols; col++) {
            if (grid[target_row][col] == target) {
                equalCount++
            }
        }

        return checkEqualsCount(equalCount, cols);
    }

    // Determine if elemnents in col match
    function elementsMatchInCol(): boolean {
        var equalCount = 0
        
        for (let row = 0; row < rows; row++) {
            if (grid[row][target_col] == target) {
                equalCount++
            }
        }

        return checkEqualsCount(equalCount, rows);
    }

    // Determine if elemnents in col match
    function elementsMatchInDiagonal(row: number, col: number): boolean {
        // Not on any diagonal
        if (row !== col && row + col !== cols - 1) {
          return false;
        }
      
        // Main diagonal (top-left → bottom-right)
        if (row === col) {
          for (let i = 0; i < cols; i++) {
            if (grid[i][i] !== target) {
              return false;
            }
          }
          return true;
        }
      
        // Anti-diagonal (top-right → bottom-left)
        if (row + col === cols - 1) {
          for (let i = 0; i < cols; i++) {
            if (grid[i][cols - 1 - i] !== target) {
              return false;
            }
          }
          return true;
        }
      
        return false;
      }

    if (elementsMatchInCol() || elementsMatchInRow() || elementsMatchInDiagonal(target_row, target_col)) {
        return true;
    }    

    return false;
}