export function Footer() {
  return (
    <footer className="relative max-w-6xl mx-auto px-6 py-16 mt-12 border-t border-[#6e749422]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-5">
          <a
            href="https://linkedin.com/in/tannguyen281"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[11px] text-[#9097b8] hover:text-[#e8ecff] transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href="#"
            className="font-mono text-[11px] text-[#9097b8] hover:text-[#e8ecff] transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href="#"
            className="font-mono text-[11px] text-[#9097b8] hover:text-[#e8ecff] transition-colors"
          >
            Email ↗
          </a>
        </div>
        <div className="font-mono text-[10px] text-[#6e7494]">
          © 2026 Tan Nguyen
        </div>
      </div>
    </footer>
  );
}
