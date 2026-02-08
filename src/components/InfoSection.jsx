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


// Info Section Component
const InfoSection = () => {
    const sectionStyles = css`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    width: 100%;
    min-height: 600px;

    ${breakpoints.tablet} {
      grid-template-columns: 1fr;
      min-height: auto;
    }

    ${breakpoints.mobile} {
      grid-template-columns: 1fr;
      min-height: auto;
    }
  `;

    const cardStyles = css`
    padding: 60px 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    text-align: center;
    position: relative;

    ${breakpoints.tablet} {
      padding: 50px 40px;
    }

    ${breakpoints.mobile} {
      padding: 40px 24px;
    }
  `;

    const leftCardStyles = css`
    ${cardStyles}
    background: #f5f5f0;
  `;

    const middleCardStyles = css`
    ${cardStyles}
    background: #e8e4d9;
  `;

    const rightCardStyles = css`
    ${cardStyles}
    background: #f5f5f0;
  `;

    const cardInnerStyles = css`
    background: white;
    border-radius: 16px;
    padding: 48px 40px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    ${breakpoints.tablet} {
      padding: 40px 32px;
      max-width: 600px;
    }

    ${breakpoints.mobile} {
      padding: 32px 24px;
      max-width: 100%;
    }
  `;

    const imageStyles = css`
    width: 200px;
    height: 160px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 32px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    ${breakpoints.mobile} {
      width: 180px;
      height: 140px;
      margin-bottom: 24px;
    }
  `;

    const founderImageStyles = css`
    width: 180px;
    height: 180px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: 32px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    ${breakpoints.mobile} {
      width: 160px;
      height: 160px;
      margin-bottom: 24px;
    }
  `;

    const titleStyles = css`
    font-size: 28px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 24px;
    letter-spacing: -0.5px;

    ${breakpoints.tablet} {
      font-size: 26px;
    }

    ${breakpoints.mobile} {
      font-size: 24px;
      margin-bottom: 20px;
    }
  `;

    const paragraphStyles = css`
    font-size: 15px;
    line-height: 1.8;
    color: #4b5563;
    margin-bottom: 20px;

    ${breakpoints.mobile} {
      font-size: 14px;
      line-height: 1.7;
      margin-bottom: 16px;
    }
  `;

    const statLabelStyles = css`
    font-size: 14px;
    color: #6b7280;
    margin-bottom: 8px;
    text-transform: capitalize;
    letter-spacing: 0.5px;

    ${breakpoints.mobile} {
      font-size: 13px;
    }
  `;

    const statValueStyles = css`
    font-size: 48px;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 40px;
    letter-spacing: -1px;

    ${breakpoints.tablet} {
      font-size: 44px;
      margin-bottom: 36px;
    }

    ${breakpoints.mobile} {
      font-size: 40px;
      margin-bottom: 32px;
    }
  `;

    const dividerStyles = css`
    width: 60px;
    height: 2px;
    background: #d1d5db;
    margin: 20px 0;

    ${breakpoints.mobile} {
      margin: 16px 0;
    }
  `;

    return (
        <section css={sectionStyles}>
            {/* About Daly College Card */}
            <div css={leftCardStyles}>
                <div css={cardInnerStyles}>
                    <img
                        src="https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop"
                        alt="Daly College Building"
                        css={imageStyles}
                    />
                    <h3 css={titleStyles}>About Daly College</h3>
                    <p css={paragraphStyles}>
                        The new building was inaugurated on November 14, 1885 by the Viceroy, Lord Dufferin. By 1891 the Holkars of Indore and the Scindias of Gwalior donated the two student houses.
                    </p>
                    <p css={paragraphStyles}>
                        In 1905 Sir Henry's Son, Sir Hugh Daly, was appointed Agent at Indore, to the position previously occupied by his father. He took great interest in Daly College which flourished as a Chiefs College The Holkars then donated 118 acres east of the old campus and various Chiefs contributed to build on the newly acquired land.
                    </p>
                </div>
            </div>

            {/* Stats Card */}
            <div css={middleCardStyles}>
                <div css={cardInnerStyles}>
                    <div css={statLabelStyles}>Founded in</div>
                    <div css={statValueStyles}>1870</div>
                    <div css={dividerStyles}></div>

                    <div css={statLabelStyles}>Campus Size</div>
                    <div css={statValueStyles}>119 Acres</div>
                    <div css={dividerStyles}></div>

                    <div css={statLabelStyles}>Student Strength</div>
                    <div css={statValueStyles}>2,000+</div>
                    <div css={dividerStyles}></div>

                    <div css={statLabelStyles}>student-teacher ratio</div>
                    <div css={statValueStyles}>30 : 1</div>
                </div>
            </div>

            {/* The Founder Card */}
            <div css={rightCardStyles}>
                <div css={cardInnerStyles}>
                    <img
                        src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop"
                        alt="Sir Henry Dermot Daly"
                        css={founderImageStyles}
                    />
                    <h3 css={titleStyles}>The Founder</h3>
                    <p css={paragraphStyles}>
                        Sir Henry Dermot Daly was born at Kirkee, near Poona, on 25th October 1823. His father, Francis Dermot Daly, was a soldier and served in British Indian from 1821 in the 4th Light Dragoons.
                    </p>
                    <p css={paragraphStyles}>
                        Sir Daly was a keen student of history and delved into the history of the States of Malwa region. His cheerful and pleasant disposition won him the friendship and confidence of the Chiefs of Malwa States. In 1870, he took up the appointment of Agent to the Governor General which he held until he left India eleven years later.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default InfoSection