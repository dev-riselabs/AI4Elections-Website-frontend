import { FaDownload } from "react-icons/fa6";
import { motion } from "framer-motion";

function InfoSession() {
  return (
    <div className="bg-accent-orange ">
      <div className="px-4 sm:px-10 flex flex-col py-10 sm:flex-row sm:items-center justify-between gap-4 max-w-300 mx-auto">
      <div className="flex flex-col gap-4 font-sanchez">
        <h3 className="text-white text-3xl">Information Session</h3>
        <p className="text-base sm:text-xl text-white font-jacques">
          Date:Monday 9th November 2026 at 12:00 noon WAT
        </p>
      </div>
      <a
        href="Concept_Doc_AI4Elections_by_Rise_Networks_in_Collaboration_with_INEC_and_Partners.pdf"
        download
        className="bg-white rounded-xl sm:rounded-3xl px-3 sm:px-6 py-3  sm:py-4 text-accent-text text-sm sm:text-base font-jacques flex gap-3 items-center justify-center shadow-black hover:scale-102 transition-all hover:cursor-pointer"
      >
        Download Concept Note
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
      </div>
    </div>
  );
}

export default InfoSession;
