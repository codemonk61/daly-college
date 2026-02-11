import { css } from '@emotion/react';
import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Carousel from './Carousel';

// Breakpoints
const breakpoints = {
  mobile: '@media (max-width: 768px)',
  tablet: '@media (min-width: 769px) and (max-width: 1024px)',
  laptop: '@media (min-width: 1025px)'
};



// Announcements Section Component
const AnnouncementsSection = () => {

  
  const carouselRef = useRef(null);

  const announcements = [
    { id: 1, month: 'Feb', day: '10', title: 'CBSE: Annual Examination Syllabus (VII to XI)', featured: false },
    { id: 2, month: 'Feb', day: '07', title: 'CI: Annual Examination Time Table 2024-25', featured: false },
    { id: 3, month: 'Feb', day: '07', title: 'Annual Examination Time Table 2024-25 (VII to IX)', featured: true },
    { id: 4, month: 'Feb', day: '07', title: 'Annual Examination Time Table 2024-25 (X and XIII)', featured: false },
    { id: 5, month: 'Feb', day: '06', title: 'Annual Examination Time Table 2024-25 (X and XII)', featured: false },
    { id: 6, month: 'Feb', day: '02', title: 'Annual Examination Time Table 2024-25 (X and XII)', featured: false },
    { id: 7, month: 'Jan', day: '30', title: 'Annual Examination Time Table 2024-25 (X and XII)', featured: false },
    { id: 8, month: 'Jan', day: '28', title: 'Annual Examination Time Table 2024-25 (X and XII)', featured: false }
  ];

  const categories = ['Important Notices', 'Junior School Byte', 'Academic Calendar'];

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
    padding: 80px 48px;
    box-sizing: border-box;
    overflow-x: hidden;

    ${breakpoints.tablet} {
      padding: 70px 32px;
    }

    ${breakpoints.mobile} {
      padding: 60px 20px;
    }
  `;

  const cardStyles = css`
    flex-shrink: 0;
    width: 180px;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover div{
      color: white;
    }

    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      background: red;
      color: white;
    }

    ${breakpoints.mobile} {
      width: 100px;
      padding: 20px;
    }
  `;

  const dateContainerStyles = css`
    margin-bottom: 20px;
  `;

  const monthStyles = css`
    font-size: 14px;
    font-weight: 500;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  `;


  const dayStyles = css`
    font-size: 48px;
    font-weight: 700;
    color: red;
    line-height: 1;

    ${breakpoints.mobile} {
      font-size: 42px;
    }
  `;

  const cardTitleStyles = css`
    font-size: 15px;
    line-height: 1.5;
    font-weight: 500;

    ${breakpoints.mobile} {
      font-size: 14px;
    }
  `;

  return (
  
      <Carousel
        title="DC Announcements"
        categories={categories}
        desc="Stay ahead with real-time updates and notices from Daly College administration."
        prevClick={scrollCarousel}
        nextClick={scrollCarousel}
        cta="View All"
        carouselRef={carouselRef}
        initialActive='Important Notices'
      >
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            css={cardStyles}
          >
            <div css={dateContainerStyles}>
              <div css={monthStyles}>
                {announcement.month}
              </div>
              <div css={dayStyles}>
                {announcement.day}
              </div>
            </div>
            <p css={cardTitleStyles}>
              {announcement.title}
            </p>
          </div>
        ))}
      </Carousel>
  );
};

export default AnnouncementsSection