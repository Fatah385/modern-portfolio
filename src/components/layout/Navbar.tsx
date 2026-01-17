import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type NavbarProps = {
  title: string;
  href: string;
};

const navItems: NavbarProps[] = [
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-emerald-400">
          <a href="#home">
            {" "}
            Yahya.<span className=" text-zinc-100">Alfth</span>
          </a>
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <Button key={item.title} variant="link" className="text-zinc-100">
              <a href={item.href}>{item.title}</a>
            </Button>
          ))}
        </nav>

        <div className="md:hidden relative" ref={menuRef}>
          {/* Mobile Nav */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white rounded-full hover:bg-emerald-400"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X /> : <Menu />}
          </Button>

          {/* Mobile Menu */}
          {open && (
            <div className="md:hidden fixed right-0 top-17 rounded-l-md border-t border-zinc-800 bg-zinc-900">
              <nav className="flex flex-col py-4 px-6 gap-3">
                {navItems.map((item) => (
                  <Button
                    key={item.title}
                    variant="link"
                    className="text-zinc-100"
                    onClick={() => setOpen(false)}
                  >
                    <a href={item.href}>{item.title}</a>
                  </Button>
                ))}
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
