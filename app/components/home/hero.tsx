
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative flex h-[calc(100vh-56px)] min-h-[420px] max-h-[760px] w-full overflow-hidden bg-[#e8e8e6] lg:h-auto lg:min-h-0 lg:max-h-[calc(100vh-56px)] lg:overflow-visible">

      {/* Hero content */}
      <div className="absolute left-[5%] top-[58%] z-10 -translate-y-1/2 sm:left-[8%] sm:top-1/2 md:left-[10%] lg:top-[60%] lg:left-[5%] lg:translate-y-0">
        <h1 className="max-w-[280px] font-Jacques text-3xl leading-tight text-black sm:max-w-[360px] sm:text-4xl md:max-w-[440px] md:text-5xl lg:max-w-none lg:text-5xl">
          Check Out Our
          <br />
          New Arrivals
        </h1>

        <Link
          href="/new-arrivals"
          className="mt-5 flex h-10 w-fit min-w-28 items-center justify-center rounded-md bg-black px-6 font-Itim text-lg text-white transition-colors duration-300 hover:bg-[#9c7474] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:mt-8 md:h-12 md:min-w-32 md:text-xl lg:mt-2"
        >
          Shop
        </Link>
      </div>

      {/* Hero image */}
      <div className="relative ml-auto h-full w-[75%] sm:w-[70%] md:w-[68%] lg:h-auto lg:w-auto">
        <Image
          src="/home_hero.jpg"
          alt="Explore the latest fashion arrivals at LUMINE"
          width={1200}
          height={530}
          priority
          sizes="(max-width: 640px) 75vw, (max-width: 1024px) 70vw, 100vw"
          className="h-full w-full object-cover lg:h-[530px] lg:w-auto"
        />
      </div>
    </section>
  );
};

export default Hero;
