import type {
  DocumentItem,
  EquipmentItem,
  FinanceYear,
  KpiItem,
  NewsItem,
  OrgPost,
  OrgSection,
  PartnerItem,
  ProgramAxis,
  ServiceItem,
  SiteCategory,
  TenderItem,
} from "./types.js";

export const INSTITUTION = {
  shortName: "UGP-MOD",
  legalName:
    "Unité de Gestion du Programme de Modernisation de la Douane",
  tutelle: "Ministère des Finances",
  minister: "S.E.M. Doudou Fwamba Likunde Li-Botayi",
  beneficiary: "Direction Générale des Douanes et Accises (DGDA)",
  address: "01, Zongotolo, Centre Financier de Kinshasa, Gombe",
  email: "cabinet@finances.gouv.cd",
  phone: "+243 81 555 56 67",
  parentSite: "https://finances.gouv.cd",
  dgdaSite: "https://douane.gouv.cd",
  legalAct:
    "Arrêté ministériel n° 057/CAB/MIN/FINANCES/2025 du 14 août 2025 portant organisation et fonctionnement de l’UGP-MOD",
  rriAct:
    "Arrêté ministériel n° 056/CAB/MIN/FINANCES/2025 du 12 août 2025 relatif à la Redevance Rémunératoire Informatique (RRI)",
  signedAt: "Kinshasa, 14 août 2025",
} as const;

export const DEFINITION_FR =
  "L’Unité de Gestion du Programme de Modernisation de la Douane (UGP-MOD) est une structure unique chargée de l’orientation, de la coordination, de la mise en œuvre et du suivi des projets de modernisation douanière. Elle jouit d’une autonomie administrative et financière.";

export const MISSIONS_FR = [
  "Orienter, coordonner, mettre en œuvre et suivre les projets de modernisation douanière au bénéfice de la DGDA.",
  "Suivre la répartition et la rétrocession des fonds liés à la Redevance Rémunératoire Informatique (RRI) vers la DGDA et le Ministère des Finances.",
  "Servir d’interface entre institutions publiques, partenaires techniques et financiers, et secteur privé.",
  "Préparer les termes de référence et les dossiers d’appel d’offres du volet Modernisation du Plan d’investissement prioritaire.",
  "Suivre l’exécution physique et financière des marchés, des infrastructures et des équipements.",
  "Inventorier les installations, identifier les besoins de rénovation et transférer progressivement équipements et compétences à la DGDA.",
  "Organiser la formation des agents de la DGDA à l’usage et à la maintenance des nouveaux équipements.",
  "Produire budgets annuels, rapports d’activité, rapports d’exécution et rapports d’audit à l’attention du Comité de pilotage et du Ministre des Finances.",
] as const;

export const KPIS: KpiItem[] = [
  {
    key: "budget",
    label: { fr: "Budget du plan", en: "Plan budget" },
    value: "801 M USD",
    hint: { fr: "Plan d’investissement 2026–2030", en: "2026–2030 investment plan" },
    sortOrder: 1,
  },
  {
    key: "axes",
    label: { fr: "Axes stratégiques", en: "Strategic axes" },
    value: "09",
    hint: { fr: "Portefeuille du programme", en: "Programme portfolio" },
    sortOrder: 2,
  },
  {
    key: "projects",
    label: { fr: "Projets", en: "Projects" },
    value: "45",
    hint: { fr: "Projets identifiés", en: "Identified projects" },
    sortOrder: 3,
  },
  {
    key: "sites",
    label: { fr: "Sites", en: "Sites" },
    value: "120",
    hint: { fr: "Sites couverts sur le territoire", en: "Sites nationwide" },
    sortOrder: 4,
  },
  {
    key: "horizon",
    label: { fr: "Horizon", en: "Horizon" },
    value: "2026–2030",
    hint: { fr: "Durée du plan", en: "Plan period" },
    sortOrder: 5,
  },
];

export const AXES: ProgramAxis[] = [
  {
    code: "A1",
    name: { fr: "Modernisation des infrastructures", en: "Infrastructure modernisation" },
    budgetUsd: 483_470_572,
    share: 60.4,
    projects: 13,
    period: "2026–2030",
  },
  {
    code: "A2",
    name: { fr: "Sécurité & surveillance", en: "Security & surveillance" },
    budgetUsd: 126_015_144,
    share: 15.7,
    projects: 5,
    period: "2026–2030",
  },
  {
    code: "A3",
    name: { fr: "Déploiement des équipements", en: "Equipment deployment" },
    budgetUsd: 97_600_056,
    share: 12.2,
    projects: 4,
    period: "2027–2030",
  },
  {
    code: "A4",
    name: { fr: "Modernisation du système", en: "Systems modernisation" },
    budgetUsd: 40_958_482,
    share: 5.1,
    projects: 6,
    period: "2027–2030",
  },
  {
    code: "A5",
    name: { fr: "Développement énergétique", en: "Energy development" },
    budgetUsd: 23_967_308,
    share: 3.0,
    projects: 3,
    period: "2028–2030",
  },
  {
    code: "A6",
    name: { fr: "Gouvernance & législation", en: "Governance & legislation" },
    budgetUsd: 1_800_000,
    share: 0.2,
    projects: 3,
    period: "2028–2030",
  },
  {
    code: "A7",
    name: { fr: "Renforcement des capacités", en: "Capacity building" },
    budgetUsd: 4_635_000,
    share: 0.6,
    projects: 2,
    period: "2026–2030",
  },
  {
    code: "A8",
    name: { fr: "Cybersécurité", en: "Cybersecurity" },
    budgetUsd: 2_500_000,
    share: 0.3,
    projects: 1,
    period: "2027–2030",
  },
  {
    code: "A9",
    name: { fr: "Pilotage du programme", en: "Programme steering" },
    budgetUsd: 20_122_000,
    share: 2.5,
    projects: 8,
    period: "2029–2030",
  },
];

export const TOTAL_BUDGET_USD = 801_068_561;

export const EQUIPMENT: EquipmentItem[] = [
  {
    key: "radars",
    quantity: 22,
    label: {
      fr: "Radars de surveillance de l’espace aérien et des frontières",
      en: "Airspace and border surveillance radars",
    },
  },
  {
    key: "vehicles",
    quantity: 208,
    label: {
      fr: "Véhicules utilitaires pour la brigade douanière",
      en: "Utility vehicles for the customs brigade",
    },
  },
  {
    key: "boats",
    quantity: 20,
    label: {
      fr: "Canots rapides pour la surveillance fluviale et lacustre",
      en: "Speedboats for river and lake surveillance",
    },
  },
  {
    key: "drones",
    quantity: 120,
    label: {
      fr: "Drones longue portée pour la surveillance aérienne",
      en: "Long-range drones for aerial surveillance",
    },
  },
  {
    key: "scanners",
    quantity: 53,
    label: {
      fr: "Scanners (mobiles, cargo, bagages, body, volumétriques)",
      en: "Scanners (mobile, cargo, luggage, body, volumetric)",
    },
  },
  {
    key: "weighbridges",
    quantity: 50,
    label: { fr: "Ponts-bascules", en: "Weighbridges" },
  },
  {
    key: "axle",
    quantity: 30,
    label: { fr: "Pèses-essieux portables", en: "Portable axle scales" },
  },
  {
    key: "spectro",
    quantity: 20,
    label: {
      fr: "Spectromètres pour l’analyse rapide des cargaisons sensibles",
      en: "Spectrometers for rapid analysis of sensitive cargo",
    },
  },
];

export const SITE_CATEGORIES: SiteCategory[] = [
  {
    key: "platforms",
    countLabel: "09",
    title: { fr: "Plateformes logistiques douanières", en: "Customs logistics platforms" },
    sites:
      "Aru, Dilolo, Kipushi, Bitima, Kasindi, Mahagi, Kimpangu, Yema, Ango-Ango",
    notes: {
      fr: "Surfaces de 20 000 à 90 000 m² : bureaux, entrepôts secs et chambres froides.",
      en: "20,000 to 90,000 m²: offices, dry warehouses and cold storage.",
    },
  },
  {
    key: "admin",
    countLabel: "10",
    title: { fr: "Bâtiments administratifs", en: "Administrative buildings" },
    sites:
      "Siège DGDA R+15 (Kinshasa), Centre de formation R+5 (KinAéro), directions provinciales Ituri, Haut-Katanga, Tanganyika, Kasaï oriental, Kongo Central",
    notes: {
      fr: "Plusieurs projets déjà engagés, avec premiers décaissements.",
      en: "Several projects already committed, with first disbursements.",
    },
  },
  {
    key: "warehouses",
    countLabel: "10",
    title: { fr: "Entrepôts douaniers", en: "Customs warehouses" },
    sites:
      "Kinshasa (DGDA), Bunia, Mbuji-Mayi, Mwene-Ditu, Shamaziamo, Kenge, Hangar chauffeurs, Tchomia, Kasenyi, Bitima, Aba",
    notes: {
      fr: "Entrepôts secs et froids, dépendances logistiques.",
      en: "Dry and cold warehouses, logistics annexes.",
    },
  },
  {
    key: "borders",
    countLabel: "30+",
    title: { fr: "Bureaux et postes frontaliers", en: "Offices and border posts" },
    sites:
      "Mwenda, Sakabinda, Noqui, Kwilu Ngongo, Lufu, Moba, Baraka, Bitima, Mbaka Kosi, Kasongo Lunda, et plus de 20 autres sites",
    notes: {
      fr: "Plus de 30 sites à construire ou moderniser, durée moyenne 18 à 24 mois.",
      en: "More than 30 sites to build or upgrade, average duration 18–24 months.",
    },
  },
  {
    key: "fences",
    countLabel: "60+",
    title: { fr: "Concessions à clôturer", en: "Concessions to be fenced" },
    sites:
      "KinAéro / Limete-Funa, Kinkole, Matadi, Noqui, CURIS, Lufu, Boma, Moanda, Banana, et plus de 50 autres sites",
    notes: {
      fr: "Plus de 60 sites à sécuriser, murs de 120 à 2 400 mètres linéaires.",
      en: "More than 60 sites to secure, walls from 120 to 2,400 linear metres.",
    },
  },
];

export const FINANCE_YEARS: FinanceYear[] = [
  {
    year: 2026,
    rriRevenue: 212_107_695,
    componentDisbursement: 269_136_894,
    totalDisbursement: 311_378_894,
  },
  {
    year: 2027,
    rriRevenue: 218_631_182,
    componentDisbursement: 100_502_030,
    totalDisbursement: 141_452_030,
  },
  {
    year: 2028,
    rriRevenue: 218_631_880,
    componentDisbursement: 91_717_947,
    totalDisbursement: 132_232_947,
  },
  {
    year: 2029,
    rriRevenue: 218_631_885,
    componentDisbursement: 146_642_419,
    totalDisbursement: 185_759_669,
  },
  {
    year: 2030,
    rriRevenue: 218_631_885,
    componentDisbursement: 170_947_272,
    totalDisbursement: 210_706_385,
  },
];

export const ORG_POSTS: OrgPost[] = [
  {
    number: "01",
    title: { fr: "Coordonnateur", en: "Coordinator" },
    designation: {
      fr: "Recruté sur concours.",
      en: "Recruited by competitive examination.",
    },
  },
  {
    number: "02",
    title: {
      fr: "Coordonnateur adjoint chargé des questions des réformes",
      en: "Deputy Coordinator for reforms",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par la DGDA.",
      en: "Appointed from a shortlist of three candidates proposed by DGDA.",
    },
  },
  {
    number: "03",
    title: {
      fr: "Coordonnateur adjoint chargé des relations avec les partenaires du secteur public",
      en: "Deputy Coordinator for public-sector partners",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par le Cabinet.",
      en: "Appointed from a shortlist of three candidates proposed by the Minister’s office.",
    },
  },
  {
    number: "04",
    title: {
      fr: "Chargé de suivi-évaluation et de reporting",
      en: "Monitoring, evaluation and reporting officer",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par le Cabinet.",
      en: "Appointed from a shortlist of three candidates proposed by the Minister’s office.",
    },
  },
  {
    number: "05",
    title: {
      fr: "Chargé des questions techniques",
      en: "Technical affairs officer",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par le Cabinet.",
      en: "Appointed from a shortlist of three candidates proposed by the Minister’s office.",
    },
  },
  {
    number: "06",
    title: {
      fr: "Chargé d’administration et des questions juridiques",
      en: "Administration and legal affairs officer",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par la DGDA.",
      en: "Appointed from a shortlist of three candidates proposed by DGDA.",
    },
  },
  {
    number: "07",
    title: { fr: "Chargé des finances", en: "Finance officer" },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par le Cabinet.",
      en: "Appointed from a shortlist of three candidates proposed by the Minister’s office.",
    },
  },
  {
    number: "08",
    title: { fr: "Chargé des opérations", en: "Operations officer" },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par la DGDA.",
      en: "Appointed from a shortlist of three candidates proposed by DGDA.",
    },
  },
  {
    number: "09",
    title: { fr: "Chargé des marchés publics", en: "Public procurement officer" },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par le Cabinet.",
      en: "Appointed from a shortlist of three candidates proposed by the Minister’s office.",
    },
  },
  {
    number: "10",
    title: {
      fr: "Chargé de la formation et du transfert de compétences",
      en: "Training and skills-transfer officer",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par la DGDA.",
      en: "Appointed from a shortlist of three candidates proposed by DGDA.",
    },
  },
  {
    number: "11",
    title: {
      fr: "Chargé de l’audit, du contrôle interne et des réformes",
      en: "Audit, internal control and reform officer",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par la DGDA.",
      en: "Appointed from a shortlist of three candidates proposed by DGDA.",
    },
  },
  {
    number: "12",
    title: {
      fr: "Chargé de la communication et des relations publiques",
      en: "Communication and public relations officer",
    },
    designation: {
      fr: "Désigné sur une liste de trois candidats proposée par le Cabinet.",
      en: "Appointed from a shortlist of three candidates proposed by the Minister’s office.",
    },
  },
];

export const ORG_SECTIONS: OrgSection[] = [
  {
    slug: "suivi-evaluation",
    title: { fr: "Suivi-évaluation et reporting", en: "Monitoring, evaluation and reporting" },
    summary: {
      fr: "Tableaux de bord, délais, rapports mensuels et trimestriels au Comité de pilotage.",
      en: "Dashboards, deadlines, monthly and quarterly reports to the Steering Committee.",
    },
  },
  {
    slug: "technique",
    title: { fr: "Questions techniques", en: "Technical affairs" },
    summary: {
      fr: "Scanners, systèmes de détection, réseaux, maintenance et sécurité des infrastructures.",
      en: "Scanners, detection systems, networks, maintenance and infrastructure security.",
    },
  },
  {
    slug: "administration",
    title: { fr: "Administration et questions juridiques", en: "Administration and legal affairs" },
    summary: {
      fr: "RH, logistique, archives, conformité des contrats et veille réglementaire.",
      en: "HR, logistics, archives, contract compliance and regulatory monitoring.",
    },
  },
  {
    slug: "finances",
    title: { fr: "Finances", en: "Finance" },
    summary: {
      fr: "Budgets, décaissements, traçabilité des dépenses et cosignature des engagements.",
      en: "Budgets, disbursements, expenditure traceability and co-signature of commitments.",
    },
  },
  {
    slug: "operations",
    title: { fr: "Opérations", en: "Operations" },
    summary: {
      fr: "PTBA, chaîne planification–exécution–évaluation et déploiement sur les sites.",
      en: "Annual work plans, the delivery chain and on-site deployment.",
    },
  },
  {
    slug: "marches",
    title: { fr: "Marchés publics", en: "Public procurement" },
    summary: {
      fr: "Planification, passation, exécution et registre des marchés selon la loi.",
      en: "Planning, awarding, execution and the contract register under the law.",
    },
  },
  {
    slug: "formation",
    title: { fr: "Formation et transfert de compétences", en: "Training and skills transfer" },
    summary: {
      fr: "Formation continue des agents de la DGDA et transfert d’expertise sur les nouveaux outils.",
      en: "Continuous training of DGDA officers and skills transfer on new tools.",
    },
  },
  {
    slug: "audit",
    title: { fr: "Audit, contrôle interne et réformes", en: "Audit, internal control and reforms" },
    summary: {
      fr: "Contrôles internes, audits périodiques, prévention de la fraude et suivi des réformes.",
      en: "Internal controls, periodic audits, fraud prevention and reform follow-up.",
    },
  },
  {
    slug: "communication",
    title: { fr: "Communication et relations publiques", en: "Communication and public relations" },
    summary: {
      fr: "Information des parties prenantes, presse, événements et image du programme.",
      en: "Stakeholder information, press, events and the programme’s public image.",
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "sydonia",
    category: "systemes",
    title: { fr: "SYDONIAWorld", en: "ASYCUDAWorld" },
    summary: {
      fr: "Déclarer et suivre vos opérations d’import, d’export et de transit.",
      en: "File and track import, export and transit operations.",
    },
    body: {
      fr: "SYDONIAWorld est le système douanier automatisé de la DGDA. L’UGP-MOD ne traite pas les déclarations : elle pilote la modernisation des outils. Pour dédouaner, utilisez le portail officiel.",
      en: "ASYCUDAWorld is DGDA’s automated customs system. UGP-MOD does not process declarations: it steers modernisation. Use the official portal to clear goods.",
    },
    icon: "MonitorSmartphone",
    partnerName: "DGDA",
    partnerUrl: "https://sydonia.douane.gouv.cd",
    status: "live",
    sortOrder: 1,
    featured: true,
  },
  {
    slug: "seguce",
    category: "systemes",
    title: { fr: "Guichet unique S-ONE / SEGUCE", en: "Single window S-ONE / SEGUCE" },
    summary: {
      fr: "Transmettre la liasse documentaire du commerce extérieur par voie électronique.",
      en: "Submit foreign-trade documents electronically.",
    },
    body: {
      fr: "L’interconnexion S-ONE / SEGUCE et SYDONIAWorld permet d’envoyer les documents commerciaux sans dossier papier. Service porté avec le Ministère du Commerce extérieur et la DGDA.",
      en: "The S-ONE / SEGUCE link to ASYCUDAWorld lets traders file commercial documents without a paper file. Service delivered with the Ministry of Foreign Trade and DGDA.",
    },
    icon: "FileStack",
    partnerName: "Commerce extérieur / DGDA",
    partnerUrl: null,
    status: "soon",
    sortOrder: 2,
    featured: true,
  },
  {
    slug: "scanners",
    category: "systemes",
    title: { fr: "Contrôle par scanners", en: "Scanner control" },
    summary: {
      fr: "53 scanners cargo, bagages et volumétriques pour un contrôle non intrusif.",
      en: "53 cargo, luggage and volumetric scanners for non-intrusive control.",
    },
    body: {
      fr: "Le plan d’investissement prévoit le déploiement de scanners mobiles, cargo, bagages, corporels et volumétriques. L’UGP-MOD pilote l’acquisition et le transfert à la DGDA. Consultez le volet réalisations pour les volumes prévus.",
      en: "The investment plan deploys mobile, cargo, luggage, body and volumetric scanners. UGP-MOD steers acquisition and transfer to DGDA. See the results section for planned volumes.",
    },
    icon: "ScanSearch",
    partnerName: "UGP-MOD / DGDA",
    partnerUrl: null,
    status: "internal",
    sortOrder: 3,
    featured: true,
  },
  {
    slug: "dgda",
    category: "institutions",
    title: { fr: "Portail de la DGDA", en: "DGDA portal" },
    summary: {
      fr: "Procédures, bureaux, textes et services de la Douane congolaise.",
      en: "Procedures, offices, legal texts and services of Congolese Customs.",
    },
    body: {
      fr: "La Direction Générale des Douanes et Accises est le bénéficiaire opérationnel du programme. Consultez son site pour les formalités quotidiennes.",
      en: "The Directorate-General of Customs and Excise is the operational beneficiary of the programme. Use its website for day-to-day formalities.",
    },
    icon: "Landmark",
    partnerName: "DGDA",
    partnerUrl: "https://douane.gouv.cd",
    status: "live",
    sortOrder: 4,
    featured: true,
  },
  {
    slug: "finances",
    category: "institutions",
    title: { fr: "Ministère des Finances", en: "Ministry of Finance" },
    summary: {
      fr: "Tutelle de l’UGP-MOD : politique financière, budget et recettes de l’État.",
      en: "UGP-MOD’s parent ministry: fiscal policy, budget and state revenue.",
    },
    body: {
      fr: "L’UGP-MOD est une structure du Ministère des Finances. Le Ministre préside le Comité de pilotage et approuve le budget de l’Unité.",
      en: "UGP-MOD sits under the Ministry of Finance. The Minister chairs the Steering Committee and approves the Unit’s budget.",
    },
    icon: "Building2",
    partnerName: "Ministère des Finances",
    partnerUrl: "https://finances.gouv.cd",
    status: "live",
    sortOrder: 5,
    featured: true,
  },
  {
    slug: "copil",
    category: "institutions",
    title: { fr: "Comité de pilotage", en: "Steering Committee" },
    summary: {
      fr: "Instance présidée par le Ministre des Finances : priorités, budget et audits du programme.",
      en: "Body chaired by the Minister of Finance: programme priorities, budget and audits.",
    },
    body: {
      fr: "Le Comité de pilotage valide l’axe modernisation, suit l’allocation des fonds et commande les audits. Il réunit cinq délégués du Cabinet et cinq délégués de la DGDA. Découvrez sa composition et ses missions.",
      en: "The Steering Committee validates the modernisation axis, monitors fund allocation and commissions audits. It brings together five delegates from the Minister’s office and five from DGDA. See its composition and duties.",
    },
    icon: "Scale",
    partnerName: "Ministère des Finances",
    partnerUrl: null,
    status: "internal",
    sortOrder: 6,
    featured: true,
  },
  {
    slug: "marches",
    category: "programme",
    title: { fr: "Marchés publics du programme", en: "Programme procurement" },
    summary: {
      fr: "Consulter les avis, dossiers d’appel d’offres et attributions de l’UGP-MOD.",
      en: "View notices, tender dossiers and awards issued by UGP-MOD.",
    },
    body: {
      fr: "La section Marchés publics planifie, passe et suit les contrats du programme, conformément à la loi. Les avis officiels sont publiés ici dès qu’ils sont ouverts.",
      en: "The Procurement section plans, awards and monitors programme contracts under the law. Official notices are published here as soon as they open.",
    },
    icon: "ClipboardList",
    partnerName: "UGP-MOD",
    partnerUrl: null,
    status: "internal",
    sortOrder: 5,
    featured: true,
  },
  {
    slug: "documents",
    category: "programme",
    title: { fr: "Textes et publications", en: "Legal texts and publications" },
    summary: {
      fr: "Arrêtés, rapports d’activité et documents officiels de l’Unité.",
      en: "Decrees, activity reports and official Unit documents.",
    },
    body: {
      fr: "Retrouvez l’arrêté portant organisation de l’UGP-MOD, le cadre RRI et les publications transmises au Comité de pilotage.",
      en: "Find the decree organising UGP-MOD, the RRI framework and publications sent to the Steering Committee.",
    },
    icon: "Library",
    partnerName: "UGP-MOD",
    partnerUrl: null,
    status: "internal",
    sortOrder: 6,
    featured: true,
  },
  {
    slug: "signalement",
    category: "programme",
    title: { fr: "Signalement et intégrité", en: "Reporting and integrity" },
    summary: {
      fr: "Alerter l’Unité sur une irrégularité liée au programme.",
      en: "Alert the Unit about an irregularity linked to the programme.",
    },
    body: {
      fr: "L’audit interne et le contrôle des marchés exigent des canaux de signalement. Décrivez les faits. Aucun dossier de dédouanement n’est traité ici.",
      en: "Internal audit and procurement control require a reporting channel. Describe the facts. Customs declarations are not handled here.",
    },
    icon: "ShieldAlert",
    partnerName: "UGP-MOD",
    partnerUrl: null,
    status: "internal",
    sortOrder: 7,
    featured: true,
  },
  {
    slug: "formation",
    category: "programme",
    title: { fr: "Formation DGDA", en: "DGDA training" },
    summary: {
      fr: "Montée en compétence des agents sur les nouveaux équipements et systèmes.",
      en: "Upskilling officers on new equipment and systems.",
    },
    body: {
      fr: "La section Formation organise, avec la DGDA, les programmes de transfert de compétences sur scanners, systèmes et procédures modernisées. Calendrier à paraître.",
      en: "The Training section, with DGDA, organises skills-transfer programmes on scanners, systems and modernised procedures. Calendar forthcoming.",
    },
    icon: "GraduationCap",
    partnerName: "UGP-MOD / DGDA",
    partnerUrl: null,
    status: "soon",
    sortOrder: 8,
    featured: false,
  },
];

export const NEWS: NewsItem[] = [
  {
    slug: "arrete-057-organisation-ugp-mod",
    type: "communique",
    title: {
      fr: "Organisation et fonctionnement de l’UGP-MOD : arrêté n° 057 du 14 août 2025",
      en: "Organisation and functioning of UGP-MOD: decree no. 057 of 14 August 2025",
    },
    excerpt: {
      fr: "Le Ministre des Finances fixe le mandat, le Comité de pilotage, la Coordination et les neuf sections de l’Unité.",
      en: "The Minister of Finance sets the mandate, Steering Committee, Coordination and nine sections of the Unit.",
    },
    body: {
      fr: "Par arrêté ministériel n° 057/CAB/MIN/FINANCES/2025 du 14 août 2025, l’UGP-MOD est organisée comme structure unique d’orientation, de coordination, de mise en œuvre et de suivi des projets de modernisation douanière, avec autonomie administrative et financière. Le Comité de pilotage est présidé par le Ministre des Finances. La Coordination comprend un coordonnateur, deux coordonnateurs adjoints et neuf sections techniques. L’Unité succède aux structures transitoires antérieures, y compris le suivi des projets financés par la RRI.",
      en: "By ministerial decree no. 057/CAB/MIN/FINANCES/2025 of 14 August 2025, UGP-MOD is organised as the single structure for steering, coordinating, implementing and monitoring customs modernisation projects, with administrative and financial autonomy. The Steering Committee is chaired by the Minister of Finance. Coordination comprises one coordinator, two deputies and nine technical sections. The Unit succeeds previous transitional structures, including oversight of RRI-funded projects.",
    },
    publishedAt: "2025-08-14",
    urgent: false,
  },
  {
    slug: "arrete-056-rri",
    type: "communique",
    title: {
      fr: "Cadre de la Redevance Rémunératoire Informatique (RRI)",
      en: "IT Remuneration Fee (RRI) framework",
    },
    excerpt: {
      fr: "L’arrêté n° 056 du 12 août 2025 encadre la ressource principale du budget de l’UGP-MOD.",
      en: "Decree no. 056 of 12 August 2025 frames the main resource of UGP-MOD’s budget.",
    },
    body: {
      fr: "Le budget de l’UGP-MOD, composé d’un budget de fonctionnement et d’un budget d’équipement, est principalement alimenté par les ressources collectées au titre de la Redevance Rémunératoire Informatique, conformément à l’arrêté n° 056/CAB/MIN/FINANCES/2025 du 12 août 2025. Le budget est soumis à l’approbation du Ministre des Finances. L’Unité peut recourir à des emprunts auprès d’institutions financières nationales pour la modernisation.",
      en: "UGP-MOD’s budget, split between operating and equipment lines, is mainly funded by proceeds of the IT Remuneration Fee, under decree no. 056/CAB/MIN/FINANCES/2025 of 12 August 2025. The budget is subject to approval by the Minister of Finance. The Unit may raise loans from national financial institutions for modernisation.",
    },
    publishedAt: "2025-08-12",
    urgent: false,
  },
  {
    slug: "conseil-ministres-pmod-mars-2026",
    type: "communique",
    title: {
      fr: "Programme accéléré d’investissements : première phase présentée au Conseil des ministres",
      en: "Accelerated investment programme: first phase presented to the Council of Ministers",
    },
    excerpt: {
      fr: "Le 27 mars 2026, le Ministre des Finances présente le PMOD et un prêt syndiqué de 300 millions USD.",
      en: "On 27 March 2026, the Minister of Finance presents PMOD and a USD 300 million syndicated loan.",
    },
    body: {
      fr: "Lors du Conseil des ministres du 27 mars 2026, le Ministre des Finances a présenté le Programme accéléré d’investissements pour la modernisation des services douaniers. Une première phase de 300 millions USD est structurée avec l’UGP-MOD, via un prêt syndiqué (EquityBCDC, FBN Bank, Standard Bank, Ecobank), garanti par la RRI. Elle vise scanners de dernière génération, radars et communication satellitaire. Cette mobilisation s’inscrit dans le plan d’investissement 2026–2030 de 801 millions USD.",
      en: "At the Council of Ministers on 27 March 2026, the Minister of Finance presented the Accelerated Investment Programme for customs modernisation. A first USD 300 million phase is structured with UGP-MOD through a syndicated loan (EquityBCDC, FBN Bank, Standard Bank, Ecobank), secured on the RRI. It targets latest-generation scanners, radars and satellite communications. This financing sits inside the 2026–2030 investment plan of USD 801 million.",
    },
    publishedAt: "2026-03-27",
    urgent: false,
  },
  {
    slug: "plan-investissement-2026-2030",
    type: "discours",
    title: {
      fr: "Plan d’investissement 2026–2030 : 9 axes, 45 projets, 120 sites",
      en: "2026–2030 investment plan: 9 axes, 45 projects, 120 sites",
    },
    excerpt: {
      fr: "Le portefeuille de modernisation s’élève à 801 068 561 USD, dont 60,4 % pour les infrastructures.",
      en: "The modernisation portfolio totals USD 801,068,561, of which 60.4% is for infrastructure.",
    },
    body: {
      fr: "Le plan d’investissement du programme de modernisation de la douane (2026–2030) couvre neuf axes stratégiques et quarante-cinq projets sur cent vingt sites. Le premier axe — modernisation des infrastructures — représente 483,5 millions USD. Suivent la sécurité et la surveillance (126 millions) et le déploiement des équipements (97,6 millions). Le reste du portefeuille couvre les systèmes d’information, l’énergie, la gouvernance, la formation, la cybersécurité et le pilotage.",
      en: "The customs modernisation investment plan (2026–2030) covers nine strategic axes and forty-five projects across one hundred and twenty sites. The first axis — infrastructure modernisation — accounts for USD 483.5 million. Security and surveillance (USD 126 million) and equipment deployment (USD 97.6 million) follow. The remainder covers information systems, energy, governance, training, cybersecurity and programme steering.",
    },
    publishedAt: "2026-01-15",
    urgent: false,
  },
];

export const DOCUMENTS: DocumentItem[] = [
  {
    slug: "arrete-057-2025",
    title: {
      fr: "Arrêté ministériel n° 057/CAB/MIN/FINANCES/2025 du 14 août 2025",
      en: "Ministerial decree no. 057/CAB/MIN/FINANCES/2025 of 14 August 2025",
    },
    category: "texte",
    publishedAt: "2025-08-14",
    fileUrl: null,
  },
  {
    slug: "arrete-056-rri-2025",
    title: {
      fr: "Arrêté ministériel n° 056/CAB/MIN/FINANCES/2025 — Redevance Rémunératoire Informatique",
      en: "Ministerial decree no. 056/CAB/MIN/FINANCES/2025 — IT Remuneration Fee",
    },
    category: "texte",
    publishedAt: "2025-08-12",
    fileUrl: null,
  },
  {
    slug: "plan-investissement-2026-2030",
    title: {
      fr: "Plan d’investissement du programme de modernisation de la douane 2026–2030",
      en: "Customs modernisation investment plan 2026–2030",
    },
    category: "rapport",
    publishedAt: "2026-01-15",
    fileUrl: null,
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    slug: "minfin",
    name: "Ministère des Finances",
    role: { fr: "Tutelle et présidence du Comité de pilotage", en: "Oversight and chair of the Steering Committee" },
    url: "https://finances.gouv.cd",
    sortOrder: 1,
  },
  {
    slug: "dgda",
    name: "DGDA",
    role: { fr: "Bénéficiaire opérationnel du programme", en: "Operational beneficiary of the programme" },
    url: "https://douane.gouv.cd",
    sortOrder: 2,
  },
  {
    slug: "equitybcdc",
    name: "EquityBCDC",
    role: { fr: "Prêt syndiqué — phase accélérée", en: "Syndicated loan — accelerated phase" },
    url: null,
    sortOrder: 3,
  },
  {
    slug: "fbn",
    name: "FBN Bank",
    role: { fr: "Prêt syndiqué — phase accélérée", en: "Syndicated loan — accelerated phase" },
    url: null,
    sortOrder: 4,
  },
  {
    slug: "standard",
    name: "Standard Bank",
    role: { fr: "Prêt syndiqué — phase accélérée", en: "Syndicated loan — accelerated phase" },
    url: null,
    sortOrder: 5,
  },
  {
    slug: "ecobank",
    name: "Ecobank",
    role: { fr: "Prêt syndiqué — phase accélérée", en: "Syndicated loan — accelerated phase" },
    url: null,
    sortOrder: 6,
  },
];

export const TENDERS: TenderItem[] = [
  {
    slug: "avis-prochain-equipements",
    title: {
      fr: "Avis à paraître — acquisition d’équipements de contrôle",
      en: "Forthcoming notice — control equipment acquisition",
    },
    status: "open",
    deadline: null,
    excerpt: {
      fr: "Les dossiers d’appel d’offres du volet équipements seront publiés dès validation par le Comité de pilotage. Aucun avis n’est ouvert à la candidature à cette date.",
      en: "Tender dossiers for the equipment component will be published once validated by the Steering Committee. No notice is open for bids at this date.",
    },
  },
];

export const SEARCH_PAGES = [
  {
    slug: "a-propos",
    href: "/a-propos",
    title: { fr: "L’Unité", en: "The Unit" },
    summary: {
      fr: "Mandat, missions, Comité de pilotage et organigramme de l’UGP-MOD.",
      en: "Mandate, missions, Steering Committee and UGP-MOD organigram.",
    },
    tags: ["ugp-mod", "mission", "organigramme", "arrêté", "057", "mandat"],
  },
  {
    slug: "programme",
    href: "/programme",
    title: { fr: "Le programme", en: "The programme" },
    summary: {
      fr: "Plan d’investissement 2026–2030, neuf axes et financement RRI.",
      en: "2026–2030 investment plan, nine axes and RRI financing.",
    },
    tags: ["pmod", "plan", "rri", "801", "investissement", "axes"],
  },
  {
    slug: "realisations",
    href: "/realisations",
    title: { fr: "Réalisations", en: "Results" },
    summary: {
      fr: "Équipements prévus, sites couverts et indicateurs du portefeuille.",
      en: "Planned equipment, covered sites and portfolio indicators.",
    },
    tags: ["scanners", "radars", "drones", "sites", "postes", "frontières"],
  },
  {
    slug: "marches",
    href: "/marches",
    title: { fr: "Marchés publics", en: "Public procurement" },
    summary: {
      fr: "Avis, appels d’offres et transparence des contrats du programme.",
      en: "Notices, tenders and contract transparency for the programme.",
    },
    tags: ["marché", "appel d'offres", "passation", "contrat"],
  },
  {
    slug: "contact",
    href: "/contact",
    title: { fr: "Contact", en: "Contact" },
    summary: {
      fr: "Écrire à l’UGP-MOD, Centre Financier de Kinshasa, Gombe.",
      en: "Write to UGP-MOD, Kinshasa Financial Centre, Gombe.",
    },
    tags: ["contact", "adresse", "gombe", "zongotolo", "intégrité"],
  },
] as const;
