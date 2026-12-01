import { FaArrowRight } from "react-icons/fa"


function InfoSession() {
  return (
    <div className="bg-accent-orange px-4 sm:px-10 flex flex-col py-10 sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-4 font-sanchez">
            <h3 className="text-white text-3xl">Information Session</h3>
            <p className="text-xl text-white font-jacques">Date:Monday 9th November 2026 at 12:00 noon WAT</p>
        </div>
        <button className="bg-white rounded-3xl px-6 py-4 text-accent-text text-base font-jacques flex gap-3 items-center shadow-black ">Download Concept Note <FaArrowRight className="w-5 h-5"/></button>
    </div>
  )
}

export default InfoSession