import { HeroContent } from "./HeroContent";
import { HeroImage } from "./HeroImage";

export function Hero() {
  return (
    <section
      id="home"
      className="hero-reference relative isolate overflow-hidden"
    >
      <HeroImage />
      <div className="hero-content-wrap relative z-10 mx-auto flex min-h-[545px] max-w-[1320px] items-center px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="hero-copy max-w-[650px]">
          <HeroContent />
        </div>
      </div>
    </section>
  );
}
