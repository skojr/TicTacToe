"use client";

import React from "react";

interface SquareProps {
    value: string | null;
    onSquareClick: () => void;
}

export function Square({value, onSquareClick}: SquareProps): React.JSX.Element {
    return (
        <button
            className="w-20 h-20 text-3xl font-bold border-2 border-gray-300 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed"
            onClick={onSquareClick}
            disabled={value !== null}
        >
            {value}
        </button>
    );
}