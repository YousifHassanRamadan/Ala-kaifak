import Image from "next/image";

export function HeroImage() {
  return (
    <div className="hero-photo absolute inset-0 -z-10 overflow-hidden">
      <Image
        src="/images/gemini-professional-sofa-team.jpg"
        alt="Professional moving team carrying a sofa in a premium apartment"
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  );
}
