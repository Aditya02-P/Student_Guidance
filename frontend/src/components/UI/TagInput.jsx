import { useState, useRef } from 'react';
import { X, Plus } from 'lucide-react';

export default function TagInput({
    value = [],
    onChange,
    placeholder = 'Add a tag...',
    label,
    className = ''
}) {
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef(null);

    const addTag = (tag) => {
        const trimmedTag = tag.trim();
        if (trimmedTag && !value.includes(trimmedTag)) {
            onChange([...value, trimmedTag]);
        }
        setInputValue('');
    };

    const removeTag = (indexToRemove) => {
        onChange(value.filter((_, index) => index !== indexToRemove));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag(inputValue);
        } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
            removeTag(value.length - 1);
        }
    };

    return (
        <div className={className}>
            {label && (
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {label}
                </label>
            )}
            <div
                className="min-h-[48px] px-3 py-2 bg-white border border-slate-200 rounded-xl flex flex-wrap gap-2 cursor-text focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all"
                onClick={() => inputRef.current?.focus()}
            >
                {value.map((tag, index) => (
                    <span key={index} className="tag animate-scale-in">
                        {tag}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                removeTag(index);
                            }}
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </span>
                ))}
                <div className="flex items-center gap-1 flex-1 min-w-[120px]">
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={value.length === 0 ? placeholder : 'Add more...'}
                        className="flex-1 bg-transparent border-none outline-none text-sm text-slate-900 placeholder-slate-400"
                    />
                    {inputValue && (
                        <button
                            type="button"
                            onClick={() => addTag(inputValue)}
                            className="p-1 hover:bg-slate-100 rounded transition-colors"
                        >
                            <Plus className="w-4 h-4 text-slate-500" />
                        </button>
                    )}
                </div>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">Press Enter to add a tag</p>
        </div>
    );
}
