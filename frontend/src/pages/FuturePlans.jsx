
import {
  Target,
  GraduationCap,
  Users,
  HeartHandshake,
  Trees,
  BriefcaseBusiness,
} from "lucide-react";

const plans = [
  {
    icon: GraduationCap,
    title: "शैक्षणिक प्रोत्साहन",
    description:
      "विद्यार्थ्यांना शैक्षणिक मार्गदर्शन आणि गुणवंत विद्यार्थ्यांचा गौरव करण्यासाठी उपक्रम राबवणे.",
  },
  {
    icon: Users,
    title: "युवक व युवतींसाठी मार्गदर्शन",
    description:
      "युवक-युवतींना करिअर, शिक्षण आणि सामाजिक क्षेत्रात मार्गदर्शन उपलब्ध करून देणे.",
  },
  {
    icon: HeartHandshake,
    title: "महिला सक्षमीकरण",
    description:
      "महिलांच्या सहभागाला प्रोत्साहन देऊन विविध सामाजिक व सांस्कृतिक कार्यक्रम आयोजित करणे.",
  },
  {
    icon: Trees,
    title: "पर्यावरण संवर्धन",
    description:
      "वृक्षारोपण आणि पर्यावरण जनजागृतीसाठी उपक्रम राबवणे.",
  },
  {
    icon: BriefcaseBusiness,
    title: "रोजगार मार्गदर्शन",
    description:
      "समाजातील युवकांना रोजगार आणि व्यवसायविषयक माहिती व मार्गदर्शन देणे.",
  },
  {
    icon: Users,
    title: "समाज एकता व विकास",
    description:
      "समाजातील सर्व घटकांना एकत्र आणून सामाजिक एकता आणि सहकार्य वाढवणे.",
  },
];

function FuturePlans() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Banner */}
      <section className="bg-primary-light py-16">
        <div className="container text-center">
          <Target className="mx-auto text-primary mb-4" size={42} />

          <h1 className="text-3xl md:text-4xl font-bold text-heading">
            भविष्यातील योजना
          </h1>

          <p className="text-body mt-3">
            वसई विरार कुणबी समाज मंडळ
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-heading">
            आमचे भविष्यातील संकल्प
          </h2>

          <div className="w-20 h-1 bg-teal mx-auto mt-4 rounded-full" />

          <p className="text-body mt-4">
            समाजाच्या प्रगतीसाठी आणि सर्वांगीण विकासासाठी नियोजित उपक्रम.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {plans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-teal-light flex items-center justify-center mb-5">
                  <Icon size={28} className="text-teal" />
                </div>

                <h3 className="text-lg font-bold text-heading mb-3">
                  {plan.title}
                </h3>

                <p className="text-body text-sm leading-7">
                  {plan.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default FuturePlans;
