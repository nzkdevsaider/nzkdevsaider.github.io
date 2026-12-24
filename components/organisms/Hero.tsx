import Draggable from "@/components/molecules/Draggable";
import LiquidShader from "@/components/molecules/LiquidShader";
import Sticker from "@/components/molecules/Sticker";
import { basics, work } from "@/lib/cv.json";

const Hero = () => {
  const currentJob = work[0];
  const linkedIn = basics.profiles.find((profile) => profile.network === "LinkedIn")!;
  const [firstName, ...lastName] = basics.name.split(" ");

  return (
    <header className="lid relative mt-3 flex min-h-[calc(100svh-1.5rem)] flex-col justify-center gap-10 p-6 md:p-14">
      <LiquidShader />
      <h1 aria-label={basics.name} className="relative z-10 flex flex-col items-start">
        <Draggable tilt={-3} order={1}>
          <span aria-hidden className="die-cut name-sticker">{firstName}</span>
        </Draggable>
        <Draggable tilt={2} order={2} className="ml-4 md:ml-20">
          <span aria-hidden className="die-cut name-sticker">{lastName.join(" ")}</span>
        </Draggable>
      </h1>

      <div className="relative z-10 flex flex-col items-start gap-6 md:max-w-[58%]">
        <p className="text-2xl font-medium leading-snug tracking-tight text-primary-content md:text-3xl">
          {basics.label} en{" "}
          <span className="whitespace-nowrap">
            <a className="company" href={currentJob.url}>
              <img src={currentJob.logo} alt="" />
              {currentJob.name}
            </a>
            ,
          </span>{" "}
          desde {basics.location.city}.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a className="die-cut action" href={linkedIn.url}>
            Escríbeme
          </a>
          <a className="link link-hover text-primary-content" href="#proyectos">
            Ver proyectos
          </a>
        </div>
      </div>

      <div className="relative h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[45%]">
        <Sticker
          src="/assets/sticker01.png"
          alt="Sticker de Octocat"
          tilt={11}
          order={3}
          className="absolute! right-0 top-0 w-3/5 md:right-[4%] md:top-[6%] md:w-3/4"
        />
        <Sticker
          src="/assets/sticker02.png"
          alt="Sticker de Darth Vader"
          tilt={-14}
          order={4}
          className="absolute! bottom-0 left-0 w-1/2 md:bottom-[4%] md:w-2/3"
        />
      </div>
    </header>
  );
};

export default Hero;
