export default function Footer({ name = "Muhammad Abdul Aziz" }) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#060B16] text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:px-6">
        <p className="text-center sm:text-left">
          © {currentYear}{" "}
          <span className="font-semibold text-white">{name}</span>. All rights
          reserved.
        </p>

        <a
          href="#top"
          onClick={handleBackToTop}
          className="inline-flex items-center gap-1.5 font-medium text-orange-300 transition-colors hover:text-orange-400"
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}