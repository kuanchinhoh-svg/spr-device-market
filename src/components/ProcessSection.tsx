import Image from "next/image";
import { Dictionary } from "@/lib/types";

const stepImages = [
  {
    src: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=300&q=80",
    alt: "Contact us via WhatsApp messaging",
  },
  {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&q=80",
    alt: "Receive instant price quote",
  },
  {
    src: "https://images.unsplash.com/photo-1556741533-411cf82e4e2d?w=300&q=80",
    alt: "Visit our physical store",
  },
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&q=80",
    alt: "Complete the deal with handshake",
  },
];

export default function ProcessSection({ t }: { t: Dictionary["process"] }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          {t.title}
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          {t.subtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.steps.map((item, index) => (
            <div key={index} className="relative text-center">
              {index < t.steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gray-200" />
              )}
              <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary z-10">
                <Image
                  src={stepImages[index].src}
                  alt={stepImages[index].alt}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
                <div className="absolute inset-0 bg-primary/20" />
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
