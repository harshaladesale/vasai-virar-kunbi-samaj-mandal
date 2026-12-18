import { Users, Award } from "lucide-react";

import member01 from "../assets/founder-members/member-01.jpg";
import member02 from "../assets/founder-members/member-02.jpg";
import member03 from "../assets/founder-members/member-03.jpg";
import member04 from "../assets/founder-members/member-04.jpg";
import member05 from "../assets/founder-members/member-05.jpg";
import member06 from "../assets/founder-members/member-06.jpg";
import member07 from "../assets/founder-members/member-07.jpg";
import member08 from "../assets/founder-members/member-08.jpg";
import member09 from "../assets/founder-members/member-09.jpg";
import member10 from "../assets/founder-members/member-10.jpg";
import member11 from "../assets/founder-members/member-11.jpg";
import member12 from "../assets/founder-members/member-12.jpg";
import member13 from "../assets/founder-members/member-13.jpg";
import member14 from "../assets/founder-members/member-14.jpg";
import member15 from "../assets/founder-members/member-15.jpg";

const members = [
  { name: "श्री. संतोष कोटू वेखंडे", role: "अध्यक्ष", image: member01 },
  { name: "डॉ. श्री. शरद त्र्यंबक भोईर", role: "उपाध्यक्ष", image: member02 },
  { name: "श्री. चंद्रशेखर कोंबू नाईक", role: "", image: member03 },
  { name: "श्री. सुनील नाना जाधव", role: "उपसचिव", image: member04 },
  { name: "श्री. किरण दिनकर पाटील", role: "खजिनदार", image: member05 },
  { name: "सौ. रोहिणी सुजित राऊत", role: "सह खजिनदार", image: member06 },
  { name: "श्री. निवास बामोदर राव", role: "", image: member07 },
  { name: "श्री. प्रताप गजानन पाटील", role: "", image: member08 },
  { name: "श्री. भाई अनंता पाटील", role: "", image: member09 },
  { name: "श्रीम. प्रिया मल्लाव साबळे", role: "", image: member10 },
  { name: "संपत्ती. योगेश गोटार्णे", role: "", image: member11 },
  { name: "श्री. धनाजी लक्ष्मण ठाकरे", role: "", image: member12 },
  { name: "श्री. तुकाराम नारायण तिखांजे", role: "", image: member13 },
  { name: "श्री. विनोद रामचंद्र पाटील", role: "", image: member14 },
  { name: "सौ. हर्षवा हेमंत साने", role: "", image: member15 },
];

function FounderMembers() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Banner */}
      <section className="bg-primary-light py-16">
        <div className="container text-center">
          <Users className="mx-auto text-primary mb-4" size={42} />

          <h1 className="text-3xl md:text-4xl font-bold text-heading">
            संस्थापक सदस्य
          </h1>

          <p className="text-body mt-3">वसई विरार कुणबी समाज मंडळ</p>
        </div>
      </section>

      {/* Members Section */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-heading">
            आमचे संस्थापक सदस्य
          </h2>

          <div className="w-20 h-1 bg-teal mx-auto mt-4 rounded-full" />

          <p className="text-body mt-4">
            मंडळाच्या कार्यात योगदान देणारे आमचे सर्व सन्माननीय सदस्य.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {members.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 group"
            >
              <div className="h-48 bg-gray-100 overflow-hidden flex items-center justify-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-40 h-44 object-cover object-top rounded-lg group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5 text-center">
                {member.role && (
                  <div className="flex justify-center items-center gap-2 text-teal text-sm font-semibold mb-2">
                    <Award size={17} />
                    {member.role}
                  </div>
                )}

                <h3 className="text-lg font-bold text-heading leading-7">
                  {member.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default FounderMembers;
