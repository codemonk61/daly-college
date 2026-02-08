import { css, keyframes } from '@emotion/react';



import { useState, useRef } from 'react';
import {
    Facebook, Twitter, Instagram, Youtube, Mic ,
    Mail,
    Phone,
    Menu,
    GraduationCap,
    FileText,
    Users,
    Newspaper,
    ChevronUp,
    MessageCircle,
    Download,
    BookOpen,
    ArrowUpRight,
    ChevronLeft, ChevronRight
} from 'lucide-react';

// Breakpoints
const breakpoints = {
    mobile: '@media (max-width: 768px)',
    tablet: '@media (min-width: 769px) and (max-width: 1024px)',
    laptop: '@media (min-width: 1025px)'
};


// Button Component
const Button = ({ children, variant = 'primary', icon, onClick }) => {
    const baseStyles = css`
    padding: 12px 24px;
    border-radius: 4px;
    font-weight: 500;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 2px solid;
    white-space: nowrap;

    ${breakpoints.mobile} {
      padding: 10px 18px;
      font-size: 14px;
    }
  `;

    const primaryStyles = css`
    background-color: #dc2626;
    color: white;
    border-color: #dc2626;
    
    &:hover {
      background-color: #b91c1c;
      border-color: #b91c1c;
    }
  `;

    const outlineStyles = css`
    background-color: transparent;
    color: white;
    border-color: white;
    
    &:hover {
      background-color: white;
      color: #1f2937;
    }
  `;

    const variantStyles = variant === 'primary' ? primaryStyles : outlineStyles;

    return (
        <button
            onClick={onClick}
            css={[baseStyles, variantStyles]}
        >
            {icon && <span css={css`display: flex; align-items: center;`}>{icon}</span>}
            {children}
        </button>
    );
};

export default Button