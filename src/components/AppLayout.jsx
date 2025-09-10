import Footer from "./footer";
import Header from "./header";
import HeroSection from "./hero-section";
import { LatestWork } from "./latest-work";
import Services from "./services";
import Testimonial from "./testimonial";

const AppLayout = () => (
  <>
    <Header />
    <HeroSection />
    <Services />
    <LatestWork />
    <Testimonial />
    <Footer />
  </>
);

export default AppLayout;
