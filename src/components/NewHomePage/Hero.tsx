import { useRef } from "react";
import { FaArrowRight } from "react-icons/fa";


function Hero() {
     const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlayback = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.muted) {
      video.muted = false;
      // void video.play().catch((error) => {
      //   console.error("Could not play hero video:", error);
      // });
    } else {
      video.muted = true;
    }
  };
  return (
    <div className="min-h-160 w-full h-full relative">
        <div className="absolute inset-0 bg-black/80"></div>
        <video 
        className="h-full w-full"
        src="/Hackathon.mp4"
        loop  
        ref={videoRef}
        autoPlay
        muted
        playsInline
        aria-hidden="true"
        onClick={togglePlayback} />
        <div className="left-0 px-4 sm:px-10 pb-10 flex flex-col absolute bottom-0 gap-10">
            <div className="flex flex-col gap-2">
                <div className="text-base text-white font-jacques">
                    <span className="text-accent-orange">Application Opens:</span> Thursday 22nd October 2026 · <span className="text-accent-text">Application Closes:</span> Thursday 12th November 2026 at 11:59pm WAT 
                </div>
                <div className="flex flex-col gap-4">
                    <h1 className="text-white font-sanchez text-5xl">#AI4Elections Hackathon, Elections Development Hub & Community of Practice</h1>
                    <p className="text-white font-jacques text-xl">The #AI4Elections Hackathon is a national, multidisciplinary, nonpartisan electoral innovation project created by Rise Networks to mobilise and connect Nigeria’s technology ecosystem, electoral experts, academic institutions, young innovators, researchers, developers and civil society to develop usable, practical, safe and responsible artificial intelligence and emerging technology tools, solutions, platforms and applications for electoral processes, integrity, transparency, inclusion and democratic participation in Nigeria.</p>
                </div>

            </div>
            <div className="flex sm:items-center gap-4 flex-col sm:flex-row">
                <button className="bg-accent-orange rounded-3xl px-6 py-4 text-white text-base font-jacques flex gap-3 items-center shadow-accent ">Download INEC ICT Director’s Statement <FaArrowRight className="w-5 h-5"/></button>
                <button className="bg-white rounded-3xl px-6 py-4 text-accent-text text-base font-jacques flex gap-3 items-center shadow-white ">Join #AI4Elections Development Hub and Community of Practice <FaArrowRight className="w-5 h-5"/></button>
            </div>
        </div>
    </div>
  )
}

export default Hero