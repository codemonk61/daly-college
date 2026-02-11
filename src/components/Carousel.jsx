import { css, keyframes } from '@emotion/react';


import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Carousel = ({ children, categories, prevClick, nextClick, navigatorPosition, title, desc, cta, carouselRef, initialActive="" }) => {

  const [activeCategory, setActiveCategory] = useState(initialActive);

  // Breakpoints
  const breakpoints = {
    mobile: '@media (max-width: 768px)',
    tablet: '@media (min-width: 769px) and (max-width: 1024px)',
    laptop: '@media (min-width: 1025px)'
  };

  const sectionStyles = css`
        width: 100%;
        max-width: 100vw;
        background: #fafafa;
        padding: 80px 48px 100px;
        box-sizing: border-box;
        overflow: hidden;
    
        ${breakpoints.tablet} {
          padding: 70px 32px 80px;
        }
    
        ${breakpoints.mobile} {
          padding: 60px 20px;
        }
      `;

  const containerStyles = css`
    max-width: 1600px;
    margin: 0 auto;
    width: 100%;
  `;

  const headerStyles = css`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 50px;

    ${breakpoints.mobile} {
      flex-direction: column;
      gap: 24px;
      margin-bottom: 40px;
    }
  `;

  const titleSectionStyles = css`
    flex: 1;
  `;

  const titleStyles = css`
    font-size: 56px;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 12px;
    letter-spacing: -1px;

    ${breakpoints.tablet} {
      font-size: 48px;
    }

    ${breakpoints.mobile} {
      font-size: 36px;
    }
  `;

  const subtitleStyles = css`
    font-size: 16px;
    color: #6b7280;
    line-height: 1.6;

    ${breakpoints.mobile} {
      font-size: 15px;
    }
  `;

  const navigationButtonsStyles = css`
    display: flex;
    gap: 12px;

    ${breakpoints.mobile} {
      width: 100%;
      justify-content: flex-end;
    }
  `;

  const navButtonStyles = css`
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 1px solid #e5e7eb;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #f3f4f6;
      border-color: #d1d5db;
    }

    &:active {
      transform: scale(0.95);
    }
  `;

  const carouselWrapperStyles = css`
    margin-bottom: 50px;
    overflow: hidden;

    ${breakpoints.mobile} {
      margin-bottom: 40px;
    }
  `;

  const carouselStyles = css`
    display: flex;
    gap: 24px;
    overflow-x: auto;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding: 4px;

    &::-webkit-scrollbar {
      display: none;
    }

    ${breakpoints.mobile} {
      gap: 16px;
    }
  `;

  const viewAllContainerStyles = css`
    display: flex;
    justify-content: center;
  `;

  const viewAllButtonStyles = css`
    padding: 16px 48px;
    background: #dc2626;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25);

    &:hover {
      background: #b91c1c;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(220, 38, 38, 0.35);
    }

    &:active {
      transform: translateY(0);
    }

    ${breakpoints.mobile} {
      padding: 14px 40px;
      font-size: 15px;
    }
  `;

  
    const categoriesStyles = css`
      display: flex;
      gap: 12px;
      margin-bottom: 40px;
      flex-wrap: wrap;
  
      ${breakpoints.mobile} {
        margin-bottom: 32px;
        gap: 8px;
      }
    `;
  
    const categoryButtonStyles = css`
      padding: 12px 24px;
      border-radius: 50px;
      border: 1px solid #e5e7eb;
      background: white;
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      white-space: nowrap;
  
      &:hover {
        border-color: #d1d5db;
        background: #f9fafb;
      }
  
      ${breakpoints.mobile} {
        padding: 10px 20px;
        font-size: 14px;
      }
    `;
  
    const activeCategoryStyles = css`
      background: #1f2937;
      color: white;
      border-color: #1f2937;
  
      &:hover {
        background: #374151;
        border-color: #374151;
      }
    `;


  return (
    <section css={sectionStyles}>
      <div css={containerStyles}>
        <div css={headerStyles}>
          <div css={titleSectionStyles}>
            <h2 css={titleStyles}>{title}</h2>
            <p css={subtitleStyles}>
              {desc}
            </p>
          </div>
          <div css={navigationButtonsStyles}>
            <button css={navButtonStyles} onClick={() => prevClick('left')}>
              <ChevronLeft size={24} color="#374151" />
            </button>
            <button css={navButtonStyles} onClick={() => nextClick('right')}>
              <ChevronRight size={24} color="#374151" />
            </button>
          </div>
        </div>
        

        {
          categories.length ?
          <div css={categoriesStyles}>
            {categories.map((category) => (
              <button
                key={category}
                css={[categoryButtonStyles, activeCategory === category && activeCategoryStyles]}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          :<></>
        }

        <div css={carouselWrapperStyles}>
          <div css={carouselStyles} ref={carouselRef}>
            {children}
          </div>
        </div>
      </div>

      <div css={viewAllContainerStyles}>
        <button css={viewAllButtonStyles}>{cta}</button>
      </div>

    </section >
  )
}

export default Carousel