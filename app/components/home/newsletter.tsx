
const Newsletter = () => {
  return (
    <section className="mt-14 flex min-h-24 w-full flex-col items-center justify-around gap-4 p-4 font-Jomolhari newsletter_gradient sm:flex-row sm:gap-2 md:min-h-40 max-xs:p-2">
      <h2 className="hidden text-base text-white sm:block md:text-xl lg:text-2xl">
        Sign up now to get alerts
        <br />
        for new product drops
      </h2>

      <h2 className="text-center text-[.9rem] text-white sm:hidden">
        Sign up now to get alerts for new product drops
      </h2>

      <div className="flex min-h-9 w-full max-w-[15rem] items-center justify-between overflow-hidden rounded-full border border-[#e3e3e3] bg-white sm:min-h-10 sm:max-w-[20rem] md:min-h-16 md:max-w-[25rem] lg:max-w-[35rem]">
        <input
          type="email"
          aria-label="Email address"
          placeholder="Enter Email"
          autoComplete="email"
          className="min-w-0 flex-1 bg-transparent py-2 pl-4 text-xs text-[#616161] outline-none placeholder:text-gray-400 sm:pl-6 sm:text-base"
        />

        <button
          type="button"
          className="h-9 shrink-0 rounded-full bg-black px-4 text-xs text-white transition-colors duration-300 hover:bg-[#9c7474] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:h-10 sm:px-5 sm:text-sm md:h-16 md:px-7 md:text-base"
        >
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Newsletter;
