
import { CalendarDays, Images } from "lucide-react";

import event01 from "../assets/events/vadhuvar-akhiloli-01.jpg";
import event02 from "../assets/events/vadhuvar-akhiloli-02.jpg";
import event03 from "../assets/events/haldi-kunku.jpg";
import event04 from "../assets/events/home-minister.jpg";
import event05 from "../assets/events/vruksharopan-virar.jpg";

const events = [
  {
    title: "वधूवर परिचय मेळावा",
    location: "अखिलोली",
    image: event01,
  },
  {
    title: "वधूवर परिचय मेळावा",
    location: "अखिलोली",
    image: event02,
  },
  {
    title: "महिला मंडळ – हळदीकुंकू",
    location: "",
    image: event03,
  },
  {
    title: "होम मिनिस्टर कार्यक्रम",
    location: "",
    image: event04,
  },
  {
    title: "वृक्षारोपण सोहळा",
    location: "विरार",
    image: event05,
  },
];

function Events() {
  return (
    <div className="bg-gray-50 min-h-screen">

      <section className="bg-primary-light py-16">
        <div className="container text-center">
          <CalendarDays
            className="mx-auto text-primary mb-4"
            size={42}
          />

          <h1 className="text-3xl md:text-4xl font-bold text-heading">
            कार्यक्रम व सोहळे
          </h1>

          <p className="text-body mt-3">
            वसई विरार कुणबी समाज मंडळ
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-heading">
            आमचे कार्यक्रम
          </h2>

          <div className="w-20 h-1 bg-teal mx-auto mt-4 rounded-full" />

          <p className="text-body mt-4">
            मंडळाच्या विविध सामाजिक व सांस्कृतिक कार्यक्रमांच्या आठवणी.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
            >
              <div className="h-64 overflow-hidden bg-gray-100">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-teal text-sm mb-2">
                  <Images size={17} />
                  मंडळाचे कार्यक्रम
                </div>

                <h3 className="text-lg font-bold text-heading">
                  {event.title}
                </h3>

                {event.location && (
                  <p className="text-body text-sm mt-2">
                    {event.location}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Events;
