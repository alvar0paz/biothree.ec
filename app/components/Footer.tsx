import {Link} from 'react-router';
import {COMMERCIAL_COMPANY, footer} from '~/data/copy';
import biothreeLogo from '~/assets/biothree/marca-2026.webp';

function FooterLink({href, label}: {href: string; label: string}) {
  const isInternal = href.startsWith('/');
  const className = 'bt-footer-link text-sm';
  return isInternal ? (
    <Link to={href} prefetch="intent" className={className}>
      {label}
    </Link>
  ) : (
    <a
      href={href}
      className={className}
      {...(href.startsWith('http')
        ? {target: '_blank', rel: 'noopener noreferrer'}
        : {})}
    >
      {label}
    </a>
  );
}

/**
 * Two rows on the warm band: brand + one line of links, then the legal
 * text in small type. Nothing spreads across three columns any more.
 */
export function Footer() {
  return (
    <footer className="bt-brand-footer mt-auto">
      <div className="bt-container py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="flex flex-col gap-3">
            <Link
              to="/"
              prefetch="intent"
              className="inline-flex self-start"
              aria-label="Biothree, inicio"
            >
              <img
                src={biothreeLogo}
                alt=""
                className="bt-logo"
                width="595"
                height="91"
              />
            </Link>
            <p className="bt-note max-w-[34ch] text-muted">{footer.tagline}</p>
          </div>
          <nav aria-label="Pie de página">
            <ul className="grid list-none grid-cols-2 gap-x-10 p-0 sm:flex sm:flex-wrap sm:gap-x-7">
              {[{label: 'Mi pedido', href: '/mi-pedido'}, ...footer.links].map(
                (link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ),
              )}
              <li>
                <button
                  type="button"
                  className="bt-footer-link text-sm"
                  onClick={() =>
                    window.dispatchEvent(new Event('biothree:privacy'))
                  }
                >
                  Preferencias de privacidad
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-5 text-[0.8125rem] leading-relaxed text-muted md:mt-10">
          <p className="max-w-[76ch]">{footer.disclaimer}</p>
          <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-6">
            <p>
              Comercializado por{' '}
              <a
                href={COMMERCIAL_COMPANY.url}
                className="font-medium text-ink/80 underline underline-offset-4"
              >
                {COMMERCIAL_COMPANY.name}
              </a>
              {' · Ecuador'}
            </p>
            <p>{footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
