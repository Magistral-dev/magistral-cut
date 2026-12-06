export type ProjectStatus = 'inspiration' | 'concept' | 'prototype'
export type ProjectCategory = 'software' | 'network' | 'security' | 'automation' | 'iot' | 'furniture'

export type Project = {
  id: string
  category: ProjectCategory
  status: ProjectStatus
  title: { fr: string; en: string }
  description: { fr: string; en: string }
  image: string
}

export const projects: Project[] = [
  { id:'interface-software', category:'software', status:'concept', title:{fr:'Interface métier intelligente',en:'Smart business interface'}, description:{fr:'Concept d’application centrée sur l’organisation, l’automatisation et la lecture des données.',en:'Application concept focused on organisation, automation and data visualisation.'}, image:'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85' },
  { id:'network-lab', category:'network', status:'inspiration', title:{fr:'Architecture réseau',en:'Network architecture'}, description:{fr:'Inspiration technique illustrant une infrastructure LAN structurée et segmentée.',en:'Technical inspiration illustrating a structured, segmented LAN infrastructure.'}, image:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85' },
  { id:'security-view', category:'security', status:'inspiration', title:{fr:'Surveillance intelligente',en:'Smart surveillance'}, description:{fr:'Image d’inspiration pour les principes de supervision et de sécurisation des espaces.',en:'Inspiration image for space supervision and security principles.'}, image:'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=85' },
  { id:'smart-room', category:'automation', status:'concept', title:{fr:'Habitat automatisé',en:'Automated living space'}, description:{fr:'Concept d’environnement connecté reliant éclairage, confort et scénarios simples.',en:'Connected environment concept linking lighting, comfort and simple scenarios.'}, image:'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=85' },
  { id:'iot-prototype', category:'iot', status:'prototype', title:{fr:'Prototype de supervision IoT',en:'IoT supervision prototype'}, description:{fr:'Maquette expérimentale destinée à illustrer la collecte et la visualisation de données.',en:'Experimental model for illustrating data collection and visualisation.'}, image:'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85' },
  { id:'furniture-concept', category:'furniture', status:'concept', title:{fr:'Dressing sur mesure',en:'Bespoke wardrobe'}, description:{fr:'Concept d’optimisation d’un espace de rangement avec finitions contemporaines.',en:'Storage optimisation concept with contemporary finishes.'}, image:'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=85' },
]
