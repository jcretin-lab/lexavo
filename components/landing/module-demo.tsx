'use client'

import { useId, useRef, useState } from 'react'
import './module-demo.css'

// Démonstration du module, à essayer : rien n'est envoyé ni conservé.
// Les écrans reprennent les fonctions réelles du module (mode édition, blog, référencement).
// Le cabinet Delmas est fictif : la mention sous la fenêtre le précise.

const ONGLETS = [
  {
    id: 'textes',
    titre: 'Vos textes',
    texte: 'Un horaire change, un collaborateur arrive : vous cliquez sur le texte, vous le modifiez, vous sauvegardez.',
    forfait: 'Tous les forfaits',
  },
  {
    id: 'blog',
    titre: 'Votre blog',
    texte: 'Un arrêt vient de tomber : vous collez votre commentaire et vous le publiez le jour même, ou à la date choisie.',
    forfait: 'Cabinet',
  },
  {
    id: 'google',
    titre: 'Google et les IA',
    texte: 'Vous réglez chaque page et vous voyez l’aperçu Google en direct.',
    forfait: 'Cabinet',
  },
] as const

const TEXTES_INITIAUX = {
  titre: 'Droit immobilier et copropriété.',
  intro: 'Maître Delmas vous conseille et vous défend à Paris.',
}

function VueTextes() {
  const id = useId()
  const [publie, setPublie] = useState(TEXTES_INITIAUX)
  const [saisie, setSaisie] = useState(TEXTES_INITIAUX)
  const [sauve, setSauve] = useState(false)
  const modifie = saisie.titre !== publie.titre || saisie.intro !== publie.intro

  const changer = (champ: keyof typeof TEXTES_INITIAUX, valeur: string) => {
    setSaisie((s) => ({ ...s, [champ]: valeur }))
    setSauve(false)
  }

  return (
    <>
      <div className="lx-essai__edition">
        <span role="status">
          <b>Mode édition</b>
          {modifie && ' · modifications non sauvegardées'}
          {!modifie && sauve && ' · en ligne'}
        </span>
        <span className="lx-essai__actions">
          <button type="button" disabled={!modifie} onClick={() => setSaisie(publie)}>Annuler</button>
          <button type="button" className="est-principal" disabled={!modifie} onClick={() => { setPublie(saisie); setSauve(true) }}>Sauvegarder</button>
        </span>
      </div>
      <div className="lx-essai__page">
        <p className="lx-essai__cabinet">Cabinet Delmas</p>
        <label className="lx-essai__cache" htmlFor={`${id}-titre`}>Titre de la page</label>
        <textarea id={`${id}-titre`} className="lx-essai__titre" rows={2} maxLength={70} value={saisie.titre} onChange={(e) => changer('titre', e.target.value)} />
        <label className="lx-essai__cache" htmlFor={`${id}-intro`}>Texte d’introduction</label>
        <textarea id={`${id}-intro`} className="lx-essai__intro" rows={3} maxLength={160} value={saisie.intro} onChange={(e) => changer('intro', e.target.value)} />
        <p className="lx-essai__aide">Cliquez sur le titre ou le texte pour le modifier.</p>
      </div>
    </>
  )
}

function VueBlog() {
  const id = useId()
  const [titre, setTitre] = useState('Copropriété : contester une décision d’assemblée générale')
  const [statut, setStatut] = useState<'brouillon' | 'publie'>('brouillon')
  const [date, setDate] = useState<'aujourdhui' | 'lundi'>('aujourdhui')

  const etat =
    statut === 'brouillon'
      ? 'Brouillon, invisible sur le site'
      : date === 'lundi'
        ? 'Programmé, en ligne lundi prochain'
        : 'En ligne'

  return (
    <div className="lx-essai__formulaire">
      <label htmlFor={`${id}-titre`}>Titre de l’article</label>
      <input id={`${id}-titre`} type="text" maxLength={90} value={titre} onChange={(e) => setTitre(e.target.value)} />

      <div className="lx-essai__duo">
        <fieldset>
          <legend>Statut</legend>
          <div className="lx-essai__choix">
            <label><input type="radio" name={`${id}-statut`} checked={statut === 'brouillon'} onChange={() => setStatut('brouillon')} /><span>Brouillon</span></label>
            <label><input type="radio" name={`${id}-statut`} checked={statut === 'publie'} onChange={() => setStatut('publie')} /><span>Publié</span></label>
          </div>
        </fieldset>
        <fieldset>
          <legend>Date</legend>
          <div className="lx-essai__choix">
            <label><input type="radio" name={`${id}-date`} checked={date === 'aujourdhui'} onChange={() => setDate('aujourdhui')} /><span>Aujourd’hui</span></label>
            <label><input type="radio" name={`${id}-date`} checked={date === 'lundi'} onChange={() => setDate('lundi')} /><span>Lundi prochain</span></label>
          </div>
        </fieldset>
      </div>

      <div className="lx-essai__resultat">
        <span>Sur votre site</span>
        <p className="lx-essai__article">{titre || 'Titre de l’article'}</p>
        <p className={`lx-essai__etat${statut === 'publie' ? ' est-publie' : ''}`} role="status">{etat}</p>
      </div>
    </div>
  )
}

function VueGoogle() {
  const id = useId()
  const [titre, setTitre] = useState('Avocat en droit immobilier à Paris | Cabinet Delmas')
  const [description, setDescription] = useState('Copropriété, baux, vente : le cabinet Delmas vous conseille et vous défend à Paris. Prenez rendez-vous.')

  return (
    <div className="lx-essai__formulaire">
      <label htmlFor={`${id}-titre`}>Titre <span>{titre.length} / 70</span></label>
      <input id={`${id}-titre`} type="text" maxLength={70} value={titre} onChange={(e) => setTitre(e.target.value)} />

      <label htmlFor={`${id}-desc`}>Description <span>{description.length} / 160</span></label>
      <textarea id={`${id}-desc`} rows={3} maxLength={160} value={description} onChange={(e) => setDescription(e.target.value)} />

      <div className="lx-essai__resultat">
        <span>Aperçu Google</span>
        <p className="lx-essai__url">delmas-avocat.fr</p>
        <p className="lx-essai__lien">{titre || 'Titre de la page'}</p>
        <p className="lx-essai__desc">{description || 'Description de la page'}</p>
      </div>
      <p className="lx-essai__aide">Vous ajoutez aussi des questions et réponses destinées aux assistants IA.</p>
    </div>
  )
}

export function ModuleDemo() {
  const base = useId()
  const [actif, setActif] = useState(0)
  const boutons = useRef<(HTMLButtonElement | null)[]>([])

  const auClavier = (e: React.KeyboardEvent) => {
    const n = ONGLETS.length
    const cible =
      e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (actif + 1) % n
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (actif + n - 1) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : null
    if (cible === null) return
    e.preventDefault()
    setActif(cible)
    boutons.current[cible]?.focus()
  }

  return (
    <div className="lx-essai">
      <div className="lx-essai__onglets" role="tablist" aria-label="Le module, par fonction" onKeyDown={auClavier}>
        {ONGLETS.map((o, i) => (
          <button
            key={o.id}
            ref={(el) => { boutons.current[i] = el }}
            type="button"
            role="tab"
            id={`${base}-o-${o.id}`}
            aria-selected={actif === i}
            aria-controls={`${base}-p-${o.id}`}
            tabIndex={actif === i ? 0 : -1}
            className="lx-essai__onglet"
            onClick={() => setActif(i)}
          >
            <span className="lx-essai__nom">{o.titre}</span>
            <span className="lx-essai__texte">{o.texte}</span>
            <span className="lx-essai__forfait">{o.forfait === 'Cabinet' ? 'Forfait Cabinet' : o.forfait}</span>
          </button>
        ))}
      </div>

      <div>
        <div className="lx-essai__fenetre">
          <div className="lx-essai__barre" aria-hidden>
            <i /><i /><i />
            <span>delmas-avocat.fr/admin</span>
          </div>
          {/* Les trois vues restent montées : la saisie du visiteur est gardée d'un onglet à l'autre. */}
          {ONGLETS.map((o, i) => (
            <div key={o.id} role="tabpanel" id={`${base}-p-${o.id}`} aria-labelledby={`${base}-o-${o.id}`} hidden={actif !== i} className="lx-essai__vue">
              {o.id === 'textes' && <VueTextes />}
              {o.id === 'blog' && <VueBlog />}
              {o.id === 'google' && <VueGoogle />}
            </div>
          ))}
        </div>
        <p className="lx-mention">Démonstration simplifiée, cabinet fictif : rien de ce que vous écrivez ici n’est enregistré. Les 5 minutes portent sur la mise en ligne, le temps de rédaction reste le vôtre.</p>
      </div>
    </div>
  )
}
