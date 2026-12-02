function OverviewNew() {
  return (
    <section className=" bg-overview-bg">
        <div className="max-w-300 mx-auto px-4 sm:px-10 py-15 flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 ">
        <div className="w-full h-full">
          <img
            src="/slider/ISA05939_1.png"
            alt=""
            className="rounded-xl w-full h-full shadow-img"
          />
        </div>
        <div className="flex flex-col gap-5">
          <p className="text-sm sm:text-xl font-jacques text-overview">
            Elections are increasingly shaped by digital technologies,
            artificial intelligence and the way information is created, shared
            and accessed. At the same time, new technologies present
            opportunities to strengthen electoral information, improve access to
            civic participation, support election observation and develop more
            resilient systems.{" "}
          </p>

          <p className="text-sm sm:text-xl font-jacques text-overview">
            #AI4Elections brings together Nigeria's technology, research,
            academic, civic and electoral communities to explore how responsible
            AI and digital innovation can contribute to more transparent,
            inclusive and accountable elections.
          </p>

          <p className="text-sm sm:text-xl font-jacques text-overview">
            Led by <span className="text-accent-text">Rise Networks</span>, #AI4Elections is a national, multidisciplinary
            and nonpartisan initiative focused on developing practical
            technology solutions to real electoral challenges.{" "}
          </p>

          <p className="text-sm sm:text-xl font-jacques text-overview">
            The initiative brings together developers, AI and data
            professionals, researchers, students, designers, electoral experts,
            civic organisations, policy professionals and other innovators to
            develop, test and explore responsible approaches to electoral
            technology.
          </p>

          <p className="text-sm sm:text-xl font-jacques text-overview">
           <span className="text-overview-accent"> The programme is built around three connected components: </span>
            #AI4Elections Hackathon, Elections Development Hub, and Elections
            Community of Practice.{" "}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-6 ">
        <p className="text-sm sm:text-xl font-jacques text-overview">
          The Hackathon provides a platform for teams to develop innovative
          solutions across key electoral challenge areas. Selected projects may
          progress into the Development Hub for further technical development,
          validation and mentorship, while the Community of Practice provides an
          ongoing network for research, collaboration, learning and knowledge
          exchange.
        </p>
        <p className="text-sm sm:text-xl font-jacques text-overview">
          Running from October 2026 to February 2027, #AI4Elections will
          officially kick off on Thursday 22nd October 2026, bringing together
          innovators, researchers, developers, students, electoral experts and
          civic practitioners to explore responsible applications of AI and
          technology for electoral innovation.
        </p>
        <p className="text-sm sm:text-xl font-jacques text-overview">
          Applications for the Hackathon will remain open until{" "}
          <span className="text-overview-accent">
            Thursday 12th November 2026 at 11:59pm WAT
          </span>
          , after which selected participants will progress through team
          formation, technical orientation, mentorship, development and testing.
        </p>
      </div>
      </div>
    </section>
  );
}

export default OverviewNew;
