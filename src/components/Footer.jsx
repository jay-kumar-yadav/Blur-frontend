import { footerLinks } from "../data/mockData";

export default function Footer() {
  return (
    <footer className="border-t border-blur-border bg-blur-offwhite">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-widest text-blur-muted">
              Client Services
            </p>
            <ul className="space-y-2">
              {footerLinks.clientServices.map((item) => (
                <li key={item}>
                  <a href="#" className="text-[12px] text-blur-black hover:opacity-60">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-widest text-blur-muted">
              Company
            </p>
            <ul className="space-y-2">
              {footerLinks.company.map((item) => (
                <li key={item}>
                  <a href="#" className="text-[12px] text-blur-black hover:opacity-60">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-widest text-blur-muted">
              Social
            </p>
            <ul className="space-y-2">
              {footerLinks.social.map((item) => (
                <li key={item}>
                  <a href="#" className="text-[12px] text-blur-black hover:opacity-60">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 font-display text-2xl uppercase tracking-widest">Blur Culture</p>
            <button
              type="button"
              className="text-left text-[12px] text-blur-black underline-offset-2 hover:underline"
            >
              United States · USD $ · English
            </button>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-[11px] uppercase tracking-widest hover:opacity-60">
                iOS App
              </a>
              <a href="#" className="text-[11px] uppercase tracking-widest hover:opacity-60">
                Android
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-blur-border pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-widest text-blur-muted">
            <a href="#" className="hover:text-blur-black">Terms & Conditions</a>
            <a href="#" className="hover:text-blur-black">Privacy Policy</a>
            <a href="#" className="hover:text-blur-black">Shipping & Returns</a>
            <a href="#" className="hover:text-blur-black">Cookie Policy</a>
          </div>
          <p className="text-[11px] text-blur-muted">
            © {new Date().getFullYear()} Blur Culture. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
