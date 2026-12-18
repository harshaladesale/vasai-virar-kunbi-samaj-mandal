
import { FileText, FolderOpen } from "lucide-react";

function DocumentGallery() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Page Banner */}
      <section className="bg-primary-light py-16">
        <div className="container text-center">
          <FileText className="mx-auto text-primary mb-4" size={42} />

          <h1 className="text-3xl md:text-4xl font-bold text-heading">
            दस्तऐवज संग्रह
          </h1>

          <p className="text-body mt-3">
            वसई विरार कुणबी समाज मंडळ
          </p>
        </div>
      </section>

      {/* Documents Section */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-heading">
            मंडळाची अधिकृत कागदपत्रे
          </h2>

          <div className="w-20 h-1 bg-teal mx-auto mt-4 rounded-full" />

          <p className="text-body mt-4">
            मंडळाशी संबंधित प्रमाणपत्रे आणि महत्त्वाची कागदपत्रे येथे पाहता येतील.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white border border-dashed border-gray-300 rounded-xl p-10 text-center shadow-sm">
          <FolderOpen className="mx-auto text-primary mb-4" size={48} />

          <h3 className="text-xl font-bold text-heading">
            कागदपत्रे लवकरच उपलब्ध होतील
          </h3>

          <p className="text-body mt-3 leading-7">
            मंडळाची अधिकृत कागदपत्रे आणि प्रमाणपत्रे उपलब्ध झाल्यानंतर
            येथे प्रदर्शित केली जातील.
          </p>
        </div>
      </section>
    </div>
  );
}

export default DocumentGallery;
