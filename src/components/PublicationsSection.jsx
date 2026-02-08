import { css } from '@emotion/react';



import {
   
    Newspaper,
    Download,
    BookOpen,
    ArrowUpRight,
} from 'lucide-react';

// Breakpoints
const breakpoints = {
    mobile: '@media (max-width: 768px)',
    tablet: '@media (min-width: 769px) and (max-width: 1024px)',
    laptop: '@media (min-width: 1025px)'
};


// Publications Section Component
const PublicationsSection = () => {
  const sectionStyles = css`
    width: 100%;
    max-width: 100vw;
    background: #0a0a0a;
    padding: 80px 20px;
    position: relative;
    overflow-x: hidden;
    box-sizing: border-box;

    /* Diagonal pattern background */
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: 
        repeating-linear-gradient(
          45deg,
          transparent,
          transparent 100px,
          rgba(255, 255, 255, 0.02) 100px,
          rgba(255, 255, 255, 0.02) 200px
        );
      pointer-events: none;
      z-index: 0;
    }

    ${breakpoints.tablet} {
      padding: 70px 20px;
    }

    ${breakpoints.mobile} {
      padding: 60px 16px;
    }
  `;

  const contentWrapperStyles = css`
    position: relative;
    z-index: 1;
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
    box-sizing: border-box;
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
    color: white;
    margin-bottom: 16px;
    letter-spacing: -1px;

    ${breakpoints.tablet} {
      font-size: 48px;
    }

    ${breakpoints.mobile} {
      font-size: 32px;
      letter-spacing: -0.5px;
    }
  `;

  const subtitleStyles = css`
    font-size: 18px;
    color: #9ca3af;
    font-weight: 400;
    letter-spacing: 0.5px;

    ${breakpoints.mobile} {
      font-size: 16px;
    }
  `;

  const cardsGridStyles = css`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    width: 100%;
    box-sizing: border-box;

    ${breakpoints.tablet} {
      grid-template-columns: 1fr;
      gap: 24px;
    }

    ${breakpoints.mobile} {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  `;

  const cardStyles = css`
    position: relative;
    height: 400px;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    width: 100%;
    box-sizing: border-box;

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
    }

    ${breakpoints.mobile} {
      height: 350px;
    }
  `;

  const cardImageStyles = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  `;

  const overlayStyles = css`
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
    pointer-events: none;
  `;

  const redOverlayStyles = css`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(220, 38, 38, 0.92);
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;

    ${cardStyles}:hover & {
      opacity: 1;
    }
  `;

  const arrowIconStyles = css`
    color: white;
    transition: transform 0.4s ease;

    ${cardStyles}:hover & {
      transform: rotate(45deg) scale(1.2);
    }
  `;

  const cardContentStyles = css`
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 40px 32px;
    z-index: 3;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    pointer-events: none;

    ${breakpoints.mobile} {
      padding: 32px 24px;
    }
  `;

  const cardIconStyles = css`
    width: 56px;
    height: 56px;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;

    ${breakpoints.mobile} {
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }
  `;

  const cardTitleStyles = css`
    font-size: 32px;
    font-weight: 700;
    color: white;
    line-height: 1.3;

    ${breakpoints.tablet} {
      font-size: 28px;
    }

    ${breakpoints.mobile} {
      font-size: 24px;
    }
  `;

  return (
    <section css={sectionStyles}>
      <div css={contentWrapperStyles}>
        <div css={headerStyles}>
          <h2 css={titleStyles}>Read. Discover. Connect.</h2>
          <p css={subtitleStyles}>Experience Daly College Through Our Publications.</p>
        </div>

        <div css={cardsGridStyles}>
          {/* Newsletter Card */}
          <div css={cardStyles}>
            <img 
              src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=800&fit=crop"
              alt="Newsletter"
              css={cardImageStyles}
            />
            <div css={overlayStyles}></div>
            <div css={redOverlayStyles}>
              <ArrowUpRight size={80} css={arrowIconStyles} strokeWidth={2.5} />
            </div>
            <div css={cardContentStyles}>
              <div css={cardIconStyles}>
                <Newspaper size={28} color="white" />
              </div>
              <h3 css={cardTitleStyles}>
                Read Our<br />Newsletter
              </h3>
            </div>
          </div>

          {/* Brochure Card */}
          <div css={cardStyles}>
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=800&fit=crop"
              alt="Brochure"
              css={cardImageStyles}
            />
            <div css={overlayStyles}></div>
            <div css={redOverlayStyles}>
              <ArrowUpRight size={80} css={arrowIconStyles} strokeWidth={2.5} />
            </div>
            <div css={cardContentStyles}>
              <div css={cardIconStyles}>
                <Download size={28} color="white" />
              </div>
              <h3 css={cardTitleStyles}>
                Download<br />Brochure
              </h3>
            </div>
          </div>

          {/* Magazine Card */}
          <div css={cardStyles}>
            <img 
              src="https://images.unsplash.com/photo-1558101215-255b7dec681b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Magazine"
              css={cardImageStyles}
            />
            <div css={overlayStyles}></div>
            <div css={redOverlayStyles}>
              <ArrowUpRight size={80} css={arrowIconStyles} strokeWidth={2.5} />
            </div>
            <div css={cardContentStyles}>
              <div css={cardIconStyles}>
                <BookOpen size={28} color="white" />
              </div>
              <h3 css={cardTitleStyles}>
                Explore DC<br />Magazine
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection