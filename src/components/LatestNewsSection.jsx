import { css, keyframes } from '@emotion/react';



import { useState, useRef } from 'react';
import sara from "../assets/sara.png";
import {
    Facebook, Twitter, Instagram, Youtube, Mic,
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


// Latest News Section
const LatestNewsSection = () => {
    const carouselRef = useRef(null);

    const newsItems = [
        {
            id:1,
            title: "Hear Girl Saara Lunawat oxford for law",
            description: "Daly College Proudly Announces a extra ordinary Achievements... ",
            image_url: sara,
            date: "25 JAN 2025"
        },
        {
            id:2,
            title: "Hear Girl Saara Lunawat oxford for law",
            description: "Daly College Proudly Announces a extra ordinary Achievements... ",
            image_url: sara,
            date: "25 JAN 2025"
        },
        {
            id:3,
            title: "Hear Girl Saara Lunawat oxford for law",
            description: "Daly College Proudly Announces a extra ordinary Achievements... ",
            image_url: sara,
            date: "25 JAN 2025"
        },
        {
            id:4,
            title: "Hear Girl Saara Lunawat oxford for law",
            description: "Daly College Proudly Announces a extra ordinary Achievements... ",
            image_url: sara,
            date: "25 JAN 2025"
        }
    ]

    const scrollCarousel = (direction) => {
        if (carouselRef.current) {
            const scrollAmount = 730;
            carouselRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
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

    const newsItemPairStyles = css`
    display: flex;
     gap: 8px;
     border-radius: 16px;
     border: 1px solid grey;
    
  `;

    // Image Card Styles
    const imageCardStyles = css`
    border-radius: 16px 0 0 16px;
    width: 380px;
    height: 280px;
    overflow: hidden;
  `;

    const imageStyles = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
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

    return (
        <section css={sectionStyles}>
            <div css={containerStyles}>
                <div css={headerStyles}>
                    <div css={titleSectionStyles}>
                        <h2 css={titleStyles}>Latest News</h2>
                        <p css={subtitleStyles}>
                            Discover the latest stories, achievements, and happenings from Daly College.
                        </p>
                    </div>
                    <div css={navigationButtonsStyles}>
                        <button css={navButtonStyles} onClick={() => scrollCarousel('left')}>
                            <ChevronLeft size={24} color="#374151" />
                        </button>
                        <button css={navButtonStyles} onClick={() => scrollCarousel('right')}>
                            <ChevronRight size={24} color="#374151" />
                        </button>
                    </div>
                </div>

                <div css={carouselWrapperStyles}>
                    <div css={carouselStyles} ref={carouselRef}>
                        {newsItems.map((item) => (
                            <div key={item.id} css={newsItemPairStyles}>

                                <div css={imageCardStyles}>
                                    <img css={imageStyles} src={item.image_url} alt="sara" />
                                </div>
                                <div css={css`padding: 16px`}>
                                    <h4>
                                        {item.title}
                                    </h4>
                                    <p>
                                        {item.description}
                                    </p>
                                    <div css={css`display: flex; justify-content: space-between; align-items: center`}>
                                        <div css={css`padding: 8px; background: lightgray;border-radius: 4px`}>
                                            {item.date}
                                        </div>
                                        <div>
                                            <ArrowUpRight size={24} color="#374151"/>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>

                <div css={viewAllContainerStyles}>
                    <button css={viewAllButtonStyles}>View All News</button>
                </div>
            </div>
        </section>
    );
};

export default LatestNewsSection