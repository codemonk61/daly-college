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



// Floating Buttons
const FloatingButtons = () => {
    const scrollToTopStyles = css`
    position: fixed;
    bottom: 120px;
    right: 40px;
    background: rgba(255, 255, 255, 0.9);
    border: none;
    border-radius: 50%;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    
    &:hover {
      background: white;
      transform: translateY(-4px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
    }

    ${breakpoints.mobile} {
      bottom: 100px;
      right: 20px;
      width: 40px;
      height: 40px;
    }
  `;

    const tapToAskStyles = css`
    position: fixed;
    bottom: 40px;
    right: 40px;
    background: linear-gradient(135deg, #dc2626, #991b1b);
    color: white;
    border: none;
    border-radius: 50%;
    width: 64px;
    height: 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.4);
    
    &:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 16px rgba(220, 38, 38, 0.5);
    }

    ${breakpoints.mobile} {
      bottom: 20px;
      right: 20px;
      width: 56px;
      height: 56px;
    }
  `;

    const tapTextStyles = css`
    font-size: 9px;
    margin-top: 2px;
    text-transform: uppercase;
    letter-spacing: 0.5px;

    ${breakpoints.mobile} {
      font-size: 8px;
    }
  `;

    return (
        <>
            <button css={scrollToTopStyles}>
                <ChevronUp size={24} color="#374151" />
            </button>

            <button css={tapToAskStyles}>
                <MessageCircle size={24} />
                <span css={tapTextStyles}>Tap to Ask</span>
            </button>
        </>
    );
};

export default FloatingButtons