"use client";

import React, { useState } from "react";
import { Square } from "./square";
import { didWin } from "./didWin";
import { Button } from "@/components/ui/button";

interface BoardProps {
    rows: number;
    cols: number
}

export function Board({ rows, cols }: BoardProps): React.JSX.Element {
    if (rows != cols) {
        throw Error("rows and cols must be same for board.")
    }

    const initialSquares = Array(rows * cols).fill(null);

    const [squares, setSquares] = useState<(string | null)[]>(Array(rows * cols).fill(null));
    const [xIsNext, setXIsNext] = useState<boolean>(true);
    const [winner, setWinner] = useState<string | null>(null);

    function resetGame() {
        setSquares(initialSquares);
        setXIsNext(true);
        setWinner(null);
    }

    function handleClick(index: number): void {
        // If a player has already won or spot already filled
        if (winner || squares[index] != null) return;

        const copyOfSquares = squares.slice();
        const value = xIsNext ? "X" : "O";
        copyOfSquares[index] = value;
        setSquares(copyOfSquares);
        setXIsNext(!xIsNext);

        if (didWin(rows, cols, index, copyOfSquares)) {
            alert(`${value} has won!`)
            setWinner(value);
        }
    }

    function handleClickReset(): void {
        resetGame();
    }

    return (
        <div className="flex flex-col">
            <Button
                variant="secondary"
                size="lg"
                className="mb-3 px-5 py-2.5 rounded-md bg-slate-800 text-slate-100 hover:bg-slate-700 border border-white/10 shadow-sm"
                onClick={resetGame}
            >
                Reset Game
            </Button>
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

