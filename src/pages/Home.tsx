import Hero from "../components/Hero";
import QuickNav from "../components/QuickNav";
import FLSmidth from "../assets/FLSmidth.png";
import CalloutHero from "../components/CalloutHero";
import ProductsCall from "../components/ProductsCall";
import Snapshot from "../components/Snapshot";
import MegaProjectsGallery from "../components/MegaProjects";
import QualityProcess from "../components/QualityProcess";
import CompanyMilestone from "../components/CompanyMilestone";

const Home = () => {
  return (
    <div className="">
      <section className="w-full bg-stone-500 py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <h2 className="text-sm md:text-lg font-bold text-gray-50 tracking-wide">
            The Fastest Growing Cement Company in Bangladesh.
          </h2>
          <div className="flex items-center space-x-2">
            <p className="text-xs md:text-sm text-gray-300">
              Technology Partner
            </p>
            <img src={FLSmidth} alt="FLSmidth Logo" className="h-6 md:h-8" />
          </div>
        </div>
      </section>

      {/* Hero Slider */}
      <Hero />

      {/* Quick Navigation */}
      <QuickNav />

      {/* Callout Hero */}
      <CalloutHero />

      {/* Products Call */}
      <ProductsCall />

      {/* Snapshot */}
      <Snapshot />
      <MegaProjectsGallery />
      <QualityProcess />
      <CompanyMilestone />

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">
              Our Capabilities
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Us?
            </p>
          </div>
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-medium text-gray-900">
                  Advanced Technology
                </h3>
                <p className="mt-2 text-gray-500">
                  State-of-the-art machinery and automation.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-medium text-gray-900">
                  Quality Assurance
                </h3>
                <p className="mt-2 text-gray-500">
                  Rigorous testing and quality control standards.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-medium text-gray-900">
                  Sustainable Practices
                </h3>
                <p className="mt-2 text-gray-500">
                  Eco-friendly manufacturing processes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
