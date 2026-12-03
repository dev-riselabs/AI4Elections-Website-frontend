import { FaArrowRight } from "react-icons/fa"
import { motion } from "framer-motion";


function DevelopAi() {
  return (
    <section className="w-full bg-no-repeat bg-cover bg-center " style={{backgroundImage : "url('/Frame 2147223625.png')"}}>
      <div className="grid grid-cols-1 sm:grid-cols-2 py-15 gap-6 px-4 sm:px-10 max-w-300 mx-auto">
        <div className="flex flex-col gap-5 justify-center">
            <h3 className="font-sanchez text-black100 text-2xl sm:text-4xl">DON'T DEVELOP AI FOR THE SAKE OF AI</h3>
            <p className="text-black200 text-base sm:text-xl font-jacques">Start with the problem. Understand the people. Examine the context. Then determine how AI can be used as a correct and efficient solution.</p>
            <button className="bg-accent-orange rounded-3xl px-6 py-4 text-white text-sm sm:text-base font-jacques flex gap-3 items-center shadow-black self-start hover:scale-103 hover:cursor-not-allowed transition-all"> Application  Closed
              <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
              }}
            >
              <FaArrowRight />
            </motion.span>
            </button>
        </div>
        
        
        <div className="flex sm:justify-end"><img src="/slider/ISA04945_1.png" alt="" className="rounded-3xl max-h-120 object-cover w-full max-w-120 shadow-img" /></div>
        </div>
    </section>
  )
}

export default DevelopAi