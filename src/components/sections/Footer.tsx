import { footer } from '@/content/site';

export function Footer() {
  return (
    <footer className="bg-cream border-t border-pale-sage">
      <div className="wrap flex flex-wrap justify-between items-center gap-3 py-8 text-[14px] text-muted">
        <span>{footer.copyright}</span>
        <span>{footer.links}</span>
      </div>
    </footer>
  );
}
