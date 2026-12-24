import { projects } from "@/lib/cv.json";

const Projects = () => (
  <>
    <section id="proyectos" className="flex flex-col gap-6 py-16">
      <h2 className="text-3xl font-semibold tracking-tight">Ukiyo, mi tema para VS Code</h2>
      <a href="https://github.com/nzkdevsaider/vscode-ukiyo-themes" className="group flex flex-col gap-3">
        <img
          src="https://raw.githubusercontent.com/nzkdevsaider/vscode-ukiyo-themes/main/assets/banner.jpg"
          alt="Vista del tema Ukiyo para Visual Studio Code"
          className="w-full rounded-2xl transition-transform duration-500 group-hover:scale-[1.01] motion-reduce:transform-none"
          loading="lazy"
        />
        <span className="link link-hover text-base-content/75">Descargar el tema</span>
      </a>
    </section>

    <section className="py-16">
      <h2 className="mb-6 text-3xl font-semibold tracking-tight">Más proyectos</h2>
      <ul className="flex flex-col">
        {projects.map((project) => (
          <li key={project.name}>
            <a
              href={project.url}
              className="-mx-4 grid gap-2 rounded-2xl px-4 py-5 transition-colors hover:bg-base-200 md:grid-cols-[1fr_2fr]"
            >
              <span className="text-xl font-medium">{project.name}</span>
              <span className="text-base-content/70">{project.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default Projects;
