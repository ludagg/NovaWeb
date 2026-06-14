import { RevealText } from '../components/RevealText';

export function About() {
  return (
    <section id="about" className="section about">
      <div className="eyebrow">
        <span className="label">01 — À propos</span>
      </div>

      <RevealText
        as="h2"
        className="about__statement display"
        text="Je construis des produits qui scalent — du premier commit jusqu’aux mains des utilisateurs."
      />

      <div className="about__grid">
        <div className="about__col">
          <RevealText
            className="about__body"
            text="Basé à Douala, je suis software engineer et fondateur de LuvviX. Mon terrain de jeu : les systèmes qui demandent de la rigueur d’ingénierie et une vision produit — backends, données temps réel, expériences."
          />
        </div>
        <div className="about__col">
          <RevealText
            className="about__body"
            text="Mon ambition est globale : prouver qu’une tech construite en Afrique peut rivaliser au niveau mondial, et porter des standards d’exécution sans compromis."
          />
        </div>
      </div>
    </section>
  );
}
