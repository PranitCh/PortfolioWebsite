import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import GithubProjects from "@/components/GithubProjects";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Skills/>
      <Timeline/>
      <GithubProjects/>
    </main>
  );
}