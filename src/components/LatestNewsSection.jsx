import { css, keyframes } from '@emotion/react';



import { useState, useRef } from 'react';
import sara from "../assets/sara.png";
import {ArrowUpRight} from 'lucide-react';
import Carousel from './Carousel';



// Latest News Section
const LatestNewsSection = () => {
  const carouselRef = useRef(null);

  const newsItems = [
    {
      id: 1,
      title: "Hear Girl Saara Lunawat oxford for law",
      description: "Daly College Proudly Announces a extra ordinary Achievements... ",
      image_url: sara,
      date: "25 JAN 2025"
    },
    {
      id: 2,
      title: "Hear Girl Saara Lunawat oxford for law",
      description: "Daly College Proudly Announces a extra ordinary Achievements... ",
      image_url: sara,
      date: "25 JAN 2025"
    },
    {
      id: 3,
      title: "Hear Girl Saara Lunawat oxford for law",
      description: "Daly College Proudly Announces a extra ordinary Achievements... ",
      image_url: sara,
      date: "25 JAN 2025"
    },
    {
      id: 4,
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


  return (
    <Carousel
      title="Latest News"
      categories={[]}
      desc="Discover the latest stories, achievements, and happenings from Daly College."
      prevClick={scrollCarousel}
      nextClick={scrollCarousel}
      cta="View All News"
      carouselRef={carouselRef}
    >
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
                <ArrowUpRight size={24} color="#374151" />
              </div>
            </div>
          </div>

        </div>
      ))}
    </Carousel>

  );
};

export default LatestNewsSection