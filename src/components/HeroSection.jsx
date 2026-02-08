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



// Hero Section Component
const HeroSection = () => {
    const heroStyles = css`
    position: relative;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
                url('https://images.unsplash.com/photo-1562774053-701939374585?w=1600&h=900&fit=crop') center/cover;
    color: white;
  
  `;

    const headingStyles = css`
    font-size: 72px;
    font-weight: 700;
    margin-bottom: 16px;
    letter-spacing: 2px;

    ${breakpoints.tablet} {
      font-size: 56px;
    }

    ${breakpoints.mobile} {
      font-size: 36px;
      letter-spacing: 1px;
      margin-bottom: 12px;
    }
  `;

    const subheadingStyles = css`
    font-size: 20px;
    margin-bottom: 40px;
    font-weight: 300;
    letter-spacing: 1px;

    ${breakpoints.tablet} {
      font-size: 18px;
      margin-bottom: 32px;
    }

    ${breakpoints.mobile} {
      font-size: 16px;
      margin-bottom: 24px;
    }
  `;

    const buttonGroupStyles = css`
    display: flex;
    gap: 16px;

    ${breakpoints.mobile} {
      flex-direction: column;
      width: 100%;
      max-width: 300px;
      gap: 12px;
    }
  `;

    return (
        <section css={heroStyles}>
            <h1 css={headingStyles}>Live. Learn. Lead.</h1>
            <p css={subheadingStyles}>Shaping Leaders Since 1882</p>
            <div css={buttonGroupStyles}>
                <Button variant="primary" icon={<GraduationCap size={18} />}>
                    Explore Admissions
                </Button>
                <Button variant="outline" icon={<FileText size={18} />}>
                    Enquire Now
                </Button>
            </div>
        </section>
    );
};

export default HeroSection
