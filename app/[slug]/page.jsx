
import { notFound } from "next/navigation";
import { businesses, commons } from "../../data/business";
import HomePage from "@/components/Homepage/homepage";
import Services from "@/components/Services/services";
import Gallery from "@/components/Gallary/gallary";
import About from "@/components/About/about";
import Testimonials from "@/components/Testimonials/testimonial";
import BookNow from "@/components/BookNow/bookNow";
import Footer from "@/components/Footer/footer";

export function generateStaticParams() {
  return Object.keys(businesses).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const business = businesses[slug];

  if (!business) {
    return {};
  }

  return {
    title: commons.seo.title,
    description: commons.seo.description,
  };
}

export default async function TherapyPage({ params }) {
  const { slug } = await params;

  const business = businesses[slug];

  if (!business) {
    notFound();
  }

  return (
    <div className="site">

      <main>
        <HomePage business={business}/>
        <Services/>
        <About business={business}/>
        <Testimonials/>
        <Gallery/>
        <BookNow/>

      </main>
      <Footer business={business}/>
    </div>
  );
}
