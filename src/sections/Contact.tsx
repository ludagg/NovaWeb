import { useMagnetic } from '../lib/useMagnetic';
import { RevealText } from '../components/RevealText';

export function Contact() {
  const btnRef = useMagnetic<HTMLAnchorElement>(0.5);

  return (
    <section id="contact" className="section contact">
      <div className="eyebrow">
        <span className="label">04 — Contact</span>
      </div>

      <RevealText
        as="h2"
        className="contact__title display"
        text="Construisons le prochain signal."
      />

      <div className="contact__cta">
        <a
          ref={btnRef}
          href="mailto:sepogonangabang@gmail.com"
          data-magnetic
          className="contact__button display"
        >
          <span>Travaillons ensemble</span>
        </a>
      </div>

      <footer className="contact__footer">
        <div className="contact__links">
          <a href="mailto:sepogonangabang@gmail.com" data-magnetic>
            Email
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" data-magnetic>
            GitHub
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" data-magnetic>
            LinkedIn
          </a>
        </div>
        <div className="contact__sign">
          <span className="label">Ludovic · LuvviX · Douala</span>
          <span className="label">© {new Date().getFullYear()} — Signal from Douala to the world</span>
        </div>
      </footer>
    </section>
  );
}
