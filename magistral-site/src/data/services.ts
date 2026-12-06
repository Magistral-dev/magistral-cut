export type Service = {
  id: string
  number: string
  title: { fr: string; en: string }
  description: { fr: string; en: string }
  offerings: { fr: string[]; en: string[] }
  problems: { fr: string; en: string }
  benefit: { fr: string; en: string }
  icon: 'code' | 'network' | 'shield' | 'home' | 'cpu' | 'furniture'
}

export const services: Service[] = [
  { id:'software', number:'01', icon:'code',
    title:{fr:'Développement logiciel',en:'Software development'},
    description:{fr:'Conception d’applications web, mobiles et desktop adaptées aux processus réels de vos activités.',en:'Design of web, mobile and desktop applications tailored to your real operating processes.'},
    offerings:{fr:['Applications web et mobiles','Applications desktop','API REST','Plateformes numériques','Logiciels métier','Automatisation des processus','Intégration IA'],en:['Web and mobile applications','Desktop applications','REST APIs','Digital platforms','Business software','Process automation','AI integration']},
    problems:{fr:'Processus dispersés, outils limités ou outils numériques qui ne correspondent pas aux usages.',en:'Scattered processes, limited tools or digital systems that do not fit real usage.'},
    benefit:{fr:'Des solutions mesurables, évolutives et conçues autour de vos objectifs.',en:'Measurable, scalable solutions designed around your objectives.'}},
  { id:'network', number:'02', icon:'network',
    title:{fr:'Réseaux & télécommunications',en:'Networks & telecommunications'},
    description:{fr:'Architecture, installation et maintenance d’infrastructures réseau fiables et sécurisées.',en:'Architecture, installation and maintenance of reliable, secure network infrastructure.'},
    offerings:{fr:['Installation de réseaux','Routeurs et switches','LAN et Wi-Fi','Architecture réseau','Maintenance','Télécommunications'],en:['Network installation','Routers and switches','LAN and Wi-Fi','Network architecture','Maintenance','Telecommunications']},
    problems:{fr:'Performances instables, couverture insuffisante ou infrastructure difficile à maintenir.',en:'Unstable performance, inadequate coverage or difficult-to-maintain infrastructure.'},
    benefit:{fr:'Une infrastructure structurée, évolutive et adaptée aux besoins du site.',en:'A structured, scalable infrastructure adapted to the environment.'}},
  { id:'security', number:'03', icon:'shield',
    title:{fr:'Sécurité électronique',en:'Electronic security'},
    description:{fr:'Solutions de sécurisation par vidéosurveillance, contrôle d’accès et supervision à distance.',en:'Security solutions based on video surveillance, access control and remote monitoring.'},
    offerings:{fr:['Vidéosurveillance','Caméras IP','Contrôle d’accès','Surveillance à distance','Systèmes de sécurisation'],en:['Video surveillance','IP cameras','Access control','Remote monitoring','Security systems']},
    problems:{fr:'Besoin de visibilité, de traçabilité et de contrôle sur les accès aux espaces.',en:'The need for visibility, traceability and control over access to spaces.'},
    benefit:{fr:'Une surveillance cohérente et évolutive, pensée selon les contraintes du site.',en:'Coherent, scalable monitoring designed around site constraints.'}},
  { id:'automation', number:'04', icon:'home',
    title:{fr:'Domotique & automatisation',en:'Home automation'},
    description:{fr:'Intégration d’équipements pour simplifier le contrôle des espaces et améliorer leur usage quotidien.',en:'Equipment integration to simplify space control and improve everyday use.'},
    offerings:{fr:['Éclairage intelligent','Automatisation d’équipements','Commande à distance','Gestion intelligente','Intégration de capteurs'],en:['Smart lighting','Equipment automation','Remote control','Smart space management','Sensor integration']},
    problems:{fr:'Gestion manuelle, équipements isolés ou usages difficiles à orchestrer.',en:'Manual management, disconnected equipment or hard-to-coordinate usage.'},
    benefit:{fr:'Plus de confort, de lisibilité et de contrôle dans les espaces équipés.',en:'Greater comfort, visibility and control across equipped spaces.'}},
  { id:'iot', number:'05', icon:'cpu',
    title:{fr:'IoT & systèmes embarqués',en:'IoT & embedded systems'},
    description:{fr:'Étude et prototypage d’objets connectés, de capteurs et de systèmes embarqués sur mesure.',en:'Research and prototyping of connected objects, sensors and tailored embedded systems.'},
    offerings:{fr:['Objets connectés','Systèmes embarqués','Microcontrôleurs','Capteurs','Collecte de données','Supervision','Prototypes intelligents'],en:['Connected objects','Embedded systems','Microcontrollers','Sensors','Data collection','Supervision','Smart prototypes']},
    problems:{fr:'Besoin de mesurer, superviser ou automatiser un environnement physique.',en:'The need to measure, supervise or automate a physical environment.'},
    benefit:{fr:'Des prototypes testables qui relient données, équipements et décisions.',en:'Testable prototypes that connect data, equipment and decisions.'}},
  { id:'furniture', number:'06', icon:'furniture',
    title:{fr:'Mobilier sur mesure',en:'Bespoke furniture'},
    description:{fr:'Conception et fabrication de rangements adaptés aux dimensions, aux usages et aux finitions souhaitées.',en:'Design and fabrication of storage adapted to dimensions, uses and preferred finishes.'},
    offerings:{fr:['Dressings','Placards','Penderies','Coiffeuses','Commodes','Meubles TV','Rangements','Mobilier connecté'],en:['Wardrobes','Closets','Dressers','Vanity units','Chests','TV units','Storage','Connected furniture']},
    problems:{fr:'Espaces contraints, rangement inefficace ou mobilier standard mal adapté.',en:'Constrained spaces, inefficient storage or poorly adapted standard furniture.'},
    benefit:{fr:'Une optimisation précise de l’espace avec des finitions cohérentes.',en:'Precise space optimisation with coherent finishes.'}},
]
