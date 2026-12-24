import { basics, education, languages, skills, work } from "@/lib/cv.json";

const skillGroups = [
  { level: "Master", title: "Domino", className: "text-4xl md:text-5xl" },
  { level: "Advanced", title: "Manejo a diario", className: "text-2xl md:text-3xl" },
  { level: "Intermediate", title: "También uso", className: "text-lg text-base-content/70" },
];

const Profile = () => (
  <>
    <section className="py-16">
      <h2 className="sr-only">Sobre mí</h2>
      <p className="text-2xl leading-snug tracking-tight md:text-4xl">{basics.summary}</p>
    </section>

    <section className="py-16">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight">Experiencia</h2>
      <ol className="flex flex-col gap-12">
        {work.map((job) => (
          <li key={job.name} className="grid gap-4 md:grid-cols-[1fr_2fr]">
            <div className="flex items-start gap-3">
              <img src={job.logo} alt="" className="size-10 rounded-xl object-cover" />
              <div>
                <h3 className="font-semibold">
                  <a className="link link-hover" href={job.url}>
                    {job.name}
                  </a>
                </h3>
                <p className="text-base-content/70">
                  {job.startDate} a {job.endDate === "Actu." ? "hoy" : job.endDate}
                </p>
              </div>
            </div>
            <div>
              <p className="text-lg font-medium">{job.position}</p>
              <p className="mt-2 text-base-content/75">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section className="py-16">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight">Herramientas</h2>
      <div className="flex flex-col gap-8">
        {skillGroups.map((group) => (
          <div key={group.level}>
            <h3 className="mb-2 text-base-content/70">{group.title}</h3>
            <ul className={`flex flex-wrap gap-x-6 gap-y-1 font-medium tracking-tight ${group.className}`}>
              {skills
                .filter((skill) => skill.level === group.level)
                .map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="grid gap-10 py-16 md:grid-cols-2">
      <div>
        <h2 className="mb-4 text-3xl font-semibold tracking-tight">Educación</h2>
        {education.map((center) => (
          <div key={center.institution}>
            <h3 className="font-semibold">{center.institution}</h3>
            <p className="text-base-content/75">
              {center.studyType}, {center.area}. Desde {center.startDate}.
            </p>
          </div>
        ))}
      </div>
      <div>
        <h2 className="mb-4 text-3xl font-semibold tracking-tight">Idiomas</h2>
        <ul>
          {languages.map((item) => (
            <li key={item.language} className="text-base-content/75">
              <span className="font-semibold text-base-content">{item.language}</span>: {item.fluency}
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default Profile;
