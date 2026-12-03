
import { useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa6";

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayback = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.muted) {
      video.muted = false;
    } else {
      video.muted = true;
    }
  };

  return (
    <div className="h-full w-full md:min-h-screen relative flex flex-col justify-center">

      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/Hackathon.mp4"
        loop
        ref={videoRef}
        autoPlay
        muted
        playsInline
        aria-hidden="true"
        onClick={togglePlayback}
      />

      {/* Video Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Hero Content */}
      <div className="relative z-10 w-full h-full">
        <div className="flex flex-col gap-10 max-w-300 mx-auto px-4 sm:px-10  pt-20 lg:pt-30 xl:pt-35 pb-16 w-full md:justify-center">

          <div className="flex flex-col gap-2">

            <div className="text-xs md:text-lg text-white font-jacques">
              <span className="font-bold">
                Application Opens:
              </span>{" "}
              Thursday 22nd October 2026 ·{" "}
              <span className="font-bold">
                Application Closes:
              </span>{" "}
              Thursday 12th November 2026 at 11:59pm WAT
            </div>

            <div className="flex flex-col gap-4">

              <h1 className="text-white font-sanchez text-3xl md:text-5xl">
                #AI4Elections Hackathon, Elections Development Hub &
                Community of Practice
              </h1>

              <p className="text-white font-jacques text-sm md:text-xl">
                The #AI4Elections Hackathon is a national, multidisciplinary,
                nonpartisan electoral innovation project created by Rise
                Networks to mobilise and connect Nigeria’s technology
                ecosystem, electoral experts, academic institutions, young
                innovators, researchers, developers and civil society to
                develop usable, practical, safe and responsible artificial
                intelligence and emerging technology tools, solutions,
                platforms and applications for electoral processes,
                integrity, transparency, inclusion and democratic
                participation in Nigeria.
              </p>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex md:items-center gap-4 flex-col md:flex-row">

            <a
              href="/INEC_ICT_Director_Remarks_for_AI4Elections_World_Press_Conference_and_Ecosystem_Roundtable_in_Abuja_Nigeria_-_22102026.pdf"
              download
              className="bg-accent-orange rounded-xl sm:rounded-3xl px-3 sm:px-6 py-3 sm:py-4 justify-center text-white text-xs sm:text-base font-jacques flex gap-2 sm:gap-3 items-center shadow-accent hover:scale-102 hover:cursor-pointer transition-all"
            >
              Download INEC ICT Director’s Statement

              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                }}
              >
                <FaDownload />
              </motion.span>
            </a>

            <Link
              to="/community-page"
              className="bg-white rounded-xl sm:rounded-3xl px-3 sm:px-6 py-3 sm:py-4 justify-center text-accent-text text-xs sm:text-base font-jacques flex gap-2 sm:gap-3 items-center shadow-white hover:bg-overview-bg transition-all hover:cursor-pointer hover:scale-102"
            >
              Join #AI4Elections Development Hub and Community of Practice

              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                }}
              >
                <FaArrowRight />
              </motion.span>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
