import Footer from "../components/Footer";
import BeyondHackathon from "../components/NewHomePage/BeyondHackathon";
import DevelopAi from "../components/NewHomePage/DevelopAi";
import Header from "../components/NewHomePage/Header";
import Hero from "../components/NewHomePage/Hero";
import ImageCarousel from "../components/NewHomePage/ImageCarousel";
import InfoSession from "../components/NewHomePage/InfoSession";
import Partner from "../components/NewHomePage/Partner";
import SubNavContainer from "../components/NewHomePage/SubNavContainer";

function HomepageNew() {
  return (
    <div>
      <Header />
      <Hero />
      <InfoSession />
      <Partner />
      <ImageCarousel />
      <SubNavContainer />
      <BeyondHackathon />
      <DevelopAi />
      <Footer />
    </div>
  );
}

export default HomepageNew;
