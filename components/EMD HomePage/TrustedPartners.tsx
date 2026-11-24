"use client";

type Partner = {
  name: string;
  logo: string;
};

const partners: Partner[][] = [
  [
    { name: "Infosys", logo: "/assets/img/logo/infosys.jpg" },
    { name: "RailTel", logo: "/assets/img/logo/railtel-logo.jpg" },
    { name: "Cinépolis", logo: "/assets/img/logo/cinepolice-logo.jpg" },
    { name: "MSME", logo: "/assets/img/logo/foundation-for-msme-clusters.png" },
    { name: "VIT", logo: "/assets/img/logo/vit-vellore.jpg" },
    { name: "ATS", logo: "/assets/img/logo/ats-logo.png" },
    { name: "Praxia", logo: "/assets/img/logo/praxia.png" },
    { name: "Imodco", logo: "/assets/img/logo/imodco-part-of-the-sbm-offshore-group.png" },
    { name: "Indian dairy", logo: "/assets/img/logo/Indian-dairy-association.jpg" },
    { name: "Lasern", logo: "/assets/img/logo/larsen-and-toubro.jpg" },
    { name: "MCL", logo: "/assets/img/logo/major-cricket-league-logo.jpg" },
    { name: "MG", logo: "/assets/img/logo/muthoot-group-icon.jpg" },
    { name: "Nayara", logo: "/assets/img/logo/nayara-energy.jpg" },
    { name: "Yodely", logo: "/assets/img/logo/yodley.jpg" },
    { name: "HT Media", logo: "/assets/img/logo/ht-media-logo.png" },
  ],
  [
    { name: "Bose", logo: "/assets/img/logo/logo-1.png" },
    { name: "Manasum", logo: "/assets/img/logo/manasum-living-logo.jpg" },
    { name: "Isha Foundation", logo: "/assets/img/logo/logo-4.png" },
    { name: "Nippon Steel", logo: "/assets/img/logo/nippon-steel.png" },
    { name: "Hike", logo: "/assets/img/logo/logo-2.png" },
    { name: "HDFC Bank", logo: "/assets/img/logo/hdfc-bank-logo.jpg" },
    { name: "Ayuryog", logo: "/assets/img/logo/ayuryog-logo.jpg" },
    { name: "AML", logo: "/assets/img/logo/aml-right-source-logo.jpg" },
    { name: "Bertonomy", logo: "/assets/img/logo/betronomy-ai-logo.jpg" },
    { name: "compunnel", logo: "/assets/img/logo/compunnel.png" },
    { name: "Eldercare", logo: "/assets/img/logo/eldercare-logo.jpg" },
    { name: "IHE", logo: "/assets/img/logo/ihe-logo.jpg" },
    { name: "ZEE", logo: "/assets/img/logo/zee_media.png" },
    { name: "Reap", logo: "/assets/img/logo/reap_logo.png" },
    { name: "Philip", logo: "/assets/img/logo/philips-logo.jpg" },
  ],
  [
    { name: "Samsung", logo: "/assets/img/logo/logo-16.png" },
    { name: "Sharp Travels", logo: "/assets/img/logo/logo-17.png" },
    { name: "Samkwang", logo: "/assets/img/logo/logo-18.png" },
    { name: "Reliance Foundation", logo: "/assets/img/logo/reliance-foundation-logo.jpg" },
    { name: "NongHyup Bank", logo: "/assets/img/logo/logo-19.png" },
    { name: "Amity University", logo: "/assets/img/logo/logo-7.png" },
    { name: "Regent", logo: "/assets/img/logo/regent-edu-connect-logo.jpg" },
    { name: "Bharat", logo: "/assets/img/logo/bharat-shiksha-expo-logo.jpg" },
    { name: "Ministry Health", logo: "/assets/img/logo/logo-13.png" },
    { name: "Oracle", logo: "/assets/img/logo/logo-14.png" },
    { name: "India Expo", logo: "/assets/img/logo/logo-15.png" },
    { name: "Addverb", logo: "/assets/img/logo/logo-20.png" },
    { name: "ISS", logo: "/assets/img/logo/logo-5.png" },
    { name: "FNP", logo: "/assets/img/logo/logo-12.png" },
    { name: "Book My Show", logo: "/assets/img/logo/logo-11.png" },
  ],
  [
    { name: "Emudhra", logo: "/assets/img/logo/logo-24.png" },
    { name: "Reliance Industries", logo: "/assets/img/logo/logo-25.png" },
    { name: "Meritto", logo: "/assets/img/logo/logo-26.png" },
    { name: "Jio", logo: "/assets/img/logo/logo-29.png" },
    { name: "CEL", logo: "/assets/img/logo/logo-30.png" },
    { name: "FICCI", logo: "/assets/img/logo/logo-31.png" },
    { name: "Ola", logo: "/assets/img/logo/ola-electric-logo.jpg" },
    { name: "LG", logo: "/assets/img/logo/logo-9.png" },
    { name: "Adobe", logo: "/assets/img/logo/logo-10.png" },
    { name: "Cadence", logo: "/assets/img/logo/logo-27.png" },
    { name: "Aristocraft", logo: "/assets/img/logo/logo-8.png" },
    { name: "Thales", logo: "/assets/img/logo/logo-6.png" },
    { name: "Barcley", logo: "/assets/img/logo/logo-21.png" },
    { name: "Honda", logo: "/assets/img/logo/logo-22.png" },
    { name: "Argentina", logo: "/assets/img/logo/logo-23.png" },
  ],
];

export default function TrustedPartners() {
  return (
    
    <section className="mb-10 w-full overflow-hidden bg-white py-10 md:py-12">
        <h1 className = "mb-2 text-[18px] font-Normal text-black  text-center">
                ABOUT US
            </h1>
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[250px_minmax(0,2fr)] md:gap-8">
        {/* Section title */}
        <div className="px-6 md:pl-16">
          <h2 className="text-xl font-semibold leading-tight text-[#222]">
            Our
            <br />
            Trusted Partners
          </h2>
        </div>

        {/* Moving logo rows */}
        <div className="min-w-0">
          {partners.map((row, index) => (
            <div
              key={index}
              className="overflow-hidden border-b border-[#c9c9c9] first:border-t"
            >
              <div
                className={`flex w-max ${
                  index % 2 === 0
                    ? "animate-partners-left"
                     : "animate-partners-right"
                }`}
              >
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 items-center"
                  >
                    {row.map((partner) => (
                      <div
                        key={partner.name}
                        className="flex h-[80px] w-[155px] shrink-0 items-center justify-center px-5"
                      >
                        <img
                          src={partner.logo}
                          alt={copy === 0 ? partner.name : ""}
                          width={120}
                          height={60}
                          loading="lazy"
                          decoding="async"
                          className="max-h-[59px] max-w-[100px] object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
