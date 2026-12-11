import Image from "next/image";
import moveImage from "@/assets/step-unloading.jpg";

export function HeroImage() {
  return (
    <div className="hero-photo absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <Image
        src={moveImage}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  );
}
