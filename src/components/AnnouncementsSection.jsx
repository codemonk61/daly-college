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



// Announcements Section Component
const AnnouncementsSection = () => {
  const [activeCategory, setActiveCategory] = useState('Important Notices');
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
      const scrollAmount = 350;
      const newScrollPosition = carouselRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      carouselRef.current.scrollTo({
        left: newScrollPosition,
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

  const containerStyles = css`
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
  `;

  const headerStyles = css`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 48px;

    ${breakpoints.mobile} {
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;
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

  const carouselContainerStyles = css`
    position: relative;
    margin-bottom: 48px;

    ${breakpoints.mobile} {
      margin-bottom: 36px;
    }
  `;

  const carouselStyles = css`
    display: flex;
    gap: 24px;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 8px 0;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }

    ${breakpoints.mobile} {
      gap: 16px;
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

    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      background: red;
      color: white;!important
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
    color: #6b7280;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  `;


  const dayStyles = css`
    font-size: 48px;
    font-weight: 700;
    color: #dc2626;
    line-height: 1;


    ${breakpoints.mobile} {
      font-size: 42px;
    }
  `;

  const cardTitleStyles = css`
    font-size: 15px;
    color: #374151;
    line-height: 1.5;
    font-weight: 500;

    ${breakpoints.mobile} {
      font-size: 14px;
    }
  `;

  const viewAllContainerStyles = css`
    display: flex;
    justify-content: center;
  `;

  const viewAllButtonStyles = css`
    padding: 14px 40px;
    background: #dc2626;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #b91c1c;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
    }

    &:active {
      transform: translateY(0);
    }

    ${breakpoints.mobile} {
      padding: 12px 32px;
      font-size: 15px;
    }
  `;

  return (
    <section css={sectionStyles}>
      <div css={containerStyles}>
        <div css={headerStyles}>
          <div css={titleSectionStyles}>
            <h2 css={titleStyles}>DC Announcements</h2>
            <p css={subtitleStyles}>
              Stay ahead with real-time updates and notices from Daly College administration.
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

        <div css={carouselContainerStyles}>
          <div css={carouselStyles} ref={carouselRef}>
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
          </div>
        </div>

        <div css={viewAllContainerStyles}>
          <button css={viewAllButtonStyles}>View All</button>
        </div>
      </div>
    </section>
  );
};

export default AnnouncementsSection