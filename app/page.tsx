import HeroSection from '@/sections/HeroSection';
import PackagesSection from '@/sections/PackagesSection';
import BenefitsSection from '@/sections/BenefitsSection';
import ReviewsSection from '@/sections/ReviewsSection';
import FAQSection from '@/sections/FAQSection';
import BookingFormSection from '@/sections/BookingFormSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Travel Packages Section */}
      <PackagesSection />

      {/* Benefits Section */}
      <BenefitsSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Booking Form Section */}
      <BookingFormSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
