import type {Product} from '~/data/products';

export function SanitaryNotification({
  notification,
}: {
  notification: Product['sanitaryNotification'];
}) {
  return (
    <div className="border-t border-line py-4 text-sm text-ink">
      <p>
        Notificación sanitaria ARCSA · <strong>{notification.number}</strong>
      </p>
      <details className="mt-1">
        <summary className="cursor-pointer py-2 text-purple underline underline-offset-4">
          Cómo verificar el certificado
        </summary>
        <p className="mb-3">Ingresa estos dos códigos en el portal de la Aduana del Ecuador.</p>
        <dl className="grid gap-2">
          <div>
            <dt className="text-muted">Número de autorización de requerimiento</dt>
            <dd>{notification.requestAuthorization}</dd>
          </div>
          <div>
            <dt className="text-muted">Número de emisión</dt>
            <dd>{notification.issuanceCode}</dd>
          </div>
        </dl>
        <a
          className="inline-flex min-h-11 items-center text-purple underline underline-offset-4"
          href="https://servicios.aduana.gob.ec/servicios/ui/vue.xhtml"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar certificado en la Aduana<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </details>
    </div>
  );
}
