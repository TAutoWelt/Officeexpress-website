import { AboutPreview } from "@/components/home/AboutPreview";
import { BrandShowcase } from "@/components/home/BrandShowcase";
import { BusinessBenefits } from "@/components/home/BusinessBenefits";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ContactBand } from "@/components/home/ContactBand";
import { FeaturedCatalogs } from "@/components/home/FeaturedCatalogs";
import { Hero } from "@/components/home/Hero";
import { Promotions } from "@/components/home/Promotions";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCatalogs />
      <CategoryGrid />
      <BusinessBenefits />
      <Promotions />
      <BrandShowcase />
      <AboutPreview />
      <ContactBand />
    </>
  );
}
