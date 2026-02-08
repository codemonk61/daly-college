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






// Campus Infrastructure Section
const CampusInfrastructure = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const facilities = [
    {
      id: 1,
      title: 'Hospital',
      description: '',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Mess for Students',
      description: '',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Sports Facilities',
      description: 'DC has world class facilities for sports namely, two cricket grounds which have hosted Ranji Trophy matches, Floodlit Deco Turf Tennis Courts',
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Laboratories',
      description: '',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      title: 'Craft Technology Design Center',
      description: '',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop'
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : facilities.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < facilities.length - 1 ? prev + 1 : 0));
  };

  const sectionStyles = css`
    width: 100%;
    max-width: 100vw;
    background: white;
    padding: 80px 48px;
    box-sizing: border-box;
    overflow: hidden;

    ${breakpoints.tablet} {
      padding: 70px 32px;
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
    margin-bottom: 60px;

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
    font-size: 48px;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 12px;
    letter-spacing: -1px;

    ${breakpoints.tablet} {
      font-size: 42px;
    }

    ${breakpoints.mobile} {
      font-size: 32px;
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
      background: #f9fafb;
      border-color: #d1d5db;
    }

    &:active {
      transform: scale(0.95);
    }

    ${breakpoints.mobile} {
      width: 44px;
      height: 44px;
    }
  `;

  const carouselWrapperStyles = css`
    position: relative;
    height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;

    ${breakpoints.tablet} {
      height: 400px;
    }

    ${breakpoints.mobile} {
      height: 300px;
      gap: 8px;
    }
  `;

  const slideStyles = (index) => {
    const isActive = index === activeIndex;
    const distance = Math.abs(index - activeIndex);
    
    let width = '120px';
    let height = '100%';
    let opacity = 0.6;
    let zIndex = 1;
    
    if (isActive) {
      width = '60%';
      opacity = 1;
      zIndex = 10;
    } else if (distance === 1) {
      width = '180px';
      opacity = 0.8;
      zIndex = 5;
    } else if (distance === 2) {
      width = '140px';
      opacity = 0.6;
      zIndex = 3;
    }

    return css`
      position: relative;
      width: ${width};
      height: ${height};
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      flex-shrink: 0;
      z-index: ${zIndex};
      opacity: ${opacity};

      &:hover {
        opacity: 1;
      }

      ${breakpoints.tablet} {
        ${isActive ? 'width: 50%;' : ''}
      }

      ${breakpoints.mobile} {
        ${isActive ? 'width: 70%;' : 'width: 80px;'}
      }
    `;
  };

  const slideImageStyles = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
  `;

  const slideOverlayStyles = css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(0, 0, 0, 0.3) 50%,
      rgba(0, 0, 0, 0.7) 100%
    );
    z-index: 1;
  `;

  const slideTitleContainerStyles = (isActive) => css`
    position: absolute;
    bottom: 32px;
    left: 32px;
    right: 32px;
    z-index: 2;
    color: white;

    ${breakpoints.mobile} {
      bottom: ${isActive ? '24px' : '16px'};
      left: ${isActive ? '24px' : '16px'};
      right: ${isActive ? '24px' : '16px'};
    }
  `;

  const verticalTitleStyles = css`
    writing-mode: vertical-rl;
    text-orientation: mixed;
    transform: rotate(180deg);
    font-size: 20px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 12px;

    ${breakpoints.mobile} {
      font-size: 16px;
      gap: 8px;
    }
  `;

  const horizontalTitleStyles = css`
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 12px;

    ${breakpoints.tablet} {
      font-size: 28px;
    }

    ${breakpoints.mobile} {
      font-size: 20px;
      margin-bottom: 12px;
    }
  `;

  const descriptionStyles = css`
    font-size: 15px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.95);
    max-width: 600px;

    ${breakpoints.mobile} {
      font-size: 13px;
      display: none;
    }
  `;

  const arrowIconStyles = css`
    flex-shrink: 0;
  `;

  return (
    <section css={sectionStyles}>
      <div css={containerStyles}>
        <div css={headerStyles}>
          <div css={titleSectionStyles}>
            <h2 css={titleStyles}>Our Campus & Infrastructure</h2>
            <p css={subtitleStyles}>
              Explore our state-of-the-art academic, residential, and sports facilities.
            </p>
          </div>
          <div css={navigationButtonsStyles}>
            <button css={navButtonStyles} onClick={handlePrev}>
              <ChevronLeft size={24} color="#374151" />
            </button>
            <button css={navButtonStyles} onClick={handleNext}>
              <ChevronRight size={24} color="#374151" />
            </button>
          </div>
        </div>

        <div css={carouselWrapperStyles}>
          {facilities.map((facility, index) => {
            const isActive = index === activeIndex;
            
            return (
              <div
                key={facility.id}
                css={slideStyles(index)}
                onClick={() => setActiveIndex(index)}
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  css={slideImageStyles}
                />
                <div css={slideOverlayStyles}></div>
                <div css={slideTitleContainerStyles(isActive)}>
                  {isActive ? (
                    <>
                      <h3 css={horizontalTitleStyles}>
                        {facility.title}
                        <ArrowUpRight size={28} css={arrowIconStyles} />
                      </h3>
                      {facility.description && (
                        <p css={descriptionStyles}>{facility.description}</p>
                      )}
                    </>
                  ) : (
                    <div css={verticalTitleStyles}>
                      <ArrowUpRight size={20} css={arrowIconStyles} />
                      {facility.title}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default CampusInfrastructure