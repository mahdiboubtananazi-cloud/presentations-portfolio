import { setRequestLocale } from "next-intl/server";
import {
  Hero,
  Features,
  Presentations,
  Process,
  Testimonials,
  Pricing,
  Contact,
} from "@/features";
import { NoiseBackground } from "@/components";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <NoiseBackground />
      <Hero />
      <Features />
      <Presentations />
      <Process />
      <Testimonials />
      <Pricing />
      <Contact />
    </main>
  );
}
