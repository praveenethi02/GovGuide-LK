import AboutSection from "../components/AboutSection";
import Hero from "../components/Hero";
import HelpSection from "../components/HelpSection";
import ResourceHighlights from "../components/ResourceHighlights";
import ServiceDirectory from "../components/ServiceDirectory";

export default function Home() {
  return <main id="home"><Hero /><AboutSection /><ServiceDirectory /><ResourceHighlights /><HelpSection /></main>;
}
