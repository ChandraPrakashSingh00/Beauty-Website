import React from "react";

export default function InstagramSection() {
  const images = [
    "https://thumbs.dreamstime.com/b/blogging-modern-technology-people-concept-happy-smiling-woman-beauty-video-blogger-holds-brushes-makeup-recording-140905651.jpg",
    "https://thumbs.dreamstime.com/b/two-teenage-girls-recording-beauty-blog-bedroom-77719453.jpg",
    "https://thumbs.dreamstime.com/b/nice-brunette-model-using-curling-iron-white-background-coiffure-beauty-salon-hair-styling-concept-nice-brunette-model-369446859.jpg",
    "https://thumbs.dreamstime.com/b/posing-woman-healthy-long-wavy-hair-holding-empty-palm-hand-using-curlyng-iron-fashion-beauty-portrait-posing-woman-369446796.jpg",
    "https://thumbs.dreamstime.com/b/pretty-young-woman-long-curly-hair-clear-skin-lily-flower-her-hands-isolated-white-147278220.jpg",
    "https://thumbs.dreamstime.com/b/fashion-model-girl-portrait-long-blowing-hair-glamour-beau-beautiful-brunette-woman-healthy-clear-fresh-skin-smiling-isolated-46381948.jpg",
    "https://thumbs.dreamstime.com/b/beautiful-positive-makep-woman-pink-casual-shirt-long-hair-blue-background-closeup-beautiful-positive-makep-woman-159214483.jpg",
    "https://thumbs.dreamstime.com/b/pretty-girl-18598947.jpg",
    "https://thumbs.dreamstime.com/b/young-beautiful-woman-thinking-looking-to-side-blank-copy-space-isolated-over-white-background-72963119.jpg",
  ];

  return (
    <section className="w-full bg-gray-100 py-12 flex justify-center">
      <div className="bg-white shadow-xl rounded-lg overflow-hidden max-w-6xl w-full">
        {/* Top Text */}
        <div className="bg-[#fde7aa] py-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Follow Me on Instagram
          </h2>
          <p className="text-2xl md:text-3xl font-semibold text-black mt-2">
            #LeaBeeauty
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-3">
          {images.map((src, index) => (
            <div
              key={index}
              className="aspect-square overflow-hidden group"
            >
              <img
                src={src}
                alt={`Instagram ${index + 1}`}
                className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Bottom Mailing Section */}
        <div className="bg-[#fde7aa] py-10 px-6 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-black">
            For Beauty Secrets and Tips
          </h3>
          <p className="text-lg md:text-xl font-medium text-black mt-2">
            Join My Mailing List
          </p>

          <form className="mt-6 max-w-xl mx-auto">
            {/* Email Input */}
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-400 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />

            {/* Checkbox */}
            <div className="flex items-center justify-center mb-4">
              <input
                type="checkbox"
                id="subscribe"
                className="w-4 h-4 mr-2"
                required
              />
              <label htmlFor="subscribe" className="text-black">
                Yes, subscribe me to your newsletter. *
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-purple-200 text-black font-bold py-3 rounded-md text-xl transition-transform transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>

          {/* Footer */}
          <p className="text-sm text-black mt-6">
            © 2035 by Lea Beeauty. Powered and secured by{" "}
            <a
              href="https://www.wix.com"
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wix
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
