import {Suspense, useEffect, useRef, useState} from 'react';
import {Await, Link, NavLink} from 'react-router';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import type {CartApiQueryFragment} from 'storefrontapi.generated';
import {Button} from '~/components/marketing/Button';
import {useAside} from '~/components/Aside';
import {NAV} from '~/data/copy';
import biothreeLogo from '~/assets/biothree/marca-2026.webp';

type HeaderProps = {
  cart: Promise<CartApiQueryFragment | null>;
};

function MenuIcon({open}: {open: boolean}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

/**
 * Cart trigger. The count comes from the deferred root cart promise, so the
 * header paints immediately and the badge fills in — rendering 0 until then
 * rather than a spinner, because a flickering number in the nav reads as a bug.
 */
function CartButton({cart}: {cart: HeaderProps['cart']}) {
  const {open} = useAside();

  return (
    <Suspense
      fallback={<CartButtonView count={0} onClick={() => open('cart')} />}
    >
      <Await resolve={cart} errorElement={null}>
        {(resolved) => (
          <CartButtonView
            count={resolved?.totalQuantity ?? 0}
            onClick={() => open('cart')}
          />
        )}
      </Await>
    </Suspense>
  );
}

function CartButtonView({
  count,
  onClick,
}: {
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative -mr-1 inline-flex h-11 w-11 items-center justify-center rounded-control text-ink transition-colors hover:bg-ink/5"
      aria-label={
        count > 0
          ? `Abrir carrito, ${count} ${count === 1 ? 'artículo' : 'artículos'}`
          : 'Abrir carrito'
      }
    >
      <BagIcon />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-purple px-1 text-xs font-semibold leading-none text-white"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}

export function Header({cart}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuToggle.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);
  // Header renders outside PageLayout's <MotionConfig>, so reduced motion has
  // to be honored manually for the mobile menu animation.
  const reduceMotion = useReducedMotion();

  return (
    <header className="bt-brand-header sticky top-0 z-50 h-20">
      <div className="bt-container grid h-20 grid-cols-[auto_1fr_auto] items-center">
        {/* Logo + grouped nav (left) */}
        <div className="flex items-center">
          <Link
            to="/"
            prefetch="intent"
            className="flex min-h-11 items-center"
            onClick={() => setOpen(false)}
          >
            <img
              src={biothreeLogo}
              alt="Biothree"
              className="bt-logo"
              width="595"
              height="91"
            />
          </Link>

          <nav className="ml-12 hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                prefetch="intent"
                className={({isActive}) =>
                  `bt-nav-link text-[0.95rem] font-medium tracking-[-0.015em] transition-colors ${
                    isActive ? 'bt-nav-link-active' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Spacer column keeps grid balanced */}
        <span aria-hidden="true" />

        {/* Actions (right) */}
        <div className="flex items-center justify-end gap-1">
          {/* All purchase links lead to the shared storefront cards. */}
          <div className="hidden md:block">
            <Button href="/productos" variant="primary">
              Comprar
            </Button>
          </div>

          <CartButton cart={cart} />

          {/* Mobile toggle */}
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-control text-ink hover:bg-ink/5 md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            ref={menuToggle}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {/* Mobile menu — quick fade/slide; static toggle under reduced motion. */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="bt-mobile-menu overflow-hidden border-t border-line md:hidden"
            initial={reduceMotion ? false : {opacity: 0, y: -6}}
            animate={{opacity: 1, y: 0}}
            exit={reduceMotion ? {opacity: 1} : {opacity: 0, y: -6}}
            transition={{duration: 0.24, ease: [0.2, 0.7, 0.3, 1]}}
          >
            <div className="bt-container flex flex-col gap-1 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  prefetch="intent"
                  onClick={() => setOpen(false)}
                  className="bt-nav-link rounded-control px-3 py-3 text-base font-medium hover:bg-ink/5"
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href="/productos"
                variant="primary"
                size="lg"
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                Comprar
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

// Kept for compatibility with PageLayout's MobileMenuAside import.
// The marketing header provides its own mobile menu, so this renders nothing.
export function HeaderMenu(_props: {
  menu?: unknown;
  viewport?: string;
  primaryDomainUrl?: string;
  publicStoreDomain?: string;
}) {
  return null;
}
