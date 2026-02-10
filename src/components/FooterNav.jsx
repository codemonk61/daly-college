import { css } from '@emotion/react';

import {GraduationCap, Users, Newspaper} from 'lucide-react';

// Breakpoints
const breakpoints = {
    mobile: '@media (max-width: 768px)',
    tablet: '@media (min-width: 769px) and (max-width: 1024px)',
    laptop: '@media (min-width: 1025px)'
};


// Footer Navigation Component
const FooterNav = () => {

    const footerStyles = css`
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
      padding: 24px 48px;
      display: flex;
      justify-content: space-around;
      align-items: center;

    ${breakpoints.tablet} {
      padding: 20px 24px;
      gap: 12px;
    }

    ${breakpoints.mobile} {
        padding: 16px 12px;
        overflow-x: auto;
        justify-content: flex-start;
        gap: 8px;
        -webkit-overflow-scrolling: touch;
        
        &::-webkit-scrollbar {
          display: none;
        }
    }
  `;

    const navItemStyles = css`
      display: flex;
      align-items: center;
      gap: 12px;
      color: white;
      cursor: pointer;
      transition: all 0.3s ease;
      padding: 12px 24px;
      border-radius: 4px;
      
   
      &:hover {
        background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(210, 31, 31, 0.3) 50%,
      rgba(217, 20, 20, 0.7) 100%
    )
      }

    ${breakpoints.tablet} {
      padding: 10px 16px;
      gap: 10px;
    }

    ${breakpoints.mobile} {
      padding: 8px 12px;
      gap: 8px;
      flex-shrink: 0;
      min-width: max-content;
    }
  `;

    const navTextStyles = css`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  `;

    const navTitleStyles = css`
    font-size: 14px;
    font-weight: 500;

    ${breakpoints.tablet} {
      font-size: 13px;
    }

    ${breakpoints.mobile} {
      font-size: 12px;
    }
  `;

    const iconSize = css`
    ${breakpoints.mobile} {
      width: 24px;
      height: 24px;
    }
  `;

    return (
        <nav css={footerStyles}>
            <div css={navItemStyles}>
                <GraduationCap size={32} css={iconSize} />
                <div css={navTextStyles}>
                    <span css={navTitleStyles}>Daly College of Business</span>
                    <span css={navTitleStyles}>Management</span>
                </div>
            </div>

            <div css={navItemStyles}>
                <Users size={32} css={iconSize} />
                <span css={navTitleStyles}>Parent's Login</span>
            </div>

            <div css={navItemStyles}>
                <Users size={32} css={iconSize} />
                <span css={navTitleStyles}>Old Dalian Association</span>
            </div>

            <div css={navItemStyles}>
                <Newspaper size={32} css={iconSize} />
                <span css={navTitleStyles}>The Daly Prophet</span>
            </div>
        </nav>
    );
};

export default FooterNav