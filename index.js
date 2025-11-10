import React, { useState, useRef } from 'react';

export default function PriceInput() {
    const [price, setPrice] = useState('');
    const [displayPrice, setDisplayPrice] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [error, setError] = useState(false);
    const inputRef = useRef(null);

    const handleFocus = () => {
        setIsFocused(true);
        setError(false);
    };

    const handleBlur = () => {
        setIsFocused(false);

        const numericValue = parseFloat(price);

        if (price === '') {
            return;
        }

        if (isNaN(numericValue) || numericValue < 0) {
            setError(true);
            setDisplayPrice('');
        } else {
            setError(false);
            setDisplayPrice(price);
        }
    };

    const handleChange = (e) => {
        setPrice(e.target.value);
    };

    const handleRemove = () => {
        setDisplayPrice('');
        setPrice('');
        setError(false);
    };

    const getBorderColor = () => {
        if (error) return '#ef4444';
        if (isFocused) return '#22c55e';
        return '#d1d5db';
    };

    const getTextColor = () => {
        if (displayPrice) return '#22c55e';
        return '#000000';
    };

    return (
        <div className="p-8 max-w-md">
            <div className="mb-2">
                {displayPrice && (
                    <div className="flex items-center gap-2 mb-2">
            <span className="text-sm">
              Текущая цена: {displayPrice}
            </span>
                        <button
                            onClick={handleRemove}
                            className="w-5 h-5 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded text-xs font-bold"
                            aria-label="Remove price"
                        >
                            X
                        </button>
                    </div>
                )}

                <div className="relative">
                    <label className="block text-sm mb-1 text-gray-700">
                        Price
                    </label>
                    <input
                        ref={inputRef}
                        type="text"
                        value={price}
                        onChange={handleChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        className="w-full px-3 py-2 rounded outline-none transition-colors"
                        style={{
                            border: `2px solid ${getBorderColor()}`,
                            color: getTextColor()
                        }}
                    />
                </div>

                {error && (
                    <div className="text-red-500 text-sm mt-1">
                        Please enter correct price
                    </div>
                )}
            </div>
        </div>
    );
}