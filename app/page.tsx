import Contact from "@/components/organisms/Contact";
import Hero from "@/components/organisms/Hero";
import Profile from "@/components/organisms/Profile";
import Projects from "@/components/organisms/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <Profile />
      </main>
      <Contact />
    </>
  );
}
