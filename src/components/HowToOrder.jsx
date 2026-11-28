import { steps, stepsSection } from '../data/site.js';
import { getIcon } from '../lib/icons.js';

export default function HowToOrder() {
  return (
    <section className="section section--tint" id="como-pedir" aria-labelledby="como-pedir-title">
      <div className="container">
        <h2 id="como-pedir-title" className="section__title section__title--center" data-reveal>
          {stepsSection.title}
        </h2>

        <ol className="steps" data-reveal>
          {steps.map((s, i) => {
            const Icon = getIcon(s.icon);
            return (
              <li key={s.title} className="step" data-reveal style={{ '--i': i }}>
                <span className="step__icon">
                  <Icon size={28} weight="duotone" aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
