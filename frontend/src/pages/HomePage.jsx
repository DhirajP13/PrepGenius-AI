import CTASection from "../components/Home/CTASection";
import FeaturesSection from "../components/Home/FeatureSection";
import HeroSection from "../components/Home/HeroSection";
import HowItWorks from "../components/Home/HowItWorks";
import WhyPrepGenius from "../components/Home/WhyPrepGenius";

function HomePage(){
    return(
        <>
        <HeroSection/>
        <FeaturesSection/>
        <WhyPrepGenius/>
        <HowItWorks/>
        <CTASection/>
        </>
    );
}

export default HomePage;