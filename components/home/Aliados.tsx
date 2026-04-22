const imgImage4 = "/home/aliados-blueocean.png";
const imgImage5 = "/home/aliados-egob.png";
const imgImage6 = "/home/aliados-hayasoft.png";
const imgImage2 = "/home/aliados-cisco.png";
const imgImage9 = "/home/aliados-accenture.png";
const imgImage3 = "/home/aliados-deloitte.png";
const imgImage7 = "/home/aliados-jalti.png";
const imgImage8 = "/home/aliados-texas.png";
const imgImage10 = "/home/aliados-aws.png";

const logosRow1 = [
  { src: imgImage4, alt: "Aliado 1" },
  { src: imgImage5, alt: "Aliado 2" },
  { src: imgImage6, alt: "Aliado 3" },
  { src: imgImage2, alt: "Aliado 4" },
  { src: imgImage9, alt: "Aliado 5" },
];

const logosRow2 = [
  { src: imgImage3, alt: "Aliado 6" },
  { src: imgImage7, alt: "Aliado 7" },
  { src: imgImage8, alt: "Aliado 8" },
  { src: imgImage10, alt: "Aliado 9" },
];

import FadeIn from "@/components/ui/FadeIn";

export default function Aliados() {
  return (
    <section className="py-20 lg:min-h-screen px-6 flex flex-col justify-center">
      <FadeIn>
      <div className="max-w-[1320px] mx-auto flex flex-col gap-10 items-center">
        {/* Title block */}
        <div className="flex flex-col gap-5 items-center text-center max-w-[874px]">
          <span className="inline-flex bg-[#ffc000] text-[#212121] text-base px-4 py-2 rounded-full">
            Aliados estratégicos
          </span>
          <h2 className="text-[clamp(36px,4vw,64px)] font-black leading-[1.1] text-[#00aeea] text-center">
            Con el respaldo de gigantes tecnológicos
          </h2>
        </div>

        {/* Logos row 1 */}
        <div className="flex items-center justify-between gap-6 flex-wrap w-full">
          {logosRow1.map((logo) => (
            <div key={logo.alt} className="h-[50px] flex-1 min-w-[100px] max-w-[250px] relative">
              <img
                src={logo.src}
                alt={logo.alt}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Logos row 2 */}
        <div className="flex items-center justify-center gap-16 flex-wrap w-full">
          {logosRow2.map((logo) => (
            <div key={logo.alt} className="h-[50px] flex-1 min-w-[60px] max-w-[200px] relative">
              <img
                src={logo.src}
                alt={logo.alt}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
      </FadeIn>
    </section>
  );
}
