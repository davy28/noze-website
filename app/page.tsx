import BarBuilder from "@/components/BarBuilder";
import Refills from "@/components/Refills";
import { Business, Gallery, Scents } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <BarBuilder />
      <Refills />
      <Scents />
      <Gallery />
      <Business />
    </>
  );
}
