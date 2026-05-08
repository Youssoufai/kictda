import Hero from "./components/hero";
import Stats from "./components/stats";
import Featured from "./components/featured";
import LeadershipVision from "./components/leadership-vision";
import News from "./components/news";
import Partner from "./components/partner";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Featured />
      <LeadershipVision />
      <News />
      <Partner />
    </>
  );
}