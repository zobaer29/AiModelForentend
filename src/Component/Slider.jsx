import React from "react";

const Slider = () => {
  const slides = [
    {
      id: 1,
      image:
        "https://i.ibb.co/q3vng36X/engineer-spamming-keyboard-keys-after-rogue-sentient-ai-blocking-access-pc.jpg",
      title: "AI Model Management",
      description:
        "Organize, track, and deploy your machine learning models efficiently",
      buttonText: "Explore Models",
      buttonLink: "/",
    },
    {
      id: 2,
      image: "https://i.ibb.co/XfVVtpQr/programming-background-collage.jpg",
      title: "Collaborative Platform",
      description: "Share and discover AI models with researchers worldwide",
      buttonText: "Join Community",
      buttonLink: "/",
    },
    {
      id: 3,
      image: "https://i.ibb.co/FLTbpbPW/woman-robot-holding-biotech-pill.jpg",
      title: "Advanced Analytics",
      description: "Monitor performance and usage metrics in real-time",
      buttonText: "View Analytics",
      buttonLink: "/",
    },
    {
      id: 4,
      image: "https://i.ibb.co/hFccsxyG/3d-rendering-biorobots-concept.jpg",
      title: "Future of AI",
      description:
        "Stay ahead with cutting-edge artificial intelligence technologies",
      buttonText: "Get Started",
      buttonLink: "/",
    },
  ];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl mt-4 mb-12">
      {/* Slider Container */}
      <div className="carousel w-full h-[500px] md:h-[600px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={`slide${index + 1}`}
            className="carousel-item relative w-full"
          >
            {/* Background Image */}
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              {/* Dark Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-8 md:px-16 w-full">
                  <div className="max-w-2xl">
                    <div className="mb-6">
                      <span className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-full inline-block mb-4">
                        AI Innovation
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xl text-gray-200 mb-8 max-w-xl">
                      {slide.description}
                    </p>
                    <a
                      href={slide.buttonLink}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      {slide.buttonText}
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute left-4 right-4 top-1/2 flex -translate-y-1/2 transform justify-between">
              <a
                href={`#slide${index === 0 ? slides.length : index}`}
                className="btn btn-circle bg-white/20 backdrop-blur-sm border-0 hover:bg-white/30 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </a>
              <a
                href={`#slide${index === slides.length - 1 ? 1 : index + 2}`}
                className="btn btn-circle bg-white/20 backdrop-blur-sm border-0 hover:bg-white/30 transition-all duration-300"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <a
            key={index}
            href={`#slide${index + 1}`}
            className="w-3 h-3 rounded-full bg-white/40 hover:bg-white transition-all duration-300"
          ></a>
        ))}
      </div>

      {/* Auto-play indicator */}
      <div className="absolute top-6 right-6">
        <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-2">
          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"></div>
          <span className="text-white text-xs font-medium">AI Powered</span>
        </div>
      </div>
    </div>
  );
};

export default Slider;
