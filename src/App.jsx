import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";
import MessageSection from "./sections/MessageSection";
import FlavorSection from "./sections/FlavorSection";
import { useGSAP } from "@gsap/react";
import NutritionSection from "./sections/NutritionSection";
import BenefitSection from "./sections/BenefitSection";
import TestimonialSection from "./sections/TestimonialSection";
import FooterSection from "./sections/FooterSection";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const App = () => {
  const smootherRef = useRef(null);

  useEffect(() => {
    // Reset scroll position to top on page load/refresh
    window.scrollTo(0, 0);
    
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      if (document.getElementById("smooth-content")) {
        document.getElementById("smooth-content").scrollTop = 0;
      }
      if (smootherRef.current) {
        smootherRef.current.scrollTop(0);
      }
    }, 50);
    
    return () => clearTimeout(timer);
  }, []);

  useGSAP(() => {
    // Kill existing ScrollSmoother if it exists (only on re-render)
    if (smootherRef.current) {
      smootherRef.current.kill();
    }
    
    // Reset scroll position
    window.scrollTo(0, 0);
    
    // Create ScrollSmoother first
    smootherRef.current = ScrollSmoother.create({
      smooth: 3,
      effects: true,
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
    });
    
    // Ensure scroll is at top
    if (smootherRef.current) {
      smootherRef.current.scrollTop(0);
    }
    
    // Refresh ScrollTrigger after everything is ready
    // Use multiple requestAnimationFrame to ensure DOM and all components are ready
    const refreshTriggers = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      });
    };
    
    // Initial refresh
    refreshTriggers();
    
    // Also refresh after a short delay to catch any late-loading components
    setTimeout(refreshTriggers, 300);
  }, []);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (smootherRef.current) {
        smootherRef.current.kill();
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  useEffect(() => {
    // Refresh on window resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <main>
      <NavBar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <MessageSection />
          <FlavorSection />
          <NutritionSection />

          <div>
            <BenefitSection />
            <TestimonialSection />
          </div>

          <FooterSection />
        </div>
      </div>
    </main>
  );
};

export default App;
