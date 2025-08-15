
import React from "react";
import { motion } from "framer-motion";

function useRouter() {
  const [route, setRoute] = React.useState("landing");
  return { route, push: setRoute };
}

function ExactStar({ size=560, viewBox="0 0 517.88 473.02", d="M169.37,10.37c-.53,0-.96-.16-1.28-.48-.3-.32-.45-.78-.45-1.38,0-.57.15-1.02.45-1.36.3-.34.73-.51,1.28-.51.51,0,.92.16,1.22.48.32.32.48.78.48,1.38s-.16,1.04-.48,1.36c-.3.34-.71.51-1.22.51Z", stroke="currentColor", strokeWidth=10, strokeLinecap="butt", strokeDasharray="2 16", fill="none", label, className="", onClick }) {
  return (
    <div className={`relative select-none ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 517.88 473.02" className="w-full h-full" role="img" aria-label={label} onClick={onClick}>
        <path
          d="M169.37,10.37c-.53,0-.96-.16-1.28-.48-.3-.32-.45-.78-.45-1.38,0-.57.15-1.02.45-1.36.3-.34.73-.51,1.28-.51.51,0,.92.16,1.22.48.32.32.48.78.48,1.38s-.16,1.04-.48,1.36c-.3.34-.71.51-1.22.51Z"
          fill="none"
          stroke="currentColor"
          strokeWidth={10}
          strokeLinecap="butt"
          strokeDasharray="2 16"
          vectorEffect="non-scaling-stroke"
          shapeRendering={("butt" === "butt") ? "crispEdges" : "auto"}
        />
      </svg>
      {label && (
        <div className="absolute inset-0 flex items-end justify-center pb-8 pointer-events-none">
          <span className="text-lg md:text-xl">{label}</span>
        </div>
      )}
    </div>
  );
}

function Landing({ push }) {
  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center">
      <div className="max-w-[1200px] w-full px-6 md:px-12 flex items-center justify-between gap-8">
        <motion.div whileHover={{ scale: 1.02 }} className="cursor-pointer" onClick={() => push("work")}>
          <ExactStar size={560} viewBox="0 0 517.88 473.02" d="M169.37,10.37c-.53,0-.96-.16-1.28-.48-.3-.32-.45-.78-.45-1.38,0-.57.15-1.02.45-1.36.3-.34.73-.51,1.28-.51.51,0,.92.16,1.22.48.32.32.48.78.48,1.38s-.16,1.04-.48,1.36c-.3.34-.71.51-1.22.51Z" stroke="currentColor" strokeWidth={10} strokeLinecap="butt" strokeDasharray="2 16" fill="none" label="Work" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="cursor-pointer" onClick={() => push("info")}>
          <div className="flex flex-col items-center">
            <ExactStar size={260} viewBox="0 0 216.94 200.22" d="M89.29,13.4c-.42,0-.75-.13-1-.38-.24-.25-.36-.61-.36-1.09,0-.45.12-.8.36-1.07.24-.27.57-.4,1-.4.4,0,.73.13.96.38.25.25.38.61.38,1.09s-.13.82-.38,1.09c-.24.25-.56.38-.96.38ZM83.7,18.63c-.42,0-.75-.13-1-.38-.24-.25-.36-.61-.36-1.09,0-.45.12-.8.36-1.07.24-.27.57-.4,1-.4.4,0,.73.13.96.38.25.25.38.61.38,1.09s-.13.82-.38,1.07c-.24.27-.56.4-.96.4ZM89.29,18.63c-.42,0-.75-.13-1-.38-.24-.25-.36-.61-.36-1.09,0-.45.12-.8.36-1.07.24-.27.57-.4,1-.4.4,0,.73.13.96.38.25.25.38.61.38,1.09s-.13.82-.38,1.07c-.24.27-.56.4-.96.4Z" stroke="currentColor" strokeWidth={10} strokeLinecap="butt" strokeDasharray="2 16" fill="none" />
            <span className="mt-3">Info</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InfoPage({ push }) {
  return (
    <div className="min-h-screen bg-[#F5CBDD] text-black">
      <header className="flex items-start justify-between px-6 md:px-10 pt-8">
        <div />
        <nav className="text-right space-y-1">
          <a href="mailto:contact@sierradatri.com" className="block underline underline-offset-2">E-mail</a>
          <a href="https://www.instagram.com/s0sierrra/" target="_blank" rel="noopener noreferrer" className="block underline underline-offset-2">Instagram</a>
        </nav>
      </header>

      <main className="px-6 md:px-10 pt-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1200px] mx-auto">
        <section>
          <h2 className="font-semibold mb-4">Skills</h2>
          <ul className="space-y-2 leading-relaxed">
            {["Graphic Design","Logo Design","Typography","Illustration","Art Direction","Branding/Visual Identity","Packaging Design","Presentation Design","Print Design","Social Content Design","Template Design","Merchandise Design"].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <p>Currently at Dreamcrew x Luna Luna<br/>Previously at SSENSE</p>
          <p>Available for select projects<br/>CV ☆ available upon request</p>
        </section>

        <section>
          <p>
            <span className="font-medium">sierra datri ★彡</span> is a multidisciplinary visual designer with
            experience within the fields of fashion, art, music and entertainment.
          </p>
        </section>
      </main>

      <button
        onClick={() => push("landing")}
        className="fixed bottom-6 left-6 rounded-full px-4 py-2 bg-white/70 backdrop-blur hover:bg-white shadow text-sm"
      >
        ← Back
      </button>
    </div>
  );
}

function WorkPlaceholder({ push }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center text-center p-8">
      <div>
        <h1 className="text-3xl md:text-4xl mb-3">Work</h1>
        <p className="max-w-xl">Portfolio grid goes here. I can wire this to your projects (images, case studies, video) and add filters or categories as needed.</p>
        <button onClick={() => push("landing")} className="mt-6 underline">Back</button>
      </div>
    </div>
  );
}

export default function PortfolioApp() {
  const { route, push } = useRouter();
  return (
    <div className="text-[15px] leading-6" style={{ fontFamily: "Favorit, system-ui, 'Helvetica Neue', Arial, sans-serif" }}>
      {route === "landing" && <Landing push={push} />}
      {route === "info" && <InfoPage push={push} />}
      {route === "work" && <WorkPlaceholder push={push} />}
    </div>
  );
}
