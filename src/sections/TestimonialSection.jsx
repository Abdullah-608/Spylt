import { useRef } from "react";
import { cards } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TestimonialSection = () => {
  const vdRef = useRef([]);

  useGSAP(() => {
    // Reset initial states
    gsap.set(".testimonials-section", {
      marginTop: "-140vh",
    });
    gsap.set(".testimonials-section .first-title", {
      xPercent: 0,
      rotate: 0,
    });
    gsap.set(".testimonials-section .sec-title", {
      xPercent: 0,
      rotate: 0,
    });
    gsap.set(".testimonials-section .third-title", {
      xPercent: 0,
      rotate: 0,
    });
    gsap.set(".vd-card", {
      xPercent: 200,
      rotate: 25,
      opacity: 0,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "top bottom",
        end: "200% top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl.to(".testimonials-section .first-title", {
      xPercent: -60,
      rotate: -5,
    })
      .to(
        ".testimonials-section .sec-title",
        {
          xPercent: -20,
          rotate: 3,
        },
        "<"
      )
      .to(
        ".testimonials-section .third-title",
        {
          xPercent: 45,
          rotate: -3,
        },
        "<"
      );

    const pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".testimonials-section",
        start: "10% top",
        end: "200% top",
        scrub: 1.5,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    pinTl.from(".vd-card", {
      xPercent: 200,
      rotate: 25,
      opacity: 0,
      stagger: 0.25,
      ease: "back.out(1.7)",
    });
  });

  const handlePlay = (index) => {
    const video = vdRef.current[index];
    video.play();
  };

  const handlePause = (index) => {
    const video = vdRef.current[index];
    video.pause();
  };

  return (
    <section className="testimonials-section">
      <div className="absolute size-full flex flex-col items-center pt-[5vw]">
        <h1 className="text-black first-title">What's</h1>
        <h1 className="text-light-brown sec-title">Everyone</h1>
        <h1 className="text-black third-title">Talking</h1>
      </div>

      <div className="pin-box">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation} ${card.rotation}`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
