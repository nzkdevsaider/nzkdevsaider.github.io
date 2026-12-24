import Draggable from "@/components/molecules/Draggable";
import { basics } from "@/lib/cv.json";

const tilts = [-4, 3, -2];

const Contact = () => (
  <footer className="flex flex-col items-center gap-10 py-32 text-center">
    <h2 className="reveal text-6xl font-semibold tracking-tighter md:text-9xl">Hablemos</h2>
    <ul className="flex flex-wrap justify-center gap-6">
      {basics.profiles.map((profile, index) => (
        <li key={profile.network}>
          <Draggable tilt={tilts[index % tilts.length]}>
            <a className="die-cut lift block px-6 py-3 text-xl font-semibold md:text-3xl" href={profile.url} draggable={false}>
              {profile.network}
            </a>
          </Draggable>
        </li>
      ))}
    </ul>
  </footer>
);

export default Contact;
