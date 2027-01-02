import Image from "next/image";

const partners = [
  { name: "Zee Media", image: "/assets/img/client/zee-media-logo.webp" },
  { name: "Samsung", image: "/assets/img/client/samsung-logo.webp" },
  { name: "Aristocrat", image: "/assets/img/client/aristo-crat-logo.webp" },
  { name: "Ministry of Health", image: "/assets/img/client/government-logo.webp" },
  { name: "Honda", image: "/assets/img/client/honda-logo.webp" },
  { name: "HT Media", image: "/assets/img/client/ht-media-logo.webp" },
  { name: "Infosys", image: "/assets/img/client/infosys-logo.webp" },
  { name: "LG", image: "/assets/img/client/lg-logo.webp" },
  { name: "Oracle", image: "/assets/img/client/oracle-logo.webp" },
  { name: "Reliance", image: "/assets/img/client/reliance-logo.webp" },
  { name: "BookMyShow", image: "/assets/img/client/logo-11.png" },
  { name: "Barclays", image: "/assets/img/client/barclays-logo.webp" },
];

export default function Partners() {
  return (
    <div className="relative w-full">

      {/* Partners title and line */}
      <div className="relative mt-10 flex items-center gap-5">
        <h2 className="shrink-0 text-lg font-medium text-black sm:text-xl">
          Our Trusted Partners
        </h2>
        <div className="h-px flex-1 bg-[#1675b9]/20" />
      </div>

      {/* Logo grid */}
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="flex h-[100px] w-[180px] items-center justify-center overflow-hidden border border-gray-200 p-3"
          >
            <Image
              src={partner.image}
              alt={partner.name}
              width={150}
              height={70}
              className="max-h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
