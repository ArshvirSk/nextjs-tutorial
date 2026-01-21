/**
 * Counter Component (Counter.tsx)
 * 
 * This is a CLIENT COMPONENT - it runs in the browser
 * 
 * KEY CONCEPTS:
 * - "use client" directive at the TOP makes this a Client Component
 * - Client Components can use React hooks (useState, useEffect, etc.)
 * - Client Components handle user interactions (onClick, onChange, etc.)
 * - The JavaScript for this component IS sent to the browser
 * 
 * WHEN TO USE CLIENT COMPONENTS:
 * - Interactive UI (buttons, forms, toggles)
 * - Using React hooks (useState, useEffect, useContext)
 * - Browser-only APIs (localStorage, window, document)
 * - Event handlers (onClick, onChange, onSubmit)
 */

"use client"; // ← This directive marks this as a Client Component

import { useState } from "react";

/**
 * Counter Component
 * 
 * A simple interactive counter that demonstrates:
 * - useState hook for managing state
 * - Event handlers for user interactions
 * - Why "use client" is needed for interactivity
 * 
 * @returns Interactive counter with increment/decrement buttons
 */
export default function Counter() {
    /**
     * useState Hook
     * - Creates a state variable 'count' initialized to 0
     * - setCount is the function to update the state
     * - When state changes, the component re-renders
     */
    const [count, setCount] = useState(0);

    /**
     * Increment Handler
     * Updates the count by adding 1
     */
    const handleIncrement = () => {
        setCount(count + 1);
    };

    /**
     * Decrement Handler
     * Updates the count by subtracting 1
     */
    const handleDecrement = () => {
        setCount(count - 1);
    };

    return (
        <div className="counter">
            {/* 
        Counter Label
        Simple heading for the counter UI
      */}
            <h3>Counter</h3>

            {/* 
        Counter Display
        - Shows the current count value
        - Updates automatically when state changes
      */}
            <div className="counter-value">{count}</div>

            {/* 
        Counter Buttons
        - onClick handlers trigger state updates
        - These require client-side JavaScript to work
      */}
            <div className="counter-buttons">
                {/* Decrement button with onClick handler */}
                <button className="secondary" onClick={handleDecrement}>
                    - Decrease
                </button>

                {/* Increment button with onClick handler */}
                <button className="primary" onClick={handleIncrement}>
                    + Increase
                </button>
            </div>
        </div>
    );
}
