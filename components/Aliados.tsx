const imgImage4 = "https://www.figma.com/api/mcp/asset/0198f45a-8c9a-494e-9b34-c15870cb0d43";
const imgImage5 = "https://www.figma.com/api/mcp/asset/e9611cf8-4413-44be-b4d2-285f68bc2748";
const imgImage6 = "https://www.figma.com/api/mcp/asset/6c9a0a58-b6c5-4acd-bffe-592498788579";
const imgImage2 = "https://www.figma.com/api/mcp/asset/08780cff-1782-427d-b4e9-d9c60d1ec94f";
const imgImage9 = "https://www.figma.com/api/mcp/asset/0a6ed123-e444-4b07-b835-63675cbc4c13";
const imgImage3 = "https://www.figma.com/api/mcp/asset/7e84f354-98ed-482e-8a39-1d160fb62fd6";
const imgImage7 = "https://www.figma.com/api/mcp/asset/8d1b0cc0-ce08-4634-b234-0a53dd6069fa";
const imgImage8 = "https://www.figma.com/api/mcp/asset/6cb7b476-559f-43de-866b-db1e20bec453";
const imgImage10 = "https://www.figma.com/api/mcp/asset/fcfe485b-b63d-429d-a675-b0652e5cf457";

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

export default function Aliados() {
  return (
    <section className="py-20 px-6">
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
    </section>
  );
}
