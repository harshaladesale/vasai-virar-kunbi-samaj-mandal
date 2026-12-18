
import {
  Users,
  GraduationCap,
  Heart,
  Sprout,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const activities = [
  {
    number: "01",
    title: "वधूवर परिचय मेळावे",
    description:
      "विवाहयोग्य युवक-युवती आणि कुटुंबीयांना योग्य स्थळ परिचयासाठी सहकार्य.",
    icon: Users,
  },
  {
    number: "02",
    title: "विद्यार्थी गुणगौरव",
    description:
      "विद्यार्थ्यांच्या शैक्षणिक यशाचा गौरव आणि पुढील वाटचालीस प्रोत्साहन.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "महिला दिन व हळदीकुंकू",
    description:
      "महिलांसाठी संवाद, सहभाग आणि आपुलकी वाढवणारे कार्यक्रम.",
    icon: Heart,
  },
  {
    number: "04",
    title: "वृक्ष लागवड व समाजसहाय्य",
    description:
      "पर्यावरण संवर्धन आणि गरजू कुटुंबांना शक्य ते सहकार्य.",
    icon: Sprout,
  },
];

function Activities() {
  return (
    <div className="bg-white">

      {/* Page Banner */}
      <section className="bg-primary-light py-16 text-center">
        <div className="container">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-teal-dark">
            Our Social Work
          </p>

          <h1 className="text-3xl font-bold text-heading md:text-4xl">
            मंडळाचे सामाजिक उपक्रम
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-body">
            वसई विरार कुणबी समाज मंडळाच्या वतीने समाजाच्या
            प्रगतीसाठी राबविण्यात येणारे विविध सामाजिक,
            शैक्षणिक आणि पर्यावरणपूरक उपक्रम.
          </p>
        </div>
      </section>

      {/* Activities Section */}
      <section className="container py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold text-teal">
            OUR ACTIVITIES
          </span>

          <h2 className="mt-3 text-2xl font-bold text-heading md:text-3xl">
            आमचे प्रमुख उपक्रम
          </h2>

          <p className="mt-4 text-body">
            समाजातील प्रत्येक घटकाच्या सहभागातून सामाजिक
            एकता, शैक्षणिक प्रगती आणि पर्यावरण संवर्धनासाठी प्रयत्न.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.number}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-teal/30 hover:shadow-xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  <span className="text-3xl font-bold text-gray-100">
                    {activity.number}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold text-heading">
                  {activity.title}
                </h3>

                <p className="text-sm leading-7 text-body">
                  {activity.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
                  सामाजिक उपक्रम
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gallery Link */}
      <section className="bg-gray-50 py-14">
        <div className="container text-center">
          <h2 className="text-2xl font-bold text-heading">
            आमच्या उपक्रमांची छायाचित्रे
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-body">
            मंडळाच्या विविध उपक्रमांचे फोटो पाहण्यासाठी
            आमच्या फोटो गॅलरीला भेट द्या.
          </p>

          <Link
            to="/gallery"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
          >
            फोटो गॅलरी पहा
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Activities;
