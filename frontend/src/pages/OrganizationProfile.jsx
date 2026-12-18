
import { Building2, MapPin, Phone, Mail } from "lucide-react";

function OrganizationProfile() {
  const details = [
    {
      label: "संस्थेचे नाव",
      value: "वसई विरार कुणबी समाज मंडळ",
    },
    {
      label: "कार्यालयाचा पत्ता",
      value:
        "ए/१, महासागर, पंचामृत हॉटेल मागे, पोलीस स्टेशन जवळ, रेल्वे स्टेशन समोर, बाजार वार्ड, विरार पूर्व – ४०१३०५",
    },
    {
      label: "शहर",
      value: "विरार",
    },
    {
      label: "राज्य",
      value: "महाराष्ट्र",
    },
    {
      label: "संपर्क क्रमांक",
      value: "9324596667 / 9975006003",
    },
    {
      label: "ई-मेल",
      value: "vvkunbiss@gmail.com",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-primary-light py-16">
        <div className="container text-center">
          <Building2 className="mx-auto text-primary mb-4" size={42} />
          <h1 className="text-3xl md:text-4xl font-bold text-heading">
            संस्थेची माहिती
          </h1>
          <p className="text-body mt-3">
            वसई विरार कुणबी समाज मंडळ
          </p>
        </div>
      </section>

      <section className="container py-14">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-heading">
              संस्थेचा तपशील
            </h2>
            <div className="w-20 h-1 bg-teal mx-auto mt-3 rounded-full" />
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {details.map((item, index) => (
              <div
                key={item.label}
                className={`grid grid-cols-1 md:grid-cols-3 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <div className="p-4 font-semibold text-heading">
                  {item.label}
                </div>
                <div className="p-4 md:col-span-2 text-body border-t md:border-t-0 md:border-l border-gray-200">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
            <div className="border border-gray-200 rounded-xl p-5 text-center">
              <MapPin className="mx-auto text-teal mb-3" size={26} />
              <h3 className="font-semibold text-heading">पत्ता</h3>
              <p className="text-sm text-body mt-2">विरार पूर्व, महाराष्ट्र</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-5 text-center">
              <Phone className="mx-auto text-teal mb-3" size={26} />
              <h3 className="font-semibold text-heading">संपर्क</h3>
              <p className="text-sm text-body mt-2">9324596667</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-5 text-center">
              <Mail className="mx-auto text-teal mb-3" size={26} />
              <h3 className="font-semibold text-heading">ई-मेल</h3>
              <p className="text-sm text-body mt-2 break-all">
                vvkunbiss@gmail.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OrganizationProfile;
