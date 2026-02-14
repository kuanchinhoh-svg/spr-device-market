import Image from "next/image";
import { WHATSAPP_LINKS } from "@/lib/constants";
import { Dictionary } from "@/lib/types";

const models = [
  {
    name: "iPhone 13 Series",
    price: "RM1,099",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6c8503d?w=300&q=80",
  },
  {
    name: "iPhone 14 Series",
    price: "RM1,499",
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=300&q=80",
  },
  {
    name: "Samsung S23",
    price: "RM1,299",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&q=80",
  },
  {
    name: "iPhone 12 Pro",
    price: "RM899",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=300&q=80",
  },
  {
    name: "iPhone 15 Series",
    price: "RM2,199",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&q=80",
  },
  {
    name: "Samsung S24",
    price: "RM1,799",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&q=80",
  },
];

export default function PopularModelsSection({ t }: { t: Dictionary["models"] }) {
  return (
    <section id="models" className="py-16 sm:py-20 bg-gray-light">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          {t.title}
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          {t.subtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <div
              key={model.name}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow flex flex-col items-center text-center"
            >
              <div className="relative w-32 h-32 mb-4">
                <Image
                  src={model.image}
                  alt={`${model.name} smartphone`}
                  fill
                  className="object-contain rounded-xl"
                  sizes="128px"
                />
              </div>
              <h3 className="text-lg font-semibold mb-1">{model.name}</h3>
              <p className="text-gray-500 text-sm mb-1">{t.startingFrom}</p>
              <p className="text-2xl font-bold text-primary mb-4">
                {model.price}
              </p>
              <a
                href={WHATSAPP_LINKS.model(model.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-dark hover:bg-dark-secondary text-white font-medium px-6 py-2.5 rounded-lg transition-colors text-sm w-full"
              >
                {t.unlockBestPrice}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
