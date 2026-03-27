import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-serif text-lg font-semibold">Annan Zulfiqar</p>
          <p className="text-sm text-primary-foreground/60">© 2026 All Rights Reserved</p>
        </div>
        <a
          href="https://www.linkedin.com/in/annan-zulfiqar/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
        >
          <Linkedin size={18} />
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;
