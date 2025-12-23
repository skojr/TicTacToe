"use client";

import React, { useState } from "react";
import { Square } from "./square";
import { didWin } from "./didWin";

interface BoardProps {
    rows: number;
    cols: number
}

export function Board({rows, cols}: BoardProps): React.JSX.Element {
    if (rows != cols) {
        throw Error("rows and cols must be same for board.")
    }

    const [squares, setSquares] = useState<(string | null)[]>(Array(rows*cols).fill(null));
    const [xIsNext, setXIsNext] = useState<boolean>(true);

    function handleClick(index: number): void {
        const copyOfSquares = squares.slice();
        const value = xIsNext ? "X" : "O";
        copyOfSquares[index] = value;
        setSquares(copyOfSquares);
        setXIsNext(!xIsNext);

        if (didWin(rows, cols, index, copyOfSquares)) {
            alert(`${value} has won!`)
        }
    }

    return (
        <div className="flex flex-col">
          {Array.from({ length: rows }, (_, row) => (
            <div className="flex" key={row}>
              {Array.from({ length: cols }, (_, col) => {
                const index = row * cols + col; // map (row, col) → index in squares
                return (
                  <Square
                    key={index}
                    value={squares[index]}
                    onSquareClick={() => handleClick(index)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      );
}

