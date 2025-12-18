import React from 'react';
import { Celebrity } from '../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 rounded-xl font-bold transition-all duration-200 transform active:scale-95 shadow-lg flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-violet-500/30",
    secondary: "bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600",
    danger: "bg-red-500 hover:bg-red-400 text-white shadow-red-500/30",
    success: "bg-green-500 hover:bg-green-400 text-white shadow-green-500/30",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface CelebrityCardProps {
  celebrity: Celebrity;
  selected: boolean;
  disabled: boolean;
  isCorrect?: boolean | null; // null if not revealed yet
  onClick: () => void;
}

export const CelebrityCard: React.FC<CelebrityCardProps> = ({ celebrity, selected, disabled, isCorrect, onClick }) => {
  let borderColor = "border-slate-700";
  let bgColor = "bg-slate-800/50";
  let textColor = "text-slate-300";

  if (selected) {
    borderColor = "border-fuchsia-500";
    bgColor = "bg-fuchsia-500/20";
    textColor = "text-white";
  }

  // Reveal state
  if (isCorrect === true) {
    borderColor = "border-green-500";
    bgColor = "bg-green-500/30";
    textColor = "text-green-100";
  } else if (isCorrect === false && selected) {
    borderColor = "border-red-500";
    bgColor = "bg-red-500/30";
    textColor = "text-red-100";
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative w-full p-3 rounded-lg border-2 text-left transition-all duration-200
        ${borderColor} ${bgColor} hover:bg-slate-700/80
        flex items-center justify-between group
      `}
    >
      <span className={`font-semibold text-xs md:text-sm ${textColor} truncate mr-2`}>
        {celebrity.name}
      </span>
      {selected && isCorrect === null && (
        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-fuchsia-500 animate-pulse shrink-0" />
      )}
      {isCorrect === true && (
        <svg className="w-4 h-4 md:w-5 md:h-5 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
      {isCorrect === false && selected && (
        <svg className="w-4 h-4 md:w-5 md:h-5 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
    </button>
  );
};