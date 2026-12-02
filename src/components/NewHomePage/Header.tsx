function Header() {
  return (
    <section className="flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between gap-4 px-4 sm:px-10 sm:items-center max-w-300 mx-auto w-full">
        <img src="/risenetworks_logo.png" alt="" className="h-20 object-contain md:h-30"/>
        <img src="/ai6-logo.png" alt="" className="h-20 object-contain md:h-30"/>

      </div>
      <div className="marquee bg-accent-orange h-10 font-jacques text-white flex items-center">
        <div className="marquee-content">
          <span>
      Applications Closed! · Applications Closed! · Applications Closed! ·
    </span>
    <span aria-hidden="true">
      Applications Closed! · Applications Closed! · Applications Closed! ·
    </span>
        </div>
      </div>
    </section>
  );
}

export default Header;
