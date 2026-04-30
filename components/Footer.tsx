import Link from "next/link";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span
          className="font-display font-bold text-base tracking-tight text-fg"
        >
          D.RW
        </span>

        <div className="flex items-center gap-6 text-xs text-muted">
          <Link href="/projects" className="font-body hover:text-fg transition-colors duration-200">
            Projects
          </Link>
          <Link href="/about" className="font-body hover:text-fg transition-colors duration-200">
            About
          </Link>
          <Link href="/contact" className="font-body hover:text-fg transition-colors duration-200">
            Contact
          </Link>
          <a
            href="https://github.com/d-rw"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg transition-colors duration-200"
            aria-label="GitHub"
          >
            <SiGithub size={13} aria-hidden />
          </a>
          <a
            href="https://linkedin.com/in/carlo-andrew-mallari"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={13} aria-hidden />
          </a>
        </div>

        <span className="font-body text-xs text-muted">
          © {year} D.RW
        </span>
      </div>
    </footer>
  );
}
