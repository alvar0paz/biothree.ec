import {Link} from 'react-router';
import {Button} from './Button';
import {hero, ASSETS} from '~/data/copy';

export function Hero() {
  return (
    <section className="bt-brand-hero">
      <div className="bt-container bt-brand-hero-grid">
        <div className="bt-brand-hero-copy">
          <p className="bt-origin">
            <span aria-hidden="true" /> Hecho en Japón
          </p>
          <h1 className="bt-brand-title">
            Vive a<br />
            <span>plenitud.</span>
          </h1>
          <p className="bt-lead">{hero.subtitle}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="/productos" size="lg">
              {hero.primaryCta}
            </Button>
            <Link className="bt-text-link" to="/ciencia">
              {hero.secondaryCta} <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="bt-hero-signature">
            Tres cepas. Dos presentaciones.
            <br />
            BIO-THREE en Ecuador.
          </p>
        </div>
        <div
          className="bt-hero-packs"
          aria-label="Las dos presentaciones de BIO-THREE"
        >
          <Link
            to="/productos#product-biothree-tabletas"
            className="bt-hero-pack"
          >
            <img
              src={ASSETS.productTabletas}
              alt="BIO-THREE Tabletas: empaque violeta y menta, 42 tabletas."
              width="1382"
              height="592"
              loading="eager"
            />
            <span>
              <strong>En tabletas.</strong>
              <span>
                42 tabletas <span aria-hidden="true">↗</span>
              </span>
            </span>
          </Link>
          <Link
            to="/productos#product-biothree-sobres"
            className="bt-hero-pack"
          >
            <img
              src={ASSETS.productSobres}
              alt="BIO-THREE Polvo: empaque lavanda y amarillo, 21 sobres."
              width="1807"
              height="683"
              loading="eager"
            />
            <span>
              <strong>En polvo.</strong>
              <span>
                21 sobres <span aria-hidden="true">↗</span>
              </span>
            </span>
          </Link>
        </div>
      </div>
      <div className="bt-hero-baseline bt-container">
        <span>Una nueva mirada al cuidado intestinal.</span>
        <a href="#formula">
          Conoce BIO-THREE <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
