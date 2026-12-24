import { basics } from "@/lib/cv.json";

const Contact = () => (
  <footer className="flex flex-col items-start gap-6 py-24">
    <h2 className="text-5xl font-semibold tracking-tighter md:text-7xl">Hablemos</h2>
    <ul className="flex flex-wrap gap-6 text-xl md:text-3xl">
      {basics.profiles.map((profile) => (
        <li key={profile.network}>
          <a className="link link-hover" href={profile.url}>
            {profile.network}
          </a>
        </li>
      ))}
    </ul>
  </footer>
);

export default Contact;
