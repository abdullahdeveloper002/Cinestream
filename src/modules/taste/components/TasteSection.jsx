import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { TASTE_COPY, TASTE_ITEMS, TASTE_START_INDEX } from "../data/tasteItems";
import { CoverflowCarousel } from "./CoverflowCarousel";

export function TasteSection() {
  return (
    <section id="taste" className="section-y relative overflow-hidden">
      <div className="container-page">
        <SectionHeading title={TASTE_COPY.title} subtitle={TASTE_COPY.subtitle} />
      </div>
      <div className="mt-10 md:mt-14">
        <CoverflowCarousel items={TASTE_ITEMS} initialIndex={TASTE_START_INDEX} />
      </div>
    </section>
  );
}
