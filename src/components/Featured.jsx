import React from "react";

export default function Featured() {
  const logos = [
    { src: "/features/logo1.avif", alt: "Her's" },
    { src: "/features/logo2.avif", alt: "Lifestyle" },
    { src: "/features/logo3.avif", alt: "W Logo" },
    { src: "/features/logo4.avif", alt: "By Eve" },
    { src: "/features/logo5.avif", alt: "Skin 2 Skin" },
    { src: "/features/logo6.avif", alt: "Smokey Eyes" },
    { src: "/features/logo7.avif", alt: "Forever Cosmetics" },
    { src: "/features/logo8.avif", alt: "Channel 4" },
    { src: "/features/logo9.avif", alt: "H&W Hair & Wear" },
    { src: "/features/logo10.avif", alt: "TYS" },
  ];

  return (
    <section className="bg-white py-14">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-center text-3xl font-bold mb-14 text-black">
          Featured On
        </h2>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-16 gap-x-8 items-center">
          {logos.map((logo, index) => (
            <React.Fragment key={index}>
              <div className="flex justify-center">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 object-contain grayscale hover:grayscale-0 transition duration-300"
                />
              </div>

              {/* Divider line after first row */}
              {index === 4 && (
                <div className="col-span-full flex justify-center">
                  <div className="w-3/4 border-t border-gray-300 opacity-60"></div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
