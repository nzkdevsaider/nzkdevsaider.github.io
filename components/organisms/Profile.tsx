import Draggable from "@/components/molecules/Draggable";
import LiquidShader from "@/components/molecules/LiquidShader";
import { basics, education, languages, skills, work } from "@/lib/cv.json";

const skillGroups = [
  { level: "Master", title: "Domino", size: "text-2xl md:text-5xl" },
  { level: "Advanced", title: "Manejo a diario", size: "text-xl md:text-3xl" },
  { level: "Intermediate", title: "También uso", size: "text-base md:text-lg" },
];

const tilts = [-5, 3, -2, 6, -4, 2, 5, -3];

const Profile = () => (
  <>
    <section className="py-24">
      <h2 className="sr-only">Sobre mí</h2>
      <blockquote className="quote fill-track max-w-4xl text-3xl font-medium leading-tight tracking-tight md:text-5xl">
        <p>
          <span className="scroll-fill">{basics.summary}</span>
        </p>
      </blockquote>
    </section>

    <section className="py-24">
      <h2 className="mb-10 text-4xl font-semibold tracking-tighter md:text-6xl">Experiencia</h2>
      <ol className="flex flex-col gap-16">
        {work.map((job, index) => (
          <li key={job.name} className="reveal grid items-start gap-6 md:grid-cols-[14rem_1fr]">
            <Draggable tilt={tilts[index]} className="justify-self-start">
              <span className="die-cut block p-3">
                <img src={job.logo} alt="" draggable={false} className="size-24 rounded-xl object-cover" />
              </span>
            </Draggable>
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                <a className="link link-hover" href={job.url}>
                  {job.name}
                </a>
              </h3>
              <p className="mt-1 text-lg">
                {job.position}, {job.startDate} a {job.endDate === "Actu." ? "hoy" : job.endDate}
              </p>
              <p className="mt-3 text-base-content/80">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="lid relative p-6 py-14 md:p-14">
      <LiquidShader />
      <h2 className="relative mb-10 text-4xl font-semibold tracking-tighter text-primary-content md:text-6xl">Herramientas</h2>
      <div className="relative flex flex-col gap-12">
        {skillGroups.map((group) => (
          <div key={group.level}>
            <h3 className="mb-4 text-lg text-primary-content">{group.title}</h3>
            <ul className="flex flex-wrap items-center gap-3 md:gap-5">
              {skills
                .filter((skill) => skill.level === group.level)
                .map((skill, index) => (
                  <li key={skill.name} className="reveal">
                    <Draggable tilt={tilts[index % tilts.length]}>
                      <span className={`die-cut block px-4 py-2 font-semibold tracking-tight ${group.size}`}>
                        {skill.name}
                      </span>
                    </Draggable>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="grid gap-12 py-24 md:grid-cols-2">
      <div>
        <h2 className="mb-6 text-4xl font-semibold tracking-tighter">Educación</h2>
        {education.map((center) => (
          <div key={center.institution}>
            <h3 className="text-xl font-semibold">{center.institution}</h3>
            <p className="mt-1 text-base-content/80">
              {center.studyType}, {center.area}. Desde {center.startDate}.
            </p>
          </div>
        ))}
      </div>
      <div>
        <h2 className="mb-6 text-4xl font-semibold tracking-tighter">Idiomas</h2>
        <ul className="flex flex-col gap-2">
          {languages.map((item) => (
            <li key={item.language} className="text-base-content/80">
              <span className="text-xl font-semibold text-base-content">{item.language}</span>, {item.fluency}
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default Profile;
