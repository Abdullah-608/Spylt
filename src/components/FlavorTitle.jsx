import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const FlavorTitle = () => {
  useGSAP(() => {
    const firstTextSplit = SplitText.create(".first-text-split h1", {
      type: "chars",
    });
    const secondTextSplit = SplitText.create(".second-text-split h1", {
      type: "chars",
    });

    // Reset initial states
    gsap.set(firstTextSplit.chars, {
      xPercent: 150,
      rotate: 12,
      opacity: 0,
    });
    gsap.set(secondTextSplit.chars, {
      xPercent: -150,
      rotate: -12,
      opacity: 0,
    });

    const firstTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 80%",
        invalidateOnRefresh: true,
      },
    });

    firstTl.to(firstTextSplit.chars, {
      xPercent: 0,
      rotate: 0,
      opacity: 1,
      stagger: 0.025,
      ease: "elastic.out(1, 0.6)",
      duration: 1.2,
    });

    const textScrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 80%",
        invalidateOnRefresh: true,
      },
    });

    textScrollTl.to(".flavor-text-scroll", {
      duration: 1.2,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    });

    const secondTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 80%",
        invalidateOnRefresh: true,
      },
    });

    secondTl.to(secondTextSplit.chars, {
      xPercent: 0,
      rotate: 0,
      opacity: 1,
      stagger: 0.025,
      ease: "elastic.out(1, 0.6)",
      duration: 1.2,
    });
  }, []);

  return (
    <div className="general-title col-center h-full 2xl:gap-32 xl:gap-24 gap-16">
      <div className="overflow-hidden 2xl:py-0 py-3 first-text-split">
        <h1>We have 6</h1>
      </div>

      <div
        style={{
          clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
        }}
        className="flavor-text-scroll"
      >
        <div className="bg-mid-brown pb-5 2xl:pt-0 pt-3 2xl:px-5 px-3">
          <h2 className="text-milk">freaking</h2>
        </div>
      </div>

      <div className="overflow-hidden 2xl:py-0 py-3 second-text-split">
        <h1>delicious flavors</h1>
      </div>
    </div>
  );
};

export default FlavorTitle;
