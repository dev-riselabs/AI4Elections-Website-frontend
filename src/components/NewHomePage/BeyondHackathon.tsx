import { FaArrowRight } from "react-icons/fa"

function BeyondHackathon() {
  return (
    <section className="flex flex-col gap-7.5 px-4 sm:px-10 py-15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <h3 className="text-black100 text-3xl font-sanchez">STAY BEYOND THE HACKATHON.</h3>
            <div className="flex flex-col gap-4">
                <p className="text-xl text-black200 font-jacques sm:max-w-[60ch]">The #AI4Elections Community of Practice will connect participants, researchers, developers, mentors, institutions and alumni beyond the inaugural competition.</p>
                <button className="bg-accent-orange rounded-3xl px-6 py-4 text-white text-base font-jacques flex gap-3 items-center shadow-black self-start">Join #AI4Elections Development Hub and Community of Practice <FaArrowRight className="w-5 h-5"/></button>
            </div>
        </div>
        <img src="/slider/ISA06005_1.png" alt="" className="w-full h-120 object-cover object-center rounded-3xl shadow-img2" />
    </section>
  )
}

export default BeyondHackathon