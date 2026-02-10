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
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #4b5563;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

    &:hover {
      background: #6b7280;
      transform: translateY(-4px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
    }

    ${breakpoints.mobile} {
      bottom: 100px;
      right: 20px;
      width: 48px;
      height: 48px;
    }
  `;

  const tapToAskStyles = css`
    position: fixed;
    bottom: 40px;
    right: 40px;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);

    &:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
    }

    ${breakpoints.mobile} {
      bottom: 20px;
      right: 20px;
      width: 56px;
      height: 56px;
    }
  `;

   const tapTextStyles = css`
    font-size: 8px;
    color: white;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-top: 2px;
  `;

   const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* <button css={scrollToTopStyles}>
                <ChevronUp size={24} color="#374151" />
            </button>

            <button css={tapToAskStyles}>
                <MessageCircle size={24} />
                <span css={tapTextStyles}>Tap to Ask</span>
            </button> */}

      {/* Floating Buttons */}
      <button css={scrollToTopStyles} onClick={handleScrollToTop}>
        <ChevronUp size={24} color="white" />
      </button>

      <button css={tapToAskStyles}>
        <Mic size={24} color="white" />
        <span css={tapTextStyles}>TAP TO ASK</span>
      </button>
    </>
  );
};

export default FloatingButtons