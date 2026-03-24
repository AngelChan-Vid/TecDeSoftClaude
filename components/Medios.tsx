"use client";

import { useState } from "react";

const imgRectangle1 = "https://www.figma.com/api/mcp/asset/1b8901e8-a8aa-4102-9b41-c1f6862c97f6";
const imgImage11 = "https://www.figma.com/api/mcp/asset/30e389c2-fbc9-41c1-af2a-2157de718fc0";

export default function Medios() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-20 px-6">
      <div className="max-w-[1320px] mx-auto flex gap-10 items-start flex-wrap">
        {/* Left: text */}
        <div className="flex flex-col gap-5 max-w-[600px] flex-1 min-w-[280px]">
          <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[1.1]">
            <span className="text-[#00aeea]">Tecnológico de software</span>
            <span className="text-[#01072a]"> en los medios</span>
          </h2>
          <p className="text-xl text-[#212121] leading-relaxed">
            Descubre nuestras últimas apariciones, entrevistas y mucho más...
          </p>
        </div>

        {/* Right: featured media card */}
        <div className="relative rounded-[20px] overflow-hidden flex-1 min-w-[300px] max-w-[650px]">
          {/* Background image */}
          <img
            src={imgRectangle1}
            alt="Entrevista Tecnológico de Software"
            className="w-full h-[400px] object-cover block"
          />

          {/* Overlay content */}
          <div className="absolute inset-0 flex flex-col justify-between p-10">
            {/* Mic icon top-left */}
            <div className="self-start bg-white/10 backdrop-blur-sm rounded-xl p-2">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 1C10.34 1 9 2.34 9 4V12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12V4C15 2.34 13.66 1 12 1Z"
                  fill="white"
                />
                <path
                  d="M19 10V12C19 15.87 15.87 19 12 19C8.13 19 5 15.87 5 12V10H3V12C3 16.48 6.48 20.22 11 20.9V23H13V20.9C17.52 20.22 21 16.48 21 12V10H19Z"
                  fill="white"
                />
              </svg>
            </div>

            {/* Bottom content */}
            <div className="flex flex-col gap-4">
              <img
                src={imgImage11}
                alt="Medio de comunicación"
                className="h-[50px] w-auto object-contain object-left"
              />
              <p className="text-white text-xl leading-relaxed max-w-[320px]">
                "Educación de vanguardia y oportunidades sin precedentes en la región"
              </p>
              <div className="flex items-center justify-between">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-[#00aeea] text-white font-semibold text-base px-5 py-3 rounded-full hover:bg-[#0099d0] transition-colors"
                >
                  Ver entrevista
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.83334 14.1667L14.1667 5.83334M14.1667 5.83334H7.5M14.1667 5.83334V12.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                {/* Carousel controls */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setCurrent((p) => Math.max(0, p - 1))}
                    className="bg-[#00aeea] text-white p-3 rounded-full hover:bg-[#0099d0] transition-colors"
                    aria-label="Anterior"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 12H5M5 12L12 19M5 12L12 5"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => setCurrent((p) => p + 1)}
                    className="bg-[#00aeea] text-white p-3 rounded-full hover:bg-[#0099d0] transition-colors"
                    aria-label="Siguiente"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 12H19M19 12L12 5M19 12L12 19"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
