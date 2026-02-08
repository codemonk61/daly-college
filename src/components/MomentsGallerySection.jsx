import { css, keyframes } from '@emotion/react';



import { useState, useRef } from 'react';
import {
  
    ChevronLeft, ChevronRight
} from 'lucide-react';

// Breakpoints
const breakpoints = {
    mobile: '@media (max-width: 768px)',
    tablet: '@media (min-width: 769px) and (max-width: 1024px)',
    laptop: '@media (min-width: 1025px)'
};



// Moments Gallery Section
const MomentsGallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('Photo Gallery');
  const carouselRef = useRef(null);

  const categories = ['Photo Gallery', 'Video Gallery', 'Print Media'];

  const images = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1564875224599-9e3df701967f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop'
    }
  ];

  const handleScroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 700;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const sectionStyles = css`
    margin-bottom: 20px;
    box-sizing: border-box;
    overflow: hidden;
  `;

  const headerStyles = css`
    text-align: center;
    margin-bottom: 60px;

    ${breakpoints.mobile} {
      margin-bottom: 40px;
    }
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
    margin-bottom: 40px;

    ${breakpoints.mobile} {
      font-size: 15px;
      margin-bottom: 32px;
    }
  `;

  const categoryButtonsStyles = css`
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;

    ${breakpoints.mobile} {
      gap: 8px;
    }
  `;

  const categoryButtonStyles = css`
    padding: 12px 28px;
    border-radius: 50px;
    border: 1px solid #e5e7eb;
    background: white;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    color: #374151;

    &:hover {
      border-color: #d1d5db;
      background: #f9fafb;
    }

    ${breakpoints.mobile} {
      padding: 10px 24px;
      font-size: 14px;
    }
  `;

  const activeCategoryButtonStyles = css`
    background: #1f2937;
    color: white;
    border-color: #1f2937;

    &:hover {
      background: #374151;
      border-color: #374151;
    }
  `;

  const carouselContainerStyles = css`
    position: relative;
    margin: 0 auto 60px;
    max-width: 1400px;

    ${breakpoints.mobile} {
      margin-bottom: 40px;
    }
  `;

  const carouselWrapperStyles = css`
    display: flex;
    gap: 24px;
    overflow-x: auto;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding: 8px;

    &::-webkit-scrollbar {
      display: none;
    }

    ${breakpoints.mobile} {
      gap: 16px;
    }
  `;

  const imageCardStyles = css`
    flex-shrink: 0;
    width: 420px;
    height: 340px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }

    ${breakpoints.tablet} {
      width: 360px;
      height: 300px;
    }

    ${breakpoints.mobile} {
      width: 280px;
      height: 240px;
    }
  `;

  const imageStyles = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  `;

  const navigationButtonStyles = css`
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: white;
    border: 2px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 10;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);

    &:hover {
      background: #f9fafb;
      border-color: #d1d5db;
      transform: translateY(-50%) scale(1.08);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
    }

    &:active {
      transform: translateY(-50%) scale(0.95);
    }

    ${breakpoints.mobile} {
      width: 48px;
      height: 48px;
    }
  `;

  const leftButtonStyles = css`
    ${navigationButtonStyles}
    left: -10px;

    ${breakpoints.mobile} {
      left: -10px;
    }
  `;

  const rightButtonStyles = css`
    ${navigationButtonStyles}
    right: -16px;

    ${breakpoints.mobile} {
      right: -10px;
    }
  `;

  const exploreButtonContainerStyles = css`
    display: flex;
    justify-content: center;
  `;

  const exploreButtonStyles = css`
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

  return (
    <section css={sectionStyles}>
        <div css={headerStyles}>
          <h2 css={titleStyles}>Moments @ Daly</h2>
          <p css={subtitleStyles}>
            Explore events, achievements, and everyday moments that define us.
          </p>
          
          <div css={categoryButtonsStyles}>
            {categories.map((category) => (
              <button
                key={category}
                css={[
                  categoryButtonStyles,
                  activeCategory === category && activeCategoryButtonStyles
                ]}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div css={carouselContainerStyles}>
          <button css={leftButtonStyles} onClick={() => handleScroll('left')}>
            <ChevronLeft size={28} color="#374151" strokeWidth={2.5} />
          </button>

          <div css={carouselWrapperStyles} ref={carouselRef}>
            {images.map((image) => (
              <div key={image.id} css={imageCardStyles}>
                <img src={image.src} alt="Gallery" css={imageStyles} />
              </div>
            ))}
          </div>

          <button css={rightButtonStyles} onClick={() => handleScroll('right')}>
            <ChevronRight size={28} color="#374151" strokeWidth={2.5} />
          </button>
        </div>

        <div css={exploreButtonContainerStyles}>
          <button css={exploreButtonStyles}>Explore Image Gallery</button>
        </div>
      
    </section>
  );
};

export default MomentsGallerySection