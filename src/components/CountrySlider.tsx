import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CountrySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const countries = [
    {
      name: "UZBEKISTAN",
      population: "88% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Tashkent (Toskent)",
      populationCount: "Populasi: 34.9 juta (2023)",
      language: "Bahasa: Uzbek (Turki/Turkic)",
      centers: [
        "Bukhara: Dijuluki \"Kubah Islam\" - pusat pembelajaran Islam awal",
        "Samarkand: Kota suci dengan Registran yang megah",
        "Tashkent: Ibu kota modern Uzbekistan dan pusat Islam",
        "Situs UNESCO: Bukhara, Samarkand, Khiva, Shakhrisabz"
      ],
      attractions: [
        "Lahirnya Ulama Besar: Imam Bukhari (810 M) dan Imam at-Tirmidzi, tersebar di seluruh dunia"
      ],
      mosques: [
        "Masjid Terbesar: Masjid Hazrat Imam (Juma), kapasitas 10,000 jamaah",
        "Tinggi 51 meter, kubah 28 meter, 4 menara setinggi 77 meter",
        "Dibangun 2009-2012"
      ]
    },
    {
      name: "KAZAKHSTAN",
      population: "70% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Astana (Nur-Sultan) - 1,1 juta",
      populationCount: "Populasi: 19,6 juta (2023)",
      language: "Bahasa: Kazakh (Turki), Rusia",
      centers: [
        "Perpaduan Nomaden & Islam",
        "Islam datang melalui pedagang dan sufi pada abad ke-8-10",
        "Tradisi nomaden Kazakh berpadu unik dengan ajaran Islam",
        "Ahmad Yasawi (1093-1166) menyebarkan Islam lewat tarekat sufi",
        "Makam Ahmad Yasawi di Turkestan menjadi situs UNESCO dan tempat ziarah"
      ],
      attractions: [
        "Masjid Terbesar: Masjid Hazrat Sultan (Astana) - kapasitas 10.000 jamaah, masjid terbesar di Asia Tengah",
        "Tinggi 51 meter, kubah 28 meter, 4 menara setinggi 77 meter",
        "Dibangun 2009-2012"
      ],
      mosques: [
        "Tokoh Besar: Al-Farabi (872-950) - \"Guru Kedua\", filsuf dan ilmuwan",
        "Lahir di Farab, Kazakhstan Selatan",
        "Karya filosofisnya mempengaruhi Ibnu Sina dan filsuf Eropa"
      ],
      tolerance: [
        "Toleransi Tinggi",
        "Negara multi-etnis (140+ etnisitas)",
        "Islam, Kristen, Buddha hidup berdampingan damai",
        "Model Islam moderat dan toleran"
      ]
    },
    {
      name: "TAJIKISTAN",
      population: "98% MUSLIM (96% SUNNI, 2% SYIAH ISMAILI)",
      capital: "Ibu kota: Dushanbe (863.000 penduduk)",
      populationCount: "Populasi: 9,8 juta (2023)",
      language: "Bahasa: Tajik (Persia), Rusia",
      centers: [
        "Warisan Persia-Islam",
        "Satu-satunya negara Asia Tengah yang berbahasa Persia, bukan Turki",
        "Warisan budaya Persia-Islam sangat kuat",
        "Sastra Persia klasik (Ferdowsi, Rumi) sangat dihormati",
        "Arsitektur dan kaligrafi gaya Persia"
      ],
      attractions: [
        "Ulama dan Ilmuwan Besar",
        "Imam At-Tirmidzi (824-892) - perawi hadis, penyusun Sunan At-Tirmidzi",
        "Jalaluddin Rumi (1207-1273) - penyair sufi terbesar, lahir di Balkh",
        "Abdulloh Ansori (1006-1088) - sufi dan teolog",
        "Nasir Khusraw (1004-1088) - penyair, filsuf, dan traveler"
      ],
      mosques: [
        "Tradisi Sufisme",
        "Tarekat Naqshbandiyah sangat berpengaruh",
        "Ziarah ke makam wali dan syaikh",
        "Praktik dzikir dan maulid",
        "Musik dan puisi spiritual"
      ]
    },
    {
      name: "TURKMENISTAN",
      population: "93% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Ashgabat (1 juta penduduk)",
      populationCount: "Populasi: 6,3 juta (2023)",
      language: "Bahasa: Turkmen (Turki), Rusia",
      centers: [
        "Islam dan Budaya Turkmen",
        "Islam menyatu sempurna dengan tradisi Turkmen kuno",
        "Pengaruh sufisme sangat kuat dalam kehidupan sehari-hari",
        "Adat istiadat Turkmen (pernikahan, pemakaman) berpadu dengan Islam",
        "Karpet Turkmen dengan motif geometris Islam terkenal di dunia"
      ],
      attractions: [
        "Pusat Ilmu Kuno",
        "Merv (sekarang Mary) - salah satu kota terbesar dunia pada abad ke-12",
        "Perpustakaan besar dengan 150.000 manuskrip (hancur saat invasi Mongol 1221)",
        "Pusat pembelajaran hadis, fiqih, dan astronomi",
        "Kota Merv adalah situs UNESCO"
      ],
      mosques: [
        "Situs Bersejarah",
        "Mausoleum Sultan Sanjar (1118-1157) - kubah setinggi 38 meter",
        "Masjid Turkmenbashy Ruhy - salah satu masjid terbesar di Asia Tengah",
        "Reruntuhan kota kuno Nisa, Gonur Depe"
      ]
    },
    {
      name: "KIRGIZSTAN",
      population: "90% MUSLIM (SUNNI HANAFI)",
      capital: "Ibu kota: Bishkek (1 juta penduduk)",
      populationCount: "Populasi: 6,7 juta (2023)",
      language: "Bahasa: Kyrgyz (Turki), Rusia",
      centers: [
        "Islam di Pegunungan",
        "Islam datang pada abad ke-10 melalui pedagang dan sufi",
        "Budaya nomaden pegunungan masih sangat kental",
        "Islam berpadu dengan kepercayaan lokal (Tengrisme - pemujaan langit)",
        "Praktik Islam lebih fleksibel dan moderat"
      ],
      attractions: [
        "Negara Paling Liberal",
        "Satu-satunya negara Asia Tengah yang demokratis (Freedom House: \"Partly Free\")",
        "Kebebasan beragama dijamin konstitusi",
        "Islam hidup berdampingan dengan sekularisme",
        "Perempuan bebas berhijab atau tidak"
      ],
      mosques: [
        "Tradisi Lisan",
        "Epos \"Manas\" (500.000 baris, epos terpanjang di dunia) mengandung nilai-nilai Islam",
        "Legenda kepahlawanan dengan etika Islam",
        "\"Manaschi\" (pendongeng Manas) dihormati seperti ulama"
      ]
    }
  ];

  const nextCountry = () => {
    setCurrentIndex((prev) => (prev + 1) % countries.length);
  };

  const prevCountry = () => {
    setCurrentIndex((prev) => (prev - 1 + countries.length) % countries.length);
  };

  const current = countries[currentIndex];

  return (
    <section id="negara" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-slide-up">
          Negara-Negara Muslim di Asia Tengah
        </h2>

        {/* Horizontal scrollable cards */}
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {countries.map((country, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-[600px] snap-center animate-scale-in"
              >
                <div className="bg-card rounded-2xl shadow-xl border border-border h-[500px] flex flex-col">
                  {/* Fixed header */}
                  <div className="p-6 border-b border-border">
                    <h3 className="text-2xl font-bold mb-2">{country.name}</h3>
                    <p className="text-lg text-primary font-semibold mb-3">{country.population}</p>
                    
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold">{country.capital}</p>
                      <p className="font-semibold">{country.populationCount}</p>
                      <p className="font-semibold">{country.language}</p>
                    </div>
                  </div>

                  {/* Scrollable content */}
                  <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-bold text-base mb-3 font-cinzel">
                          {country.name === "KAZAKHSTAN" || country.name === "TAJIKISTAN" || country.name === "TURKMENISTAN" || country.name === "KIRGIZSTAN" ? 
                            (country.name === "KAZAKHSTAN" ? "Perpaduan Nomaden & Islam" :
                             country.name === "TAJIKISTAN" ? "Warisan Persia-Islam" :
                             country.name === "TURKMENISTAN" ? "Islam dan Budaya Turkmen" :
                             "Islam di Pegunungan") 
                            : "Pusat Peradaban Islam"}
                        </h4>
                        <ul className="space-y-2">
                          {country.centers.map((center, cidx) => (
                            <li key={cidx} className="flex items-start gap-2 text-sm">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground">{center}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {country.attractions && (
                        <div>
                          <h4 className="font-bold text-base mb-3 font-cinzel">
                            {country.name === "KAZAKHSTAN" ? "Masjid Terbesar" :
                             country.name === "TAJIKISTAN" ? "Ulama dan Ilmuwan Besar" :
                             country.name === "TURKMENISTAN" ? "Pusat Ilmu Kuno" :
                             country.name === "KIRGIZSTAN" ? "Negara Paling Liberal" :
                             "Penyebaran Nomaden & Islam"}
                          </h4>
                          <ul className="space-y-2">
                            {country.attractions.map((attraction, aidx) => (
                              <li key={aidx} className="flex items-start gap-2 text-sm">
                                <span className="text-primary mt-1">•</span>
                                <span className="text-muted-foreground">{attraction}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {country.mosques && (
                        <div>
                          <h4 className="font-bold text-base mb-3 font-cinzel">
                            {country.name === "KAZAKHSTAN" ? "Tokoh Besar" : country.name === "TAJIKISTAN" ? "Tradisi Sufisme" : country.name === "TURKMENISTAN" ? "Situs Bersejarah" : country.name === "KIRGIZSTAN" ? "Tradisi Lisan" : "Masjid Terbesar"}
                          </h4>
                          <ul className="space-y-2">
                            {country.mosques.map((mosque, midx) => (
                              <li key={midx} className="flex items-start gap-2 text-sm">
                                <span className="text-primary mt-1">•</span>
                                <span className="text-muted-foreground">{mosque}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {country.tolerance && (
                        <div>
                          <h4 className="font-bold text-base mb-3 font-cinzel">Toleransi</h4>
                          <ul className="space-y-2">
                            {country.tolerance.map((item, tidx) => (
                              <li key={tidx} className="flex items-start gap-2 text-sm">
                                <span className="text-primary mt-1">•</span>
                                <span className="text-muted-foreground">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="text-center mt-4 text-sm text-muted-foreground">
            ← Geser untuk melihat negara lainnya →
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountrySlider;
