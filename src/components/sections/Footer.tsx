export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-6xl py-6 px-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-xm text-zinc-400">
          © {year} Yahya Alfth. All rights reserved.
        </p>

        <p className="text-sm text-zinc-400">
          Built with <span className="text-emerald-400 font-medium">React</span>{" "}
          & <span className="text-emerald-400 font-medium">TypeScript</span>
        </p>
      </div>
    </footer>
  );
}
