import Image from "next/image";
import { Dictionary } from "@/lib/types";

const reasonImages = [
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&q=80",
  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
];

const reasonAlts = [
  "Physical store outlets across Malaysia",
  "Transparent pricing displayed clearly",
  "No hidden fees guarantee",
  "Professional device testing process",
  "30-day warranty badge",
];

export default function WhyChooseUsSection({ t }: { t: Dictionary["whyUs"] }) {
  return (
    <section className="py-16 sm:py-20 bg-dark text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          {t.title}
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          {t.subtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-dark-secondary border border-gray-800 rounded-xl overflow-hidden"
            >
              <div className="relative h-40 w-full">
                <Image
                  src={reasonImages[index]}
                  alt={reasonAlts[index]}
                  fill
                  className="object-cover opacity-60"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-secondary to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                <p className="text-gray-400 text-sm">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
