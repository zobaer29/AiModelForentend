import React from "react";

const AboutAIModel = () => {
  return (
    <div className="py-16 ">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Illustration */}
          <div className="relative">
            <div className="relative z-10  shadow-xl">
              <div className=" rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full w-3/4"></div>
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full w-2/3"></div>
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                    <div className="h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full w-4/5"></div>
                  </div>
                </div>
                <div className="mt-8 flex justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-linear-to-r from-cyan-100 to-blue-100 dark:from-cyan-900 dark:to-blue-900 flex items-center justify-center">
                      <svg
                        className="w-16 h-16 text-cyan-600 dark:text-cyan-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                        />
                      </svg>
                    </div>
                    <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-linear-to-r from-emerald-400 to-green-500 flex items-center justify-center">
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
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-linear-to-r from-violet-400 to-purple-500 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-linear-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 blur-xl"></div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:pl-12">
            <div className="inline-flex items-center gap-2 px-4 py-2  dark:to-blue-900 rounded-full text-cyan-800 dark:text-cyan-400 text-sm font-semibold mb-6">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Understanding AI
            </div>

            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              What are{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                AI Models
              </span>
              ?
            </h2>

            <div className="space-y-6">
              <p className="text-lg  leading-relaxed">
                AI models are mathematical algorithms trained on vast datasets
                to recognize patterns, make predictions, and perform tasks that
                typically require human intelligence. They serve as the core
                intelligence behind modern machine learning applications.
              </p>

              <p className="text-lg leading-relaxed">
                These models learn from data through training processes,
                adjusting their parameters to minimize errors and improve
                accuracy. Once trained, they can process new data to generate
                insights, classify information, or create content autonomously.
              </p>

              <p className="text-lg leading-relaxed">
                From natural language processing and computer vision to
                predictive analytics and recommendation systems, AI models power
                countless applications that transform how we interact with
                technology and solve complex problems.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Pattern Recognition
                    </p>
                    <p className="text-sm text-gray-800 dark:text-gray-500">
                      Identify complex patterns
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-linear-to-r from-emerald-500 to-green-600 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Predictive Analytics
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Forecast future outcomes
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-linear-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-r from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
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
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    Why Manage AI Models?
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Proper management ensures optimal performance, version
                    control, and efficient deployment of AI models across
                    various applications and platforms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutAIModel;
