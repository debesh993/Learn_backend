import CTA from "./components/CTA"
import Featurecard from "./components/FeatureCard"
import Features from "./components/Features"
import HeroSection from "./components/Hero"
import Navbar from "./components/Navbar"
import Pricing from "./components/Pricing"

const App = () => {
  return (
   <>
    <Navbar/>
    <HeroSection/>
    <Featurecard/>
    <Features/>
    <CTA/>
    <Pricing/>
   </>
  )
}

export default App