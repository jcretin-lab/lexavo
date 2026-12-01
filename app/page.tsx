import Image from 'next/image'
import Link from 'next/link'
import '@/components/landing/landing.css'
import { LandingNav } from '@/components/landing/landing-nav'
import { LandingFooter } from '@/components/landing/landing-footer'
import { LandingEffets } from '@/components/landing/landing-effets'
import { FaqAccordion } from '@/components/landing/faq-accordion'
import { Complements } from '@/components/landing/complements'
import { TitreFrappe } from '@/components/landing/titre-frappe'
import { Sceau } from '@/components/landing/sceau'
import { ModuleDemo } from '@/components/landing/module-demo'
import { VideoCitation } from '@/components/landing/video-citation'
import { EMAIL_CONTACT, FORFAITS, MENTION_TVA } from '@/lib/offre'

import photoHologramme from '@/public/photos/colonnes-scan-hologramme.jpg'
import photoColonnes from '@/public/photos/colonnes-scan-photo.jpg'
import gravureJustice from '@/public/photos/justitia.webp'
import photoRue from '@/public/photos/rue-paris.jpg'
import photoJulien from '@/public/photos/julien.jpg'

/* ── Contenus ────────────────────────────────────────── */
const CONSTATS = [
  {
    titre: 'Un module conçu pour vous',
    texte: "J'ai développé mon propre outil d'administration. Vous modifiez vos pages, vos horaires ou vos honoraires en quelques clics, et vous réglez le référencement SEO et GEO de chaque page. Sans abonnement, sans webmaster.",
  },
  {
    titre: 'Votre cabinet, trouvé et compris',
    texte: "Avant d'appeler un avocat, beaucoup de clients consultent son site. Un site clair, rapide et lisible sur téléphone leur dit qui vous êtes, ce que vous faites et comment vous joindre.",
  },
  {
    titre: 'Un blog pour montrer votre expertise',
    texte: 'Commenter une réforme, expliquer une procédure, réagir à une décision : publier régulièrement démontre votre compétence, sans démarchage, et nourrit votre référencement.',
  },
  {
    titre: 'Des options selon vos besoins',
    texte: 'Site traduit en plusieurs langues, paiement de consultation en ligne, prise de rendez-vous, espace documents : j’ajoute ce dont votre cabinet a besoin.',
  },
]

// « La méthode » : quatre étapes à la première personne (Julien), chacune avec son pictogramme.
const ICONES_METHODE = {
  interlocuteur: (
    <>
      <circle cx="9" cy="8" r="3.25" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M15 3.5h6v4.5h-2.5L16.5 10V8H15z" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <path d="M5 20.5l8-8 3 3-8 8H5z" />
    </>
  ),
  module: (
    <>
      <rect x="4" y="4.5" width="16" height="11" rx="1" />
      <path d="M2 19h20" />
      <path d="M12 7.5V10l1.75 1.25" />
    </>
  ),
  paiement: (
    <>
      <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v8a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2z" />
      <text x="12" y="14.5" textAnchor="middle" fontSize="7" fontWeight="600" fill="currentColor" stroke="none">1×</text>
    </>
  ),
}

const METHODE = [
  {
    icone: ICONES_METHODE.interlocuteur,
    titre: 'Un seul interlocuteur',
    texte: 'Du devis à la mise en ligne, c’est avec moi que vous échangez. Personne d’autre.',
  },
  {
    icone: ICONES_METHODE.image,
    titre: 'Un site à votre image',
    texte: 'Je dessine votre site avec vous : vos couleurs, vos pages, votre ton. Pas un modèle.',
  },
  {
    icone: ICONES_METHODE.module,
    titre: 'En ligne : module intégré',
    texte: 'Une modification, un article de blog : vous le publiez vous-même en moins de 5 minutes. Pas de demande, pas d’allers-retours.',
  },
  {
    icone: ICONES_METHODE.paiement,
    titre: 'Payé une fois',
    texte: 'Un prix fixé au devis, réglé une fois. Sans abonnement.',
  },
]

// « Moins de 5 minutes » : comparaison agence / module sur deux cas concrets.
// Les 5 minutes portent sur la mise en ligne, pas sur la rédaction (voir la note sous la section).
const CAS_MODULE = [
  {
    cas: 'Une modification',
    exemple: 'Un collaborateur rejoint le cabinet.',
    agence: [
      'Vous écrivez un e-mail : nom, photo, parcours, domaines.',
      'Vous attendez que la page soit faite.',
      'Une date est fausse, un titre mal formulé : vous renvoyez une correction.',
      'Vous attendez encore, vous relisez, vous recevez la facture.',
    ],
    dureeAgence: 'Plusieurs jours, plusieurs échanges',
    module: ['Vous ajoutez la fiche du collaborateur.', 'Vous voyez le résultat directement sur la page.', 'Vous sauvegardez : c’est en ligne.'],
    dureeModule: 'Moins de 5 minutes',
  },
  {
    cas: 'Un article de blog',
    exemple: 'Un arrêt important vient de tomber dans votre matière.',
    agence: [
      'Vous envoyez votre commentaire en pièce jointe.',
      'L’agence le met en page et choisit un titre.',
      'Un terme juridique a été modifié : vous corrigez, vous relisez.',
      'L’article paraît quand l’actualité est déjà passée.',
    ],
    dureeAgence: 'Après l’actualité',
    module: ['Vous collez votre texte et ajoutez un titre.', 'Vous réglez son titre et sa description pour Google.', 'Vous publiez.'],
    dureeModule: 'En ligne le jour même',
  },
]

const FAQ_LANDING = [
  {
    q: 'Combien de temps faut-il pour avoir mon site ?',
    r: "Comptez deux semaines pour le forfait Essentiel et trois à quatre semaines pour le forfait Cabinet, à partir de l'entretien de lancement. Le délai dépend surtout de vos relectures : le devis comprend un calendrier précis.",
  },
  {
    q: 'Le site respectera-t-il les règles de la profession ?',
    r: "Chaque site tient compte des règles de communication de l'avocat (RIN, article 10) : nom de domaine, mentions, spécialisations, honoraires. Vous validez chaque page avant la mise en ligne et vous restez responsable de votre communication auprès de votre Ordre.",
  },
  {
    q: 'Le site m’appartient-il ?',
    r: "Oui. Le nom de domaine est enregistré à votre nom et le site vous appartient une fois réglé. Vous ne payez aucun abonnement à Lexavo. Seuls restent à votre charge l'hébergement et le nom de domaine, payés directement au fournisseur.",
  },
  {
    q: 'Pourrai-je modifier le site moi-même ?',
    r: "Oui. Votre site est livré avec un espace d'administration simple : vous modifiez vos textes et, avec le forfait Cabinet, publiez des articles de blog et réglez le référencement SEO et GEO de chaque page, quand vous le souhaitez.",
  },
  {
    q: 'J’ai déjà un site. Pouvez-vous le refaire ?',
    r: "Oui. Je conserve ce qui fonctionne (textes, adresse, référencement acquis) et je mets en place les redirections pour préserver votre position sur Google.",
  },
  {
    q: 'Comment se passe le paiement ?',
    r: "40 % à la signature du devis, le solde à la mise en ligne. Ensuite, aucun abonnement.",
  },
]

/* ── Données structurées (schema.org) pour Google et les IA ── */
const prixEnNombre = (prix: string) => Number(prix.replace(/[^\d]/g, ''))

const DONNEES_STRUCTUREES = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.lexavo.fr/#lexavo',
      name: 'Lexavo',
      url: 'https://www.lexavo.fr',
      email: EMAIL_CONTACT,
      description:
        "Création de sites internet pour avocats, sans abonnement : design travaillé avec le cabinet, module pour modifier les textes, référencement SEO et GEO, hébergement et nom de domaine au nom de l'avocat.",
      areaServed: { '@type': 'Country', name: 'France' },
      knowsAbout: ['Création de site internet pour avocat', 'Référencement SEO', 'GEO (référencement dans les IA)', "Règles de communication de l'avocat"],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Forfaits de création de site pour avocat',
        itemListElement: FORFAITS.filter((f) => prixEnNombre(f.prix) > 0).map((f) => ({
          '@type': 'Offer',
          name: `Forfait ${f.nom}`,
          description: `${f.accroche} ${f.inclus.join(' ; ')}.`,
          url: `https://www.lexavo.fr/contact?forfait=${f.id}`,
          priceSpecification: {
            '@type': 'PriceSpecification',
            price: prixEnNombre(f.prix),
            priceCurrency: 'EUR',
          },
          itemOffered: { '@type': 'Service', name: `Site internet pour avocat, forfait ${f.nom}`, provider: { '@id': 'https://www.lexavo.fr/#lexavo' } },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_LANDING.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.r },
      })),
    },
  ],
}

/* ── Page ────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="lx">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DONNEES_STRUCTUREES).replace(/</g, '\\u003c') }}
      />
      <LandingEffets />
      <LandingNav solide />

      {/* ══ Hero ═══════════════════════════════════════════ */}
      <section className="lx-hero">
        {/* La feuille d'acte : papier, lignes réglées et double marge dorée */}
        <div className="lx-acte" aria-hidden="true" />
        {/* Justitia en filigrane : « Iustitia », gravure d'après Hendrick Goltzius (v. 1585-1637), Rijksmuseum RP-P-1882-A-6499, domaine public (CC0) */}
        <div className="lx-justice" aria-hidden="true">
          <Image src={gravureJustice} alt="" fill sizes="(min-width: 768px) 30vw, 60vw" />
        </div>

        <div className="lx-wrap lx-hero__contenu">
          <p className="lx-hero__accroche">Création de sites internet pour avocats</p>
          <TitreFrappe
            className="lx-display"
            fixe="Le site de votre cabinet,"
            corrections={[
              { faux: 'avec abonnement', vrai: 'sans abonnement' },
              { faux: 'introuvable sur Google', vrai: 'prêt pour Google et les IA' },
              { faux: 'dépendant d’un webmaster', vrai: 'modifiable en quelques clics' },
            ]}
          />
          <p className="lx-hero__texte">
            Livré clé en main. Ensuite, vous n&apos;attendez plus personne.
          </p>
        </div>

        {/* Trois sceaux apposés au bas de la feuille, à cheval sur la section suivante */}
        <div className="lx-hero__pied">
          <div className="lx-sceaux">
            <Sceau id="sceau-devis" centre="48 h" sousCentre="devis" anneau="pour recevoir votre devis · sans engagement · " texteAccessible="48 h pour recevoir votre devis, sans engagement." />
            <Sceau id="sceau-delai" centre="3" sousCentre="semaines" anneau="pour être en ligne · site livré clé en main · " texteAccessible="3 semaines pour être en ligne, site livré clé en main." />
            <Sceau id="sceau-module" centre="Module" sousCentre="inclus" anneau="textes · blog · SEO et GEO · gérés par vous · " texteAccessible="Module inclus : textes, blog, SEO et GEO, gérés par vous." />
          </div>
        </div>
      </section>

      {/* ══ Constat ════════════════════════════════════════ */}
      <section className="lx-constat">
        <div className="lx-wrap lx-constat__mise">
          <div className="lx-constat__texte">
            <p className="lx-constat__phrase lx-reveal">
              L&apos;IA accélère mon travail. Vous payez <em>le juste prix</em>.
            </p>
            <div className="lx-constat__grille">
              {CONSTATS.map(({ titre, texte }) => (
                <div key={titre} className="lx-reveal">
                  <h3>{titre}</h3>
                  <p>{texte}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Le palais en hologramme (généré avec Higgsfield à partir de la photo des colonnes). La ligne dorée balaie l'image :
              au-dessus, l'hologramme ; en dessous, la photo d'origine. Les deux fichiers sont alignés et recadrés à l'identique. */}
          <div className="lx-constat__photo lx-scan lx-reveal-image">
            <Image src={photoHologramme} alt="Palais de justice à colonnes, alternant entre une photographie et sa version en hologramme de lumière dorée" fill sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" />
            <div className="lx-scan__photo" aria-hidden="true">
              <Image src={photoColonnes} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" placeholder="blur" />
            </div>
            <div className="lx-scan__ligne" aria-hidden="true" />
            <span className="lx-scan__coin lx-scan__coin--hg" aria-hidden="true" />
            <span className="lx-scan__coin lx-scan__coin--hd" aria-hidden="true" />
            <span className="lx-scan__coin lx-scan__coin--bg" aria-hidden="true" />
            <span className="lx-scan__coin lx-scan__coin--bd" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ══ La méthode : quatre étapes reliées, à la première personne ══ */}
      <section id="methode" className="lx-methode">
        {/* Portrait de Julien en filigrane, fondu dans le bleu nuit */}
        <div className="lx-methode__portrait" aria-hidden="true">
          <Image src={photoJulien} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" placeholder="blur" />
        </div>
        <div className="lx-wrap lx-methode__contenu">
          <h2 className="lx-h2 lx-reveal">La méthode.</h2>
          <p className="lx-lead lx-reveal">
            Je suis Julien. C&apos;est moi que vous aurez en face de vous, à chaque étape.
          </p>
          <ol className="lx-methode__frise">
            {METHODE.map(({ icone, titre, texte }, i) => (
              <li key={titre} className="lx-methode__etape lx-reveal">
                <div className="lx-methode__repere">
                  <span className="lx-methode__icone">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                      {icone}
                    </svg>
                  </span>
                  <span className="lx-methode__num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{titre}</h3>
                <p>{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══ Le module : démonstration à essayer ══ */}
      <section id="module" className="lx-outil">
        <div className="lx-wrap">
          <h2 className="lx-h2 lx-reveal">Essayez le module.</h2>
          <p className="lx-lead lx-reveal">
            C&apos;est l&apos;outil que je livre avec votre site. Vous travaillez directement sur vos pages, sans rien installer et sans connaissance technique. Un mode d&apos;emploi est intégré.
          </p>
          <ModuleDemo />
        </div>
      </section>

      {/* ══ Moins de 5 minutes : agence ou webmaster face au module ══ */}
      <section className="lx-cinq">
        <div className="lx-wrap">
          <h2 className="lx-h2 lx-reveal">Une modification&nbsp;? Moins de 5&nbsp;minutes.</h2>
          <p className="lx-lead lx-reveal">
            Ce qui prend du temps, ce n&apos;est pas d&apos;écrire trois lignes&nbsp;: c&apos;est de les faire écrire par quelqu&apos;un d&apos;autre.
            Vous relisez déjà tout ce qui paraît en votre nom. Avec votre module, vous le publiez directement.
          </p>

          <div className="lx-cinq__cas">
            {CAS_MODULE.map((c) => (
              <article key={c.cas} className="lx-cinq__carte lx-reveal">
                <header className="lx-cinq__entete">
                  <h3>{c.cas}</h3>
                  <p>{c.exemple}</p>
                </header>
                <div className="lx-cinq__duo">
                  <div className="lx-cinq__col lx-cinq__col--agence">
                    <span className="lx-cinq__qui">Avec une agence ou un webmaster</span>
                    <ol>{c.agence.map((e) => <li key={e}>{e}</li>)}</ol>
                    <p className="lx-cinq__duree">{c.dureeAgence}</p>
                  </div>
                  <div className="lx-cinq__col lx-cinq__col--module">
                    <span className="lx-cinq__qui">Avec votre module Lexavo</span>
                    <ol>{c.module.map((e) => <li key={e}>{e}</li>)}</ol>
                    <p className="lx-cinq__duree">{c.dureeModule}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="lx-mention lx-reveal">
            Les 5 minutes portent sur la mise en ligne&nbsp;: le temps de rédaction reste le vôtre. Le blog et le référencement page par page sont inclus dans le forfait Cabinet.
          </p>
        </div>
      </section>

      {/* ══ Vidéo d'ambiance (rendez-vous avocate / client, de jour, générée par IA) + citation ══ */}
      <VideoCitation src="/videos/rendez-vous.mp4" poster="/videos/rendez-vous.jpg" />

      {/* ══ Forfaits ═══════════════════════════════════════ */}
      <section id="forfaits" className="lx-forfaits">
        <div className="lx-wrap">
          <h2 className="lx-h2 lx-reveal">Un prix clair avant de commencer.</h2>
          <p className="lx-lead lx-reveal">Chaque projet fait l&apos;objet d&apos;un devis ferme après l&apos;entretien de lancement. Pas de frais cachés, pas de surprise à la livraison.</p>

          <div className="lx-forfaits__grille">
            {FORFAITS.map((f) => (
              <div key={f.id} className={`lx-forfait lx-reveal${f.misEnAvant ? ' lx-forfait--phare' : ''}`}>
                {f.misEnAvant && <span className="lx-forfait__badge">Le plus demandé</span>}
                <h3 className="lx-forfait__nom">{f.nom}</h3>
                <p className="lx-forfait__accroche">{f.accroche}</p>
                <p className="lx-forfait__prix">{f.prix}</p>
                <ul>{f.inclus.map((ligne) => <li key={ligne}>{ligne}</li>)}</ul>
                <p className="lx-forfait__delai">Délai : {f.delai}</p>
                <Link href={`/contact?forfait=${f.id}`} className={`lx-btn ${f.misEnAvant ? 'lx-btn--laiton' : 'lx-btn--ligne'}`}>
                  {f.id !== 'sur-mesure' ? `Demander un devis ${f.nom}` : 'Décrire mon projet'}
                </Link>
              </div>
            ))}
          </div>

          <p className="lx-mention">{MENTION_TVA}</p>
        </div>
      </section>

      {/* ══ Compléments : vidéo/photo (BipBip Productions) et veille ══ */}
      <Complements />

      {/* ══ FAQ ════════════════════════════════════════════ */}
      <section id="questions" className="lx-faq">
        <div className="lx-wrap lx-faq__grille">
          <div>
            <h2 className="lx-h2 lx-reveal">Vos questions avant de vous lancer.</h2>
            <p className="lx-lead lx-reveal">
              Une autre question ? Écrivez-moi depuis la <Link href="/contact" className="lx-lien" style={{ color: 'var(--robe)' }}>page contact</Link>, je réponds sous 48 heures ouvrées.
            </p>
          </div>
          <FaqAccordion items={FAQ_LANDING} />
        </div>
      </section>


      {/* ══ Appel final ════════════════════════════════════ */}
      <section className="lx-final">
        <div className="lx-final__image" data-parallax="0.14">
          <Image src={photoRue} alt="" fill sizes="100vw" placeholder="blur" />
        </div>
        <div className="lx-wrap lx-final__contenu">
          <h2 className="lx-display lx-reveal">Parlons de votre site.</h2>
          <p className="lx-reveal">Décrivez votre cabinet en quelques lignes : je reviens vers vous sous 48 heures ouvrées avec une proposition.</p>
          <div className="lx-reveal">
            <Link href="/contact" className="lx-btn lx-btn--laiton">
              Demander un devis gratuit <span className="lx-btn__trait" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  )
}
