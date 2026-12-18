
import { useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

import vadhuvar01 from "../assets/gallery/vadhuvar/01.jpg";
import vadhuvar02 from "../assets/gallery/vadhuvar/02.jpg";
import vadhuvar03 from "../assets/gallery/vadhuvar/03.jpg";
import vadhuvar04 from "../assets/gallery/vadhuvar/04.jpg";
import vadhuvar05 from "../assets/gallery/vadhuvar/05.jpg";
import vadhuvar06 from "../assets/gallery/vadhuvar/06.jpg";

import student01 from "../assets/gallery/student-awards/01.jpg";
import student02 from "../assets/gallery/student-awards/02.jpg";
import student03 from "../assets/gallery/student-awards/03.jpg";
import student04 from "../assets/gallery/student-awards/04.jpg";
import student05 from "../assets/gallery/student-awards/05.jpg";
import student06 from "../assets/gallery/student-awards/06.jpg";

import women01 from "../assets/gallery/women-programs/01.jpg";
import women02 from "../assets/gallery/women-programs/02.jpg";
import women03 from "../assets/gallery/women-programs/03.jpg";
import women04 from "../assets/gallery/women-programs/04.jpg";
import women05 from "../assets/gallery/women-programs/05.jpg";
import women06 from "../assets/gallery/women-programs/06.jpg";

// import tree01 from "../assets/gallery/tree-plantation/01.jpg";
// import tree02 from "../assets/gallery/tree-plantation/02.jpg";
// import tree03 from "../assets/gallery/tree-plantation/03.jpg";
// import tree04 from "../assets/gallery/tree-plantation/04.jpg";
// import tree05 from "../assets/gallery/tree-plantation/05.jpg";
// import tree06 from "../assets/gallery/tree-plantation/06.jpg";

// import help01 from "../assets/gallery/social-help/01.jpg";
// import help02 from "../assets/gallery/social-help/02.jpg";
// import help03 from "../assets/gallery/social-help/03.jpg";
// import help04 from "../assets/gallery/social-help/04.jpg";
// import help05 from "../assets/gallery/social-help/05.jpg";
// import help06 from "../assets/gallery/social-help/06.jpg";

import hostel01 from "../assets/gallery/student-hostel/01.jpg";
import hostel02 from "../assets/gallery/student-hostel/02.jpg";
import hostel03 from "../assets/gallery/student-hostel/03.jpg";
import hostel04 from "../assets/gallery/student-hostel/04.jpg";
import hostel05 from "../assets/gallery/student-hostel/05.jpg";
import hostel06 from "../assets/gallery/student-hostel/06.jpg";

const gallerySections = [
  {
    title: "वधूवर परिचय मंडळ व वधूवर सूचक मेळावे",
    description:
      "विवाहयोग्य युवक-युवती आणि कुटुंबीयांना योग्य स्थळ परिचयासाठी आयोजित केलेले मेळावे.",
    images: [
      vadhuvar01, vadhuvar02, vadhuvar03,
      vadhuvar04, vadhuvar05, vadhuvar06,
    ],
  },
  {
    title: "विद्यार्थी गुणगौरव व विशेष पुरस्कार",
    description:
      "शैक्षणिक क्षेत्रात उल्लेखनीय यश मिळवणाऱ्या विद्यार्थ्यांचा गुणगौरव आणि सन्मान.",
    images: [
      student01, student02, student03,
      student04, student05, student06,
    ],
  },
  {
    title: "महिला दिन व महिला हळदीकुंकू कार्यक्रम",
    description:
      "महिलांसाठी आयोजित विविध सांस्कृतिक, सामाजिक आणि स्नेहसंमेलनाचे कार्यक्रम.",
    images: [
      women01, women02, women03,
      women04, women05, women06,
    ],
  },
  // {
  //   title: "वृक्ष लागवड",
  //   description:
  //     "पर्यावरण संवर्धनासाठी मंडळाच्या वतीने राबविण्यात येणारे वृक्षारोपण उपक्रम.",
  //   images: [
  //     tree01, tree02, tree03,
  //     tree04, tree05, tree06,
  //   ],
  // },
  // {
  //   title: "आकस्मिक संकटातील कुटुंबांना सहाय्य",
  //   description:
  //     "आकस्मिक संकटाच्या काळात गरजू कुटुंबांना मदत व सहकार्य करण्याचे सामाजिक कार्य.",
  //   images: [
  //     help01, help02, help03,
  //     help04, help05, help06,
  //   ],
  // },
  {
    title: "विद्यार्थी वसतिगृह व शैक्षणिक सेवा",
    description:
      "विद्यार्थ्यांच्या शैक्षणिक प्रगतीसाठी आणि निवास सुविधांसाठी राबविण्यात येणारे उपक्रम.",
    images: [
      hostel01, hostel02, hostel03,
      hostel04, hostel05, hostel06,
    ],
  },
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const showPrevious = () => {
    setSelectedImage((current) => ({
      ...current,
      index:
        (current.index - 1 + current.images.length) %
        current.images.length,
    }));
  };

  const showNext = () => {
    setSelectedImage((current) => ({
      ...current,
      index: (current.index + 1) % current.images.length,
    }));
  };

  return (
    <div className="bg-white">
      <section className="bg-primary-light py-16 text-center">
        <div className="container">
          <div className="mb-4 flex justify-center">
            <Images size={42} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-heading md:text-4xl">
            फोटो गॅलरी
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-body">
            वसई विरार कुणबी समाज मंडळाच्या विविध सामाजिक,
            शैक्षणिक आणि सांस्कृतिक उपक्रमांची छायाचित्रे.
          </p>
        </div>
      </section>

      <section className="container py-14">
        <div className="space-y-16">
          {gallerySections.map((section, sectionIndex) => (
            <div key={section.title}>
              <div className="mb-7 border-l-4 border-teal pl-4">
                <h2 className="text-2xl font-bold text-heading">
                  {sectionIndex + 1}. {section.title}
                </h2>
                <p className="mt-2 text-body">
                  {section.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {section.images.map((image, imageIndex) => (
                  <button
                    key={imageIndex}
                    type="button"
                    onClick={() =>
                      setSelectedImage({
                        images: section.images,
                        index: imageIndex,
                        title: section.title,
                      })
                    }
                    className="group overflow-hidden rounded-xl bg-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={image}
                        alt={`${section.title} ${imageIndex + 1}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
            aria-label="Close image"
          >
            <X size={28} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 rounded-full bg-white/20 p-2 text-white hover:bg-white/30 md:left-8"
            aria-label="Previous image"
          >
            <ChevronLeft size={30} />
          </button>

          <div
            className="max-h-[85vh] max-w-5xl text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.images[selectedImage.index]}
              alt={selectedImage.title}
              className="mx-auto max-h-[75vh] max-w-full rounded-lg object-contain"
            />
            <p className="mt-4 text-sm font-medium text-white">
              {selectedImage.title} — {selectedImage.index + 1} /{" "}
              {selectedImage.images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-3 rounded-full bg-white/20 p-2 text-white hover:bg-white/30 md:right-8"
            aria-label="Next image"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Gallery;
