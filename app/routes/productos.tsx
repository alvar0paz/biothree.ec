import {Money} from '@shopify/hydrogen';
import {pageMeta} from '~/lib/seo';
import {Link, useLoaderData} from 'react-router';
import type {Route} from './+types/productos';
import {ProductGrid} from '~/components/marketing/ProductGrid';
import {ProductDetails} from '~/components/marketing/ProductDetails';
import {ShippingInfo} from '~/components/marketing/ShippingInfo';
import {SectionLabel} from '~/components/marketing/SectionLabel';
import {shipping} from '~/data/shipping';
import {productosPage} from '~/data/copy';
import {loadPresentations} from '~/lib/biothree';

export const meta: Route.MetaFunction = () =>
  pageMeta({
    title: 'Biothree en tabletas y sobres | Ecuador',
    description:
      'Compara las presentaciones de Biothree, consulta las indicaciones de uso y conoce las opciones de envío en Ecuador.',
    path: '/productos',
  });

export async function loader({context}: Route.LoaderArgs) {
  // Live price + stock for the two presentations. Never throws: an empty
  // Shopify admin yields variant: null and the cards fall back to Instagram.
  return {
    presentations: await loadPresentations(context.storefront, context.env),
  };
}

export default function Productos() {
  const {presentations} = useLoaderData<typeof loader>();

  return (
    <div className="biothree">
      <section className="bt-page-heading">
        <div className="bt-container bt-section-compact grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-x-16">
          <div className="flex flex-col items-start gap-3">
            <SectionLabel index="01">{productosPage.eyebrow}</SectionLabel>
            <h1 className="bt-h1 text-ink">{productosPage.heroTitle}</h1>
          </div>

          <nav
            aria-label="Ver precios y elegir presentación"
            className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            {presentations.map(({id, tagline, image, format, variant}) => (
              <Link
                key={id}
                to={`#product-${id}`}
                className="group flex min-w-0 flex-col items-start border-b border-ink/30 pb-3 text-ink hover:border-purple"
              >
                <img
                  src={image}
                  alt=""
                  className="mb-3 aspect-[2.4] w-full object-contain object-left-bottom"
                />
                <span className="flex w-full items-baseline justify-between gap-1 text-xl font-bold group-hover:underline">
                  <span>
                    <span className="sr-only">Ver </span>
                    {tagline}
                  </span>
                  <span aria-hidden="true" className="text-base">
                    ↓
                  </span>
                </span>
                <span className="mb-3 mt-1 text-sm text-muted">{format}</span>
                <span className="mt-auto flex flex-wrap items-baseline gap-x-1.5">
                  {variant ? (
                    <>
                      <span className="bt-price font-semibold">
                        <Money as="span" data={variant.price} />
                      </span>
                      <span className="text-sm text-muted">por caja</span>
                    </>
                  ) : (
                    <span className="text-sm">Consultar disponibilidad</span>
                  )}
                </span>
                {variant && !variant.availableForSale && (
                  <span className="text-sm text-muted">Agotado</span>
                )}
              </Link>
            ))}
          </nav>

          <Link
            to="#envios"
            className="inline-flex min-h-11 max-w-fit items-center text-sm text-ink underline underline-offset-4"
          >
            {shipping.promotion}
          </Link>
        </div>
      </section>

      <section className="bt-band bt-shop-section">
        <div className="bt-container bt-section-compact">
          <h2 className="sr-only">Detalles de cada presentación</h2>
          <ProductGrid presentations={presentations} />
        </div>
      </section>

      <ProductDetails />
      <ShippingInfo />

      {/* Disclaimer */}
      <section>
        <div className="bt-container-narrow py-12">
          <p className="bt-legal-note mx-auto max-w-[64ch] text-center">
            {productosPage.disclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
