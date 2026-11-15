import dynamic from 'next/dynamic';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSlider from '@/components/home/HeroSlider';
import HeroPromoBanners from '@/components/home/HeroPromoBanners';
import AgeCategories from '@/components/home/AgeCategories';
import TopSellingProducts from '@/components/home/TopSellingProducts';

// Dynamically imported below-the-fold components for bundle optimization
const FlatFiftyOfferProducts = dynamic(() => import('@/components/home/FlatFiftyOfferProducts'));
const ShopByCategory = dynamic(() => import('@/components/home/ShopByCategory'));
const ExclusiveToys = dynamic(() => import('@/components/home/ExclusiveToys'));
const AboutUsBanner = dynamic(() => import('@/components/home/AboutUsBanner'));
const DevelopChildSkills = dynamic(() => import('@/components/home/DevelopChildSkills'));
const NewlyArrivedProducts = dynamic(() => import('@/components/home/NewlyArrivedProducts'));
const ShopCraftSupplies = dynamic(() => import('@/components/home/ShopCraftSupplies'));
const ShopBooksByAge = dynamic(() => import('@/components/home/ShopBooksByAge'));
const ShopBooksByType = dynamic(() => import('@/components/home/ShopBooksByType'));
const TrustBadges = dynamic(() => import('@/components/home/TrustBadges'));

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Phase 2 Completed Header */}
      <Header />

      <main className="flex-1">
        {/* Phase 3 Hero Banner / Slider */}
        <HeroSlider />

        {/* 3-Card Promo Banner Section (New Arrivals, Family Game, Items shown on Reels/Shorts) */}
        <HeroPromoBanners />

        {/* Phase 3 Age Categories Section */}
        <AgeCategories />

        {/* Phase 4 Homepage Top Selling Toys Product Carousel Section */}
        <TopSellingProducts />

        {/* Phase 5 Homepage Flat 50% Offer at just Rs.199 Product Carousel Section */}
        <div className="cv-auto">
          <FlatFiftyOfferProducts />
        </div>

        {/* Phase 6 Homepage Shop By Category Banner Grid Section */}
        <div className="cv-auto">
          <ShopByCategory />
        </div>

        {/* Phase 7 Homepage Exclusive Toys Product Carousel Section */}
        <div className="cv-auto">
          <ExclusiveToys />
        </div>

        {/* Phase 8 Homepage Promotional Banner Section ("Let's get to know each other") */}
        <div className="cv-auto">
          <AboutUsBanner />
        </div>

        {/* Phase 9 Homepage Develop Your Child Skills Category Grid Section */}
        <div className="cv-auto">
          <DevelopChildSkills />
        </div>

        {/* Phase 10 Homepage Newly Arrived Product Carousel Section */}
        <div className="cv-auto">
          <NewlyArrivedProducts />
        </div>

        {/* Phase 10A Homepage Shop Craft Supplies Category Banner Section */}
        <div className="cv-auto">
          <ShopCraftSupplies />
        </div>

        {/* Phase 11 Homepage Shop Books by Age Category Section */}
        <div className="cv-auto">
          <ShopBooksByAge />
        </div>

        {/* Phase 12 Homepage Shop Books by Type Category Section */}
        <div className="cv-auto">
          <ShopBooksByType />
        </div>

        {/* Phase 14 Homepage Trust Badges / Feature Icons Block */}
        <div className="cv-auto">
          <TrustBadges />
        </div>
      </main>

      {/* Phase 1 Completed Footer */}
      <Footer />
    </div>
  );
}











