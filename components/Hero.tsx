import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

export type HeroRef = {
  linkRef: string;
  refTitle: string;
};

export type HeroImage = {
  src: string;
  alt: string;
  className?: string;
};

type heroProps = {
  title: string;
  description: string;
  anchor: HeroRef;
  image: HeroImage;
};

export function Hero({ title, description, anchor, image }: heroProps) {
  return (
    <section id="inicio" className="relative">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt={image.alt}
          className={` w-full h-[52vh] md:h-[64vh] object-cover ${image.className} rounded`}
          fill
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[52vh] md:h-[64vh] flex items-end">
        <div className="pb-10 text-white">
          <h1 className="headline text-4xl md:text-6xl font-extrabold">
            {title}
          </h1>
          <p className="mt-3 text-lg md:text-xl max-w-2xl">{description}</p>
          <Link href={anchor.linkRef} className="">
            <Button
              className="
    mt-6 flex items-center justify-center 
    px-5 py-3 rounded text-white font-semibold
    bg-gradient-to-r from-yellow-500 via-blue-400 to-red-500 btn cursor-pointer hover:scale-105
  "
            >
              <p className="mx-auto text-center block  w-[15.9ch] typing">
                {anchor.refTitle}
              </p>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
