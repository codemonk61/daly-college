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
import Button from './Button';

// Breakpoints
const breakpoints = {
    mobile: '@media (max-width: 768px)',
    tablet: '@media (min-width: 769px) and (max-width: 1024px)',
    laptop: '@media (min-width: 1025px)'
};

// Header Component
const Header = () => {
    const headerStyles = css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(67, 66, 66, 0.7); /* white with transparency */
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px); /* Safari */
    z-index: 1000;

  `;



    const logoStyles = css`
     background: rgba(255, 255, 255, 0.95);
    padding: 8px 12px;
    display: flex;
    align-items: center;
    gap: 12px;
     border-radius: 0px 0px 8px 0px;
      ${breakpoints.tablet} {
      padding: 16px 32px;
       gap: 8px;
    }

    ${breakpoints.mobile} {
      padding: 12px 20px;
       gap: 8px;
    }
   
  `;

    const logoImageStyles = css`
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #dc2626, #991b1b);
    border-radius: 8px;

    ${breakpoints.mobile} {
      width: 40px;
      height: 40px;
    }
  `;

    const logoTextStyles = css`
    display: flex;
    flex-direction: column;
  `;

    const collegeNameStyles = css`
    font-size: 18px;
    font-weight: 700;
    color: #dc2626;
    line-height: 1.2;

    ${breakpoints.tablet} {
      font-size: 16px;
    }

    ${breakpoints.mobile} {
      font-size: 14px;
    }
  `;

    const collegeSubtextStyles = css`
    font-size: 11px;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.5px;

    ${breakpoints.mobile} {
      font-size: 9px;
    }
  `;

    const contactInfoStyles = css`
    display: flex;
    align-items: center;
    gap: 32px;

    ${breakpoints.tablet} {
      gap: 20px;
    }

    ${breakpoints.mobile} {
      display: none;
    }
  `;

    const contactItemStyles = css`
    display: flex;
    align-items: center;
    gap: 8px;
    color: white;
    font-size: 14px;

    ${breakpoints.tablet} {
      font-size: 13px;
    }
  `;

    const rightSectionStyles = css`
    display: flex;
    align-items: center;
    gap: 16px;

    ${breakpoints.mobile} {
      gap: 8px;
    }
  `;

    const menuButtonStyles = css`
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
    color: white;
    display: flex;
    align-items: center;
    
    &:hover {
      color: #dc2626;
    }
  `;

    const erpButtonWrapper = css`
    ${breakpoints.mobile} {
      display: none
    }
  `;

    return (
        <header css={headerStyles}>
            <div css={logoStyles}>
                <div css={logoImageStyles}></div>
                <div css={logoTextStyles}>
                    <span css={collegeNameStyles}>DALY COLLEGE, INDORE</span>
                    <span css={collegeSubtextStyles}>Established 1882</span>
                </div>
            </div>

              <div css={css`display: flex; gap: 20px`}>
            <div css={contactInfoStyles}>
                <div css={contactItemStyles}>
                    <Mail size={16} />
                    <span>contact@dalycollege.org</span>
                </div>
                <div css={contactItemStyles}>
                    <Phone size={16} />
                    <span>91 (0731) 2719000</span>
                </div>
            </div>

            <div css={rightSectionStyles}>
                <div css={erpButtonWrapper}>
                    <Button variant="primary" icon={<GraduationCap size={18} />}>
                        ERP Login
                    </Button>
                </div>
                <button css={menuButtonStyles}>
                    <Menu size={24} />
                </button>
            </div>
            </div>
        </header>
    );
};

export default Header