import { css } from '@emotion/react';



import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FooterNav from '../components/FooterNav';
import FloatingButtons from '../components/FloatingButtons';
import AffiliationsSlider from '../components/AffiliationSlider';
import InfoSection from '../components/InfoSection';
import PublicationsSection from '../components/PublicationsSection';
import AnnouncementsSection from '../components/AnnouncementsSection';
import CampusInfrastructure from '../components/CampusInfrastructure';
import LatestNewsSection from '../components/LatestNewsSection';
import MomentsGallerySection from '../components/MomentsGallerySection';
import Footer from '../components/Footer';



// Main Component
const Home = () => {
    const containerStyles = css`
    margin:0;
    padding: 0;
    box-sizing: border-box;
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
  `;

    return (
        <div css={css`font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif`}>
            <div css={containerStyles}>
                <Header />
                <HeroSection />
                <FooterNav />
                <FloatingButtons />
            </div>
            <AffiliationsSlider/>
            <InfoSection />
            <PublicationsSection />
            <AnnouncementsSection/>
            <CampusInfrastructure/>
            <LatestNewsSection/>
            <MomentsGallerySection/>
            <Footer/>
        </div>
    );
};

export default Home;