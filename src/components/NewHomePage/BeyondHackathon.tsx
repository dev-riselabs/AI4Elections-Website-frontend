import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";
import { motion } from "framer-motion";

function BeyondHackathon() {
  return (
    <section className="flex flex-col gap-7.5 px-4 sm:px-10 py-15 max-w-300 mx-auto">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between">
        <h3 className="text-black100 text-3xl font-sanchez">
          STAY BEYOND THE HACKATHON.
        </h3>
        <div className="flex flex-col gap-4">
          <p className="text-sm sm:text-xl text-black200 font-jacques sm:max-w-[60ch]">
            The #AI4Elections Community of Practice will connect participants,
            researchers, developers, mentors, institutions and alumni beyond the
            inaugural competition.
          </p>
          <Link
            to="/community-page"
            className="bg-accent-orange rounded-3xl px-6 py-4 text-white text-xs sm:text-base font-jacques flex gap-3 items-center shadow-black self-start hover:scale-103 hover:transition-all hover:cursor-pointer"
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
      <img
        src="/Frame 2147223627.png"
        alt=""
        className="w-full h-120 object-cover rounded-3xl shadow-img2"
      />
    </section>
  );
}

export default BeyondHackathon;
