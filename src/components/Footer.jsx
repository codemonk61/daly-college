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



// Footer Component
const Footer = () => {
  const footerData = [
    {
      title: 'About',
      links: [
        'Principal\'s Desk',
        'Prefects and Captains',
        'Synopsis on DC',
        'Alumni / ODA',
        'Campus',
        'Facilities',
        'Location'
      ]
    },
    {
      title: 'History',
      links: [
        'Evolution',
        'Founder of DC',
        'Presidents of the Board',
        'Original Donors',
        'Patrons of the College',
        'Principals at DC',
        'First Batch',
        'The College Coat of Arms',
        'Visits of Dignitaries'
      ]
    },
    {
      title: 'Admission',
      links: [
        'Admission Procedure',
        'E-Brochure',
        'Fee Structure',
        'Registration'
      ]
    },
    {
      title: 'Academics',
      links: [
        'Committee',
        'Mandatory Disclosure',
        'Transfer Certificate'
      ]
    },
    {
      title: 'Career & College Guidance',
      links: [
        'Career Guidance Activities',
        'ICS Career Login',
        'Placement Records',
        'Career Guidance Calendar'
      ]
    }
  ];

  const sectionStyles = css`
    width: 100%;
    background: #0a0a0a;
    color: white;
    padding: 80px 0 0;
    position: relative;

    ${breakpoints.tablet} {
      padding: 60px 0 0;
    }

    ${breakpoints.mobile} {
      padding: 50px 0 0;
    }
  `;

  const containerStyles = css`
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 48px 48px;

    ${breakpoints.tablet} {
      padding: 0 32px 40px;
    }

    ${breakpoints.mobile} {
      padding: 0 20px 32px;
    }
  `;

  const columnsWrapperStyles = css`
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 60px;
    padding-bottom: 60px;
    border-bottom: 1px solid #2a2a2a;

    ${breakpoints.tablet} {
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
      padding-bottom: 50px;
    }

    ${breakpoints.mobile} {
      grid-template-columns: 1fr;
      gap: 32px;
      padding-bottom: 40px;
    }
  `;

  const columnStyles = css`
    display: flex;
    flex-direction: column;
  `;

  const columnTitleStyles = css`
    font-size: 18px;
    font-weight: 600;
    color: white;
    margin-bottom: 24px;
    letter-spacing: -0.3px;

    ${breakpoints.mobile} {
      font-size: 17px;
      margin-bottom: 20px;
    }
  `;

  const linkListStyles = css`
    display: flex;
    flex-direction: column;
    gap: 14px;
  `;

  const linkStyles = css`
    font-size: 14px;
    color: #9ca3af;
    cursor: pointer;
    transition: color 0.2s ease;
    line-height: 1.5;

    &:hover {
      color: white;
    }

    ${breakpoints.mobile} {
      font-size: 13px;
    }
  `;

  const bottomSectionStyles = css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 32px 0;

    ${breakpoints.tablet} {
      flex-direction: column;
      gap: 24px;
      padding: 28px 0;
    }

    ${breakpoints.mobile} {
      flex-direction: column;
      gap: 20px;
      padding: 24px 0;
    }
  `;

  const copyrightSectionStyles = css`
    display: flex;
    align-items: center;
    gap: 24px;
    flex-wrap: wrap;

    ${breakpoints.mobile} {
      flex-direction: column;
      gap: 16px;
      text-align: center;
    }
  `;

  const copyrightTextStyles = css`
    font-size: 14px;
    color: #6b7280;

    ${breakpoints.mobile} {
      font-size: 13px;
    }
  `;

  const footerLinksStyles = css`
    display: flex;
    gap: 20px;

    ${breakpoints.mobile} {
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
    }
  `;

  const footerLinkStyles = css`
    font-size: 14px;
    color: #6b7280;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover {
      color: white;
    }

    ${breakpoints.mobile} {
      font-size: 13px;
    }
  `;

  const socialIconsStyles = css`
    display: flex;
    gap: 20px;
    align-items: center;

    ${breakpoints.mobile} {
      gap: 16px;
    }
  `;

  const socialIconStyles = css`
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #1f2937;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #374151;
      transform: translateY(-2px);
    }

    ${breakpoints.mobile} {
      width: 36px;
      height: 36px;
    }
  `;

  const scrollToTopStyles = css`
    position: fixed;
    bottom: 120px;
    right: 40px;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #4b5563;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

    &:hover {
      background: #6b7280;
      transform: translateY(-4px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
    }

    ${breakpoints.mobile} {
      bottom: 100px;
      right: 20px;
      width: 48px;
      height: 48px;
    }
  `;

  const tapToAskStyles = css`
    position: fixed;
    bottom: 40px;
    right: 40px;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 100;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);

    &:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
    }

    ${breakpoints.mobile} {
      bottom: 20px;
      right: 20px;
      width: 56px;
      height: 56px;
    }
  `;

  const tapTextStyles = css`
    font-size: 8px;
    color: white;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-top: 2px;
  `;

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <footer css={sectionStyles}>
        <div css={containerStyles}>
          <div css={columnsWrapperStyles}>
            {footerData.map((column, index) => (
              <div key={index} css={columnStyles}>
                <h3 css={columnTitleStyles}>{column.title}</h3>
                <div css={linkListStyles}>
                  {column.links.map((link, linkIndex) => (
                    <a key={linkIndex} css={linkStyles}>
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div css={bottomSectionStyles}>
            <div css={copyrightSectionStyles}>
              <span css={copyrightTextStyles}>© 2025 Daly College Indore</span>
              <div css={footerLinksStyles}>
                <a css={footerLinkStyles}>Privacy Policy</a>
                <a css={footerLinkStyles}>Terms of Use</a>
                <a css={footerLinkStyles}>Sitemap</a>
              </div>
            </div>

            <div css={socialIconsStyles}>
              <a css={socialIconStyles}>
                <Facebook size={20} color="white" />
              </a>
              <a css={socialIconStyles}>
                <Twitter size={20} color="white" />
              </a>
              <a css={socialIconStyles}>
                <Instagram size={20} color="white" />
              </a>
              <a css={socialIconStyles}>
                <Youtube size={20} color="white" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <button css={scrollToTopStyles} onClick={handleScrollToTop}>
        <ChevronUp size={24} color="white" />
      </button>

      <button css={tapToAskStyles}>
        <Mic size={24} color="white" />
        <span css={tapTextStyles}>TAP TO ASK</span>
      </button>
    </>
  );
};
export default Footer