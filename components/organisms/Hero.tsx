import Sticker from "@/components/molecules/Sticker";
import { basics, work } from "@/lib/cv.json";

const Hero = () => {
  const currentJob = work[0];
  const linkedIn = basics.profiles.find((profile) => profile.network === "LinkedIn")!;

  return (
    <header className="grid min-h-[85svh] content-center gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-center">
      <div className="flex min-w-0 flex-col items-start gap-6">
        <h1 className="max-w-full text-[min(3.75rem,17vw)] font-semibold leading-[0.95] tracking-tighter wrap-anywhere md:text-7xl lg:text-8xl">
          {basics.name}
        </h1>
        <p className="max-w-md text-xl text-base-content/75">
          {basics.label} en{" "}
          <a className="link link-hover font-medium text-base-content" href={currentJob.url}>
            {currentJob.name}
          </a>
          . Hago aplicaciones web desde {basics.location.city}.
        </p>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-primary" href={linkedIn.url}>
            Escríbeme
          </a>
          <a className="btn btn-ghost" href="#proyectos">
            Ver proyectos
          </a>
        </div>
      </div>
      <div className="relative mx-auto h-80 w-full max-w-sm md:h-112">
        <Sticker
          src="/assets/sticker01.png"
          alt="Sticker de Octocat"
          rotation={9}
          className="absolute! right-0 top-0 w-3/4"
        />
        <Sticker
          src="/assets/sticker02.png"
          alt="Sticker de Darth Vader"
          rotation={-13}
          className="absolute! bottom-0 left-0 w-2/3"
        />
      </div>
    </header>
  );
};

export default Hero;
