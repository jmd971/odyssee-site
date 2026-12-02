import { IMAGES, type Visuel } from './images'

/**
 * Pièces mises en avant avec leur prix sur /boutique.
 *
 * Le reste du site montre des galeries sans prix parce que le stock tourne.
 * Ici, c'est l'inverse : prix et tailles sont donnés par Béatrice, pièce par
 * pièce. Quand une pièce est vendue, on la retire de cette liste, on ne la
 * laisse pas affichée « au cas où ».
 */
export type Piece = {
  /** Sert d'ancre dans la page : /boutique#robe-vichy-bleue */
  id: string
  nom: string
  visuel: Visuel
  /** En euros, TTC. */
  prix: number
  /** Absent quand la taille n'a pas été donnée : on ne l'invente pas. */
  tailles?: string
  /** Genre du nom, pour les messages WhatsApp (« la robe », « le dos nu »). Féminin par défaut. */
  genre?: 'm' | 'f'
  /** Une même pièce en plusieurs coloris : une photo par coloris, `visuel` sert d'aperçu. */
  coloris?: { nom: string; visuel: Visuel }[]
  createur?: string
  description: string
  /** Accessoires portés sur la photo et vendus séparément. */
  accessoires?: { nom: string; prix: number }[]
}

export const NOUVEAUTES: Piece[] = [
  {
    id: 'chemise-aile-perlee',
    nom: 'Chemise à épaule ornée',
    visuel: IMAGES.chemiseAileBleuCiel,
    prix: 109,
    tailles: 'Taille unique',
    coloris: [
      { nom: 'Bleu ciel', visuel: IMAGES.chemiseAileBleuCiel },
      { nom: 'Blanc', visuel: IMAGES.chemiseAileBlanche },
      { nom: 'Noir', visuel: IMAGES.chemiseAileNoire },
    ],
    description:
      'Chemise à manches longues, épaule ornée d’une aile en perles. Taille unique, disponible en trois coloris : bleu ciel, blanc et noir.',
  },
  {
    id: 'robe-wax-glamethnik',
    nom: 'Robe unique en wax',
    visuel: IMAGES.robeWaxGlamEthnik,
    prix: 120,
    tailles: 'Taille 38/40',
    createur: 'GlamEthnik',
    description:
      'Robe en wax à motif d’étoiles rouge, orange et or, de la marque GlamEthnik. Pièce unique.',
  },
  {
    id: 'boucles-cuir-sando',
    nom: 'Boucles d’oreilles en cuir',
    visuel: IMAGES.bouclesCuirSando,
    prix: 59,
    createur: 'SANDO',
    description:
      'Grandes boucles rondes en cuir rouge à paillettes dorées, de la créatrice SANDO (@sando.bijou).',
  },
  {
    id: 'dos-nu-coton',
    nom: 'Dos nu en coton',
    genre: 'm',
    visuel: IMAGES.ensembleDosNuShort,
    prix: 48,
    description:
      'Dos nu noué en coton bleu clair, présenté avec le short assorti et le cabas Sand Beach (cœur léopard, inscription dorée).',
    accessoires: [
      { nom: 'Short', prix: 54 },
      { nom: 'Sac Sand Beach', prix: 65 },
    ],
  },
  {
    id: 'robe-vichy-bleue',
    nom: 'Robe vichy bleue',
    visuel: IMAGES.robeVichyBleue,
    prix: 110,
    tailles: 'Tailles S, M et L',
    description:
      'Robe ample en vichy bleu et blanc.',
    accessoires: [
      { nom: 'Collier pompon', prix: 42 },
      { nom: 'Sautoir', prix: 45 },
    ],
  },
  {
    id: 'robe-fuchsia-glam-ethnik',
    nom: 'Robe longue fuchsia',
    visuel: IMAGES.robeFuchsiaGlamEthnik,
    prix: 140,
    tailles: 'Taille unique',
    createur: 'GlamEthnik',
    description:
      'Robe longue rose fuchsia, sans manches, de la marque GlamEthnik. Pièce unique.',
  },
]
