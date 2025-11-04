import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const MessageSection = () => {
  useGSAP(() => {
    const firstMsgSplit = SplitText.create(".first-message", {
      type: "words",
    });
    const secMsgSplit = SplitText.create(".second-message", {
      type: "words",
    });
    const paragraphSplit = SplitText.create(".message-content p", {
      type: "words, lines",
      linesClass: "paragraph-line",
    });

    // Reset initial states
    gsap.set(firstMsgSplit.words, {
      color: "rgba(250, 234, 222, 0.1)",
    });
    gsap.set(secMsgSplit.words, {
      color: "rgba(250, 234, 222, 0.1)",
    });
    gsap.set(paragraphSplit.words, {
      xPercent: -200,
      rotate: -5,
      opacity: 0,
    });

    gsap.to(firstMsgSplit.words, {
      color: "#faeade",
      ease: "power2.out",
      stagger: 0.5,
      scrollTrigger: {
        trigger: ".message-content",
        start: "top 80%",
        end: "30% center",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    gsap.to(secMsgSplit.words, {
      color: "#faeade",
      ease: "power2.out",
      stagger: 0.5,
      scrollTrigger: {
        trigger: ".second-message",
        start: "top 80%",
        end: "bottom center",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".msg-text-scroll",
        start: "top 80%",
        invalidateOnRefresh: true,
      },
    });
    revealTl.to(".msg-text-scroll", {
      duration: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.inOut",
    });

    const paragraphTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".message-content p",
        start: "top 80%",
        invalidateOnRefresh: true,
      },
    });
    paragraphTl.from(paragraphSplit.words, {
      xPercent: -200,
      rotate: -5,
      opacity: 0,
      ease: "back.out(1.7)",
      duration: 1.2,
      stagger: 0.02,
    });
  });

  return (
    <section className="message-content">
      <div className="container mx-auto flex-center py-28 relative">
        <div className="w-full h-full">
          <div className="msg-wrapper">
            <h1 className="first-message">Stir up your fearless past and</h1>

            <div
              style={{
                clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
              }}
              className="msg-text-scroll"
            >
              <div className="bg-light-brown md:pb-5 pb-3 px-5">
                <h2 className="text-red-brown">Fuel Up</h2>
              </div>
            </div>

            <h1 className="second-message">
              your future with every gulp of Perfect Protein
            </h1>
          </div>

          <div className="flex-center md:mt-20 mt-10">
            <div className="max-w-md px-10 flex-center overflow-hidden">
              <p>
                Rev up your rebel spirit and feed the adventure of life with
                SPYLT, where you’re one chug away from epic nostalgia and
                fearless fun.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
