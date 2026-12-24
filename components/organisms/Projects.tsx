import { projects } from "@/lib/cv.json";

const tilts = ["md:-rotate-2", "md:rotate-1 md:mt-12", "md:-rotate-1 md:mt-4"];

const Projects = () => (
  <>
    <section id="proyectos" className="py-24">
      <h2 className="reveal mb-10 text-4xl font-semibold tracking-tighter md:text-6xl">
        Ukiyo, mi tema para VS Code
      </h2>
      <a href="https://marketplace.visualstudio.com/items?itemName=nzkdevsaider.ukiyo-themes" className="reveal die-cut lift block -rotate-1 p-3">
        <img
          src="https://raw.githubusercontent.com/nzkdevsaider/vscode-ukiyo-themes/main/assets/banner.jpg"
          alt="Vista del tema Ukiyo para Visual Studio Code"
          className="w-full rounded-xl"
          loading="lazy"
        />
        <span className="block px-2 pt-3 font-medium">Descargar el tema</span>
      </a>
    </section>

    <section className="py-24">
      <h2 className="reveal mb-10 text-4xl font-semibold tracking-tighter md:text-6xl">Más proyectos</h2>
      <ul className="grid gap-8 md:grid-cols-3 md:items-start">
        {projects.map((project, index) => (
          <li key={project.name} className={`reveal ${tilts[index % tilts.length]}`}>
            <a href={project.url} className="die-cut lift flex min-h-64 flex-col gap-4 p-6">
              <span className="text-2xl font-semibold leading-tight tracking-tight">{project.name}</span>
              <span className="text-base-content/80">{project.description}</span>
              <span className="mt-auto flex flex-wrap gap-2">
                {project.highlights.map((highlight) => (
                  <span key={highlight} className="rounded-full bg-base-200 px-3 py-1 text-sm font-medium">
                    {highlight}
                  </span>
                ))}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default Projects;
