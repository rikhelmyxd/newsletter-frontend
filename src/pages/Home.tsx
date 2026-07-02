import Header from "../components/Header";
import HeroCarousel from "../components/HeroCarousel";
import ThreeColumns from "../components/ThreeColumns";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      {/* LAYOUT TOTAL */}
      <div className="w-full pt-28">

        <div className="grid md:grid-cols-[1.7fr_1fr] min-h-[calc(100vh-80px)]">

          {/*  ESQUERDA */}
          <div className="px-6 pb-10 flex flex-col gap-10">

            {/* HERO */}
            <div className="w-full h-[360px] rounded-xl overflow-hidden shadow-2xl">
              <HeroCarousel />
            </div>

            {/* CARDS */}
            <ThreeColumns />

          </div>

          {/*  LADO DIREITO */}
          <div className="bg-gray-50 border-l border-gray-200 flex items-start justify-center px-12 pt-6">

            <div className="w-full max-w-2xl">
              <ContactForm />
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
