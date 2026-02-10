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

// Affiliations Component
const AffiliationsSlider = () => {

    // Animation for sliding
    const scroll = keyframes`
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  `;

    const containerStyles = css`
      width: 100%;
      background: #f9fafb;
      padding: 60px 0;
      overflow: hidden;

    ${breakpoints.tablet} {
      padding: 50px 0;
    }

    ${breakpoints.mobile} {
      padding: 40px 0;
    }
  `;

    const titleStyles = css`
      text-align: center;
      font-size: 36px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 48px;
      letter-spacing: -0.5px;

    ${breakpoints.tablet} {
      font-size: 32px;
      margin-bottom: 40px;
    }

    ${breakpoints.mobile} {
      font-size: 28px;
      margin-bottom: 32px;
    }
  `;

    const sliderWrapperStyles = css`
    overflow: hidden;
    position: relative;
    width: 100%;

    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 0;
      width: 100px;
      height: 100%;
      z-index: 2;
      pointer-events: none;
    }

    &::before {
      left: 0;
      background: linear-gradient(to right, #f9fafb, transparent);
    }

    &::after {
      right: 0;
      background: linear-gradient(to left, #f9fafb, transparent);
    }

    ${breakpoints.mobile} {
      &::before,
      &::after {
        width: 50px;
      }
    }
  `;

    const sliderTrackStyles = css`
    display: flex;
    width: fit-content;
    animation: ${scroll} 10s linear infinite running;
    
    &:hover {
      animation-play-state: paused;
    }
  `;

    const logoContainerStyles = css`
    display: flex;
    align-items: center;
    gap: 80px;
    padding: 0 40px;

    ${breakpoints.tablet} {
      gap: 60px;
      padding: 0 30px;
    }

    ${breakpoints.mobile} {
      gap: 40px;
      padding: 0 20px;
    }
  `;

    const logoItemStyles = css`
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: scale(1.1);
    }
  `;

    const logoImageStyles = css`
    height: 80px;
    width: auto;
    object-fit: contain;
    filter: grayscale(100%);
    opacity: 0.6;
    transition: all 0.3s ease;

    &:hover {
      filter: grayscale(0%);
      opacity: 1;
    }

    ${breakpoints.tablet} {
      height: 70px;
    }

    ${breakpoints.mobile} {
      height: 60px;
    }
  `;

    // Logo data (using placeholder images)
    const logos = [
        { id: 1, name: 'IB', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 2, name: 'Cambridge', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 3, name: 'Round Square', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 4, name: 'Cambridge School', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 5, name: 'AFS', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 6, name: 'IPSC', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 7, name: 'NDSC', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 8, name: 'Round Square', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' },
        { id: 9, name: 'IBSC', src: 'https://www.wikimedia.org/static/images/wmf-logo.png' }
    ];

    return (
        <section css={containerStyles}>
            <h2 css={titleStyles}>Affiliations</h2>

            <div css={sliderWrapperStyles}>
                <div css={sliderTrackStyles}>
                    {/* First set of logos */}
                    <div css={logoContainerStyles}>
                        {logos.map((logo) => (
                            <div key={logo.id} css={logoItemStyles}>
                                <img
                                    src={logo.src}
                                    alt={logo.name}
                                    css={logoImageStyles}
                                />
                            </div>
                        ))}
                    </div>
                    {/* Duplicate set for seamless loop */}
                    <div css={logoContainerStyles}>
                        {logos.map((logo) => (
                            <div key={`duplicate-${logo.id}`} css={logoItemStyles}>
                                <img
                                    src={logo.src}
                                    alt={logo.name}
                                    css={logoImageStyles}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AffiliationsSlider