import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useMediaQuery } from "react-responsive";

const HeroSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useGSAP(() => {
    // Create SplitText first
    const titleSplit = SplitText.create(".hero-title", {
      type: "chars",
    });

    // Set initial states
    gsap.set(".hero-content", {
      opacity: 0,
      y: 20,
    });
    
    // Set initial states for title chars
    if (titleSplit.chars && titleSplit.chars.length > 0) {
      gsap.set(titleSplit.chars, {
        xPercent: -150,
        rotate: -15,
        opacity: 0,
      });
    }
    
    gsap.set(".hero-text-scroll", {
      clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
    });

    // Start animation timeline
    const tl = gsap.timeline({
      delay: 1,
    });

    tl.to(".hero-content", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
      duration: 0.8,
    });

    // Animate title chars
    if (titleSplit.chars && titleSplit.chars.length > 0) {
      tl.to(
        titleSplit.chars,
        {
          xPercent: 0,
          rotate: 0,
          opacity: 1,
          stagger: 0.03,
          ease: "back.out(1.5)",
          duration: 1,
        },
        "-=0.3"
      );
    }

    tl.to(
      ".hero-text-scroll",
      {
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.out",
      },
      "-=0.5"
    );

    // Reset hero container initial state
    gsap.set(".hero-container", {
      rotate: 0,
      scale: 1,
      yPercent: 0,
    });

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    heroTl.to(".hero-container", {
      rotate: -5,
      scale: 0.95,
      yPercent: 25,
      ease: "power2.inOut",
    });
  });

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        {isTablet ? (
          <>
            {isMobile && (
              <img
                src="/images/hero-bg.png"
                className="absolute bottom-40 size-full object-cover"
              />
            )}
            <img
              src="/images/hero-img.png"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto"
            />
          </>
        ) : (
          <video
            src="/videos/hero-bg.mp4"
            autoPlay
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="hero-content">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freaking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Protein + Caffine </h1>
            </div>
          </div>
          

          <h2>
            Live life to the fullest with SPYLT: Shatter boredom and embrace
            your inner kid with every deliciously smooth chug.
          </h2>

          <div className="hero-button">
            <p>Chug a SPYLT</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
