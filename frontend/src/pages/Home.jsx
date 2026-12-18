
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Users, HeartHandshake } from "lucide-react";

import home1 from "../assets/home.jpeg";
import home2 from "../assets/home-02.jpg";
import home3 from "../assets/home-03.jpg";
import home4 from "../assets/home-04.jpg";
import home5 from "../assets/home-05.jpg";
import home6 from "../assets/events/home1.jpeg";
import home7 from "../assets/events/memorise.jpeg";
import home8 from "../assets/home-08.jpg";
import home9 from "../assets/events/memorise1.jpeg";

function Home() {
  const images = [
    home1, home2, home3, home4, home5,
    home6, home7, home8, home9,
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <main className="w-full bg-white">

      {/* Home Carousel */}
      <section className="relative w-full overflow-hidden bg-gray-100">
        <img
          src={images[currentIndex]}
          alt={`Organization banner ${currentIndex + 1}`}
          className="w-full h-[250px] sm:h-[350px] md:h-[480px] lg:h-[580px] object-cover"
        />

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary p-2 rounded-full shadow-md"
          aria-label="Previous slide"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary p-2 rounded-full shadow-md"
          aria-label="Next slide"
        >
          <ChevronRight size={28} />
        </button>

        <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === index
                  ? "w-7 bg-teal"
                  : "w-2.5 bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10 items-center">

            <div>
              <span className="text-teal font-semibold uppercase tracking-wider text-sm">
                About Us
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3">
                वसई विरार कुणबी समाज मंडळ
              </h2>

              <div className="w-20 h-1 bg-teal rounded-full mt-5 mb-6" />

              <p className="text-body text-base md:text-lg leading-8">
                वसई विरार कुणबी समाज मंडळ ही समाजाच्या सर्वांगीण विकासासाठी
                कार्य करणारी संस्था आहे. समाजातील गरजू आणि वंचित घटकांना
                मदत करणे, शिक्षण, आरोग्य आणि सामाजिक विकासासाठी विविध
                उपक्रम राबवणे हे संस्थेचे उद्दिष्ट आहे.
              </p>

              <a
                href="/organization-profile"
                className="inline-block mt-7 bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3 rounded-md transition-colors"
              >
                Know More
              </a>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-primary-light rounded-xl p-7 text-center">
                <Users size={38} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-heading">
                  Social Unity
                </h3>
                <p className="text-body text-sm mt-2">
                  Building a stronger community together.
                </p>
              </div>

              <div className="bg-teal-light rounded-xl p-7 text-center mt-8">
                <HeartHandshake size={38} className="text-teal-dark mx-auto mb-4" />
                <h3 className="text-lg font-bold text-heading">
                  Social Service
                </h3>
                <p className="text-body text-sm mt-2">
                  Working together for social development.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Our Activities Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container">

          <div className="text-center mb-12">
            <span className="text-teal font-semibold uppercase tracking-wider text-sm">
              Activities · समाजासाठी उपक्रम
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3">
              आमचे कार्य.
            </h2>

            <div className="w-20 h-1 bg-teal rounded-full mx-auto mt-5" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                number: "01",
                title: "वधूवर परिचय मेळावे",
                description: "विवाहयोग्य युवक-युवती आणि कुटुंबीयांना योग्य स्थळ परिचयासाठी सहकार्य.",
              },
              {
                number: "02",
                title: "विद्यार्थी गुणगौरव",
                description: "विद्यार्थ्यांच्या शैक्षणिक यशाचा गौरव आणि पुढील वाटचालीस प्रोत्साहन.",
              },
              {
                number: "03",
                title: "महिला दिन व हळदीकुंकू",
                description: "महिलांसाठी संवाद, सहभाग आणि आपुलकी वाढवणारे कार्यक्रम.",
              },
              {
                number: "04",
                title: "वृक्ष लागवड व समाजसहाय्य",
                description: "पर्यावरण संवर्धन आणि गरजू कुटुंबांना शक्य ते सहकार्य.",
              },
            ].map((activity) => (
              <div
                key={activity.number}
                className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-4xl font-bold text-teal/30">
                  {activity.number}
                </span>

                <h3 className="text-xl font-bold text-heading mt-5 mb-3">
                  {activity.title}
                </h3>

                <p className="text-body leading-7 text-sm">
                  {activity.description}
                </p>

                <a
                  href="/activities"
                  className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:text-teal transition-colors"
                >
                  अधिक माहिती <span>→</span>
                </a>
              </div>
            ))}

          </div>

          <div className="text-center mt-10">
            <a
              href="/activities"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3 rounded-md transition-colors"
            >
              सर्व उपक्रम <span>→</span>
            </a>
          </div>

        </div>
      </section>
      

      {/* Events & Programs Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">

          <div className="text-center mb-12">
            <span className="text-teal font-semibold uppercase tracking-wider text-sm">
              Events & Programs
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3">
              आमचे कार्यक्रम.
            </h2>

            <div className="w-20 h-1 bg-teal rounded-full mx-auto mt-5" />

            <p className="text-body mt-5">
              संस्थेच्या विविध सामाजिक आणि सांस्कृतिक कार्यक्रमांच्या आठवणी.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {[
              {
                title: "वधूवर परिचय मेळावा",
                place: "अखिलोली",
                images: [
                  "/src/assets/events/vadhuvar-akhiloli-01.jpg",
                  "/src/assets/events/vadhuvar-akhiloli-02.jpg",
                ],
              },
              {
                title: "महिला मंडळ – हळदीकुंकू",
                place: "महिला मंडळ कार्यक्रम",
                images: ["/src/assets/events/haldi-kunku.jpg"],
              },
              {
                title: "होम मिनिस्टर कार्यक्रम",
                place: "महिला मंडळ कार्यक्रम",
                images: ["/src/assets/events/home-minister.jpg"],
              },
              {
                title: "वृक्षारोपण सोहळा",
                place: "विरार",
                images: ["/src/assets/events/vruksharopan-virar.jpg"],
              },
            ].map((event, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="h-64 overflow-hidden bg-gray-100">
                  <img
                    src={event.images[0]}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5">
                  <p className="text-sm text-teal font-semibold mb-2">
                    {event.place}
                  </p>

                  <h3 className="text-xl font-bold text-heading">
                    {event.title}
                  </h3>

                  <a
                    href="/events"
                    className="inline-flex items-center gap-2 mt-5 text-primary font-semibold hover:text-teal"
                  >
                    अधिक फोटो पहा <span>→</span>
                  </a>
                </div>
              </div>
            ))}

          </div>

          <div className="text-center mt-10">
            <a
              href="/events"
              className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3 rounded-md transition-colors"
            >
              सर्व कार्यक्रम पहा →
            </a>
          </div>

        </div>
      </section>
      

      {/* Photo Gallery Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container">

          <div className="text-center mb-12">
            <span className="text-teal font-semibold uppercase tracking-wider text-sm">
              Photo Gallery
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3">
              आठवणींचे क्षण.
            </h2>

            <div className="w-20 h-1 bg-teal rounded-full mx-auto mt-5" />

            <p className="text-body mt-5">
              आपल्या संस्थेच्या विविध कार्यक्रमांतील काही खास क्षण.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

            {[
              {
                image: "/src/assets/events/memorise.jpeg",
                // title: "वधूवर परिचय मेळावा",
              },
              {
                image: "/src/assets/events/memorise1.jpeg",
                // title: "वधूवर परिचय मेळावा",
              },
              {
                image: "/src/assets/events/memorise2.jpeg",
                // title: "हळदीकुंकू",
              },
              {
                image: "/src/assets/events/memorise3.jpeg",
                // title: "होम मिनिस्टर",
              },
              {
                image: "/src/assets/events/memorise4.jpeg",
                // title: "वृक्षारोपण सोहळा",
              },
              {
                image: "/src/assets/events/memorise5.jpeg",
                // title: "वृक्षारोपण सोहळा",
              },
             
            ].map((photo, index) => (
              <div
                key={index}
                className="group relative h-48 sm:h-64 md:h-72 overflow-hidden rounded-xl bg-gray-200"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <h3 className="text-white font-semibold text-base md:text-lg">
                    {photo.title}
                  </h3>
                </div>
              </div>
            ))}

          </div>

          <div className="text-center mt-10">
            <a
              href="/gallery"
              className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-7 py-3 rounded-md transition-colors"
            >
              संपूर्ण फोटो गॅलरी पहा →
            </a>
          </div>

        </div>
      </section>
      
      {/* Future Plans Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center bg-primary-light rounded-2xl px-6 py-12 md:py-16">

            <span className="inline-block bg-white text-teal-dark text-sm font-semibold px-5 py-2 rounded-full">
              Future Plans
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-6">
              नवीन उपक्रम लवकरच...
            </h2>

            <div className="w-20 h-1 bg-teal rounded-full mx-auto mt-5" />

            <p className="text-body text-base md:text-lg mt-6 leading-8">
              समाजाच्या उज्ज्वल भविष्यासाठी नवीन योजना आणि उपक्रमांची माहिती
              लवकरच येथे उपलब्ध होईल.
            </p>

            <span className="inline-block mt-8 bg-teal text-white font-semibold px-8 py-3 rounded-full">
              Coming Soon
            </span>

          </div>
        </div>
      </section>
      
      {/* Join Us Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-14 text-center">

            <span className="text-teal font-semibold uppercase tracking-wider text-sm">
              Join Our Community
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-4">
              समाजाच्या विकासात सहभागी व्हा!
            </h2>

            <div className="w-20 h-1 bg-teal rounded-full mx-auto mt-5" />

            <p className="text-body max-w-2xl mx-auto mt-6 leading-8">
              आपल्या समाजाच्या प्रगतीसाठी आणि सामाजिक उपक्रमांसाठी
              चला, आपण सर्वजण एकत्र येऊया.
            </p>

            <a
              href="/join-us"
              className="inline-block mt-8 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-md transition-colors"
            >
              आमच्याशी जोडा →
            </a>

          </div>
        </div>
      </section>
      
      {/* Donate Us Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="bg-teal-light rounded-2xl p-8 md:p-14 text-center">

            <span className="text-teal-dark font-semibold uppercase tracking-wider text-sm">
              Support Our Work
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-4">
              समाजकार्यासाठी आपला हातभार लावा.
            </h2>

            <div className="w-20 h-1 bg-teal rounded-full mx-auto mt-5" />

            <p className="text-body max-w-2xl mx-auto mt-6 leading-8">
              समाजाच्या विविध उपक्रमांना आणि सेवाकार्यांना आपले सहकार्य
              मोलाचे आहे. आपल्या योगदानातून समाजाच्या विकासाला हातभार लावा.
            </p>

            <a
              href="/donate-us"
              className="inline-block mt-8 bg-teal-dark hover:bg-teal text-white font-semibold px-8 py-3 rounded-md transition-colors"
            >
              देणगी द्या →
            </a>

          </div>
        </div>
      </section>
      

    </main>
  );
}

export default Home;
