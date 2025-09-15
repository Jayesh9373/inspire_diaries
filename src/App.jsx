
import Header from "./components/header";
import Hero from "./components/hero";
import CategoriesPage from "./pages/categoriespage";
import AboutPage from "./pages/aboutpage";
import ContactPage from "./pages/contact";
import BookingPage from "./pages/bookingpage";
import Footer from "./components/footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 relative">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-30"
        src="/public/background.mp4"
      />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <section id="categories">
            <CategoriesPage />
          </section>
          <section id="about">
            <AboutPage />
          </section>
          <section id="contact">
            <ContactPage />
          </section>
          <section id="booking">
            <BookingPage />
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
