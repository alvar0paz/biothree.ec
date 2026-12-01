import {Link} from 'react-router';
import {MicrobialShape} from './MicrobialShape';
import {SectionLabel} from './SectionLabel';

const strains = [
  {
    name: 'Clostridium butyricum',
    code: 'TO-A',
    kind: 'rod' as const,
    color: 'bt-strain-lilac',
  },
  {
    name: 'Enterococcus faecium',
    code: 'T-110',
    kind: 'chain' as const,
    color: 'bt-strain-coral',
  },
  {
    name: 'Bacillus subtilis',
    code: 'TO-A',
    kind: 'rod' as const,
    color: 'bt-strain-gold',
  },
];

export function FormulaSection() {
  return (
    <section id="formula" className="bt-formula-section">
      <div className="bt-container bt-section">
        <div className="bt-section-intro">
          <div>
            <SectionLabel index="01">Conoce BIO-THREE</SectionLabel>
            <h2 className="bt-h2 mt-5">
              Tres cepas.
              <br />
              Una fórmula.
            </h2>
          </div>
          <div>
            <p className="bt-lead">
              Una cepa es más que un nombre. Conocerla es el primer paso para
              entender qué contiene un probiótico.
            </p>
            <Link className="bt-text-link mt-5" to="/ciencia">
              Explora la fórmula <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="bt-strains">
          {strains.map((strain, index) => (
            <div className={`bt-strain ${strain.color}`} key={strain.name}>
              <span className="bt-strain-index">0{index + 1}</span>
              <MicrobialShape kind={strain.kind} />
              <h3>
                <i>{strain.name}</i>
                <span>{strain.code}</span>
              </h3>
            </div>
          ))}
        </div>
        <p className="bt-note mt-6 text-muted">
          Ilustraciones conceptuales. Nombres de las cepas indicados en el
          empaque.
        </p>
      </div>
    </section>
  );
}
