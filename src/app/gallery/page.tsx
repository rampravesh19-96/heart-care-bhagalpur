import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Local clinic-related image gallery for the Heart Care – Dr. Pranav Kumar owner demo website.",
  openGraph: {
    title: "Gallery | Heart Care – Dr. Pranav Kumar",
    description: "Temporary local gallery assets for the clinic demo website.",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Clinic photo gallery"
        intro="The demo uses locally stored clinic-related photos with calm presentation and clean cropping. These can be replaced with owner-approved originals."
      />
      <Section
        title="Photo references"
        intro="Images are intentionally simple and real-photo-first, avoiding generic medical illustrations."
      >
        <GalleryGrid />
      </Section>
    </>
  );
}
