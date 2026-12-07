/* ==========================================================================
   Lieux de la francophonie ontarienne affichés sur la carte interactive
   (page patrimoine.html). Pour ajouter un lieu, copiez un bloc { ... }
   et modifiez-le. Les coordonnées (lat, lng) proviennent d'OpenStreetMap ;
   elles indiquent la ville ou l'emplacement approximatif du lieu.
   ========================================================================== */
window.VB_LIEUX = [
  {
    id: "cornwall",
    nom: "Cornwall",
    type: "Ville · Est de l'Ontario",
    lat: 45.0213, lng: -74.7303,
    vedette: true,
    photo: "assets/images/photos/cornwall-2.jpg",
    alt: "Vue aérienne de Cornwall, en Ontario, avec ses quartiers résidentiels et le fleuve Saint-Laurent à l'horizon",
    credit: "Photo : Hayden Soloviev, CC BY 4.0, via Wikimedia Commons",
    description: "Ville la plus à l'est de l'Ontario, sur les rives du fleuve Saint-Laurent, Cornwall est le chef-lieu des Comtés unis de Stormont, Dundas et Glengarry. Elle compte des écoles de langue française des deux conseils scolaires de l'Est (CEPEO et CSDCEO), un centre de santé communautaire francophone et un point d'accueil pour les nouveaux arrivants francophones.",
    importance: "Cornwall montre que la francophonie ontarienne vit aussi en dehors des grands centres. Familles établies depuis des générations et nouveaux arrivants y partagent des écoles, des services et des organismes en français, comme l'ACFO de Stormont, Dundas et Glengarry."
  },
  {
    id: "ottawa",
    nom: "Ottawa",
    type: "Capitale fédérale · Est de l'Ontario",
    lat: 45.4215, lng: -75.6972,
    photo: "assets/images/photos/ottawa-riviere.jpg",
    alt: "La rivière des Outaouais vue depuis le parc Major's Hill, avec Gatineau sur l'autre rive",
    credit: "Photo : Ymblanter, CC BY-SA 4.0, via Wikimedia Commons",
    description: "Ottawa accueille l'une des plus importantes communautés francophones de l'Ontario. On y trouve l'Université d'Ottawa, le Collège La Cité, l'Hôpital Montfort, le Festival franco-ontarien et de nombreux organismes provinciaux.",
    importance: "Ville de lutte et de rassemblement : c'est à Ottawa que se sont déroulés certains des épisodes les plus marquants de la résistance au Règlement 17 et de la mobilisation SOS Montfort."
  },
  {
    id: "montfort",
    nom: "Hôpital Montfort",
    type: "Santé · Ottawa",
    lat: 45.4455, lng: -75.6391,
    photo: "assets/images/photos/montfort.jpg",
    alt: "Façade principale de l'Hôpital Montfort à Ottawa en hiver",
    credit: "Photo : Veillg1, CC0, via Wikimedia Commons",
    description: "Hôpital de langue française ouvert en 1953 dans l'est d'Ottawa. Il est aujourd'hui un hôpital universitaire affilié à l'Université d'Ottawa.",
    importance: "Menacé de fermeture en 1997, Montfort a été sauvé par la mobilisation SOS Montfort, menée par Gisèle Lalonde, et par une victoire devant la Cour d'appel de l'Ontario en décembre 2001. C'est un symbole du droit des Franco-Ontariens à leurs institutions."
  },
  {
    id: "guigues",
    nom: "École Guigues",
    type: "Lieu historique · Ottawa (Basse-Ville)",
    lat: 45.4303, lng: -75.6906,
    photo: "assets/images/photos/ecole-guigues.jpg",
    alt: "Édifice de briques de l'ancienne École Guigues, rue Murray, à Ottawa",
    credit: "Photo : JeanPaulGRingault, CC BY-SA 4.0, via Wikimedia Commons",
    description: "Ancienne école de la rue Murray, dans la Basse-Ville d'Ottawa. Une plaque historique y rappelle la « bataille des épingles à chapeaux » de janvier 1916.",
    importance: "Pendant la crise du Règlement 17, des mères de famille, armées de leurs épingles à chapeau, y ont occupé l'école pour protéger l'enseignement en français. Le lieu est un symbole de la résistance scolaire franco-ontarienne."
  },
  {
    id: "sudbury",
    nom: "Sudbury",
    type: "Ville · Nord de l'Ontario",
    lat: 46.4917, lng: -80.9930,
    photo: "assets/images/photos/universite-sudbury.jpg",
    alt: "Panneau d'accueil trilingue de l'Université de Sudbury, en anglais, en français et en ojibwé",
    credit: "Photo : Andre Carrotflower, CC BY-SA 4.0, via Wikimedia Commons",
    description: "Grand centre du Nord ontarien, Sudbury est le berceau du drapeau franco-ontarien, hissé pour la première fois le 25 septembre 1975. La ville accueille le campus principal du Collège Boréal, le Théâtre du Nouvel-Ontario et la maison d'édition Prise de parole.",
    importance: "Dans les années 1970, Sudbury a été le cœur d'un grand mouvement culturel franco-ontarien : théâtre, musique, poésie et édition y ont affirmé une identité propre au « Nouvel-Ontario »."
  },
  {
    id: "laurentienne",
    nom: "Université Laurentienne",
    type: "Éducation · Sudbury",
    lat: 46.4664, lng: -80.9744,
    photo: "assets/images/photos/laurentienne.jpg",
    alt: "Centre étudiant de l'Université Laurentienne illuminé, un soir d'hiver",
    credit: "Photo : SC-architecture, CC BY 4.0, via Wikimedia Commons",
    description: "Université bilingue de Sudbury. En 1975, Gaétan Gervais y était professeur d'histoire et Michel Dupuis y étudiait en sciences politiques.",
    importance: "C'est dans ce milieu universitaire que le drapeau franco-ontarien a été conçu, puis hissé à Sudbury le 25 septembre 1975, date devenue le Jour des Franco-Ontariens et des Franco-Ontariennes."
  },
  {
    id: "boreal",
    nom: "Collège Boréal (campus principal)",
    type: "Éducation · Sudbury",
    lat: 46.5236, lng: -80.9452,
    photo: "assets/images/photos/livres-uof.jpg",
    alt: "Rayonnages de livres en français dans une bibliothèque universitaire",
    credit: "Photo d'illustration : Al12si, CC BY-SA 4.0, via Wikimedia Commons (bibliothèque de l'UOF)",
    description: "Collège d'arts appliqués et de technologie de langue française fondé à Sudbury en 1995. Il offre des programmes dans plusieurs campus en Ontario ainsi que des services aux nouveaux arrivants.",
    importance: "Boréal permet à des milliers de personnes d'étudier en français, près de chez elles ou à distance, et joue aussi un rôle de développement communautaire et d'accueil des immigrants francophones."
  },
  {
    id: "hearst",
    nom: "Hearst",
    type: "Ville · Nord de l'Ontario",
    lat: 49.6869, lng: -83.6544,
    photo: "assets/images/photos/hearst.jpg",
    alt: "Vue aérienne de la ville de Hearst, de sa voie ferrée et de ses cours à bois",
    credit: "Photo : Quintin Soloviev, CC BY 4.0, via Wikimedia Commons",
    description: "Petite ville du Nord, sur la route 11, connue pour son industrie forestière et sa culture canadienne-française très présente au quotidien. Elle accueille l'Université de Hearst.",
    importance: "Hearst montre la vitalité d'une communauté où le français est la langue de la vie courante, du commerce et des loisirs, loin des grands centres urbains."
  },
  {
    id: "uhearst",
    nom: "Université de Hearst",
    type: "Éducation · Hearst",
    lat: 49.6913, lng: -83.6640,
    photo: "assets/images/photos/universite-hearst.jpg",
    alt: "Façade de briques de l'Université de Hearst",
    credit: "Photo : Brightguy88, CC BY-SA 3.0, via Wikimedia Commons",
    description: "Établissement universitaire de langue française du Nord de l'Ontario, présent à Hearst, Kapuskasing et Timmins.",
    importance: "Elle permet aux jeunes du Nord de poursuivre des études universitaires en français sans quitter leur région."
  },
  {
    id: "pembroke",
    nom: "Pembroke",
    type: "Ville · Vallée de l'Outaouais",
    lat: 45.8263, lng: -77.1100,
    photo: "assets/images/photos/pembroke-parc.jpg",
    alt: "Parc riverain de Pembroke, avec un sentier et des arbres au bord de l'eau",
    credit: "Photo : Stefan Hiienurm, CC BY-SA 4.0, via Wikimedia Commons",
    description: "Ville de la vallée de l'Outaouais, à l'ouest d'Ottawa. En 1923, la jeune enseignante Jeanne Lajoie y a aidé des parents francophones à ouvrir une école libre de langue française.",
    importance: "L'École libre Jeanne-d'Arc, ouverte en novembre 1923, est l'un des derniers grands épisodes de la lutte contre le Règlement 17. Jeanne Lajoie y a gagné le surnom de « Pucelle de Pembroke »."
  },
  {
    id: "penetanguishene",
    nom: "Penetanguishene",
    type: "Ville · Baie Georgienne (Huronie)",
    lat: 44.7690, lng: -79.9343,
    photo: "assets/images/photos/penetanguishene.jpg",
    alt: "La baie de Penetanguishene et ses quais, sous un ciel bleu",
    credit: "Photo : Adam Quinan, CC BY-SA 3.0, via Wikimedia Commons",
    description: "Ville de la baie Georgienne, au cœur de l'ancienne Huronie, où Samuel de Champlain s'est rendu en 1615-1616. Une communauté francophone y est présente depuis le XIXe siècle.",
    importance: "La région rappelle que la présence française en Ontario remonte au début du XVIIe siècle, aux premiers contacts entre explorateurs, missionnaires et peuples autochtones."
  },
  {
    id: "uof",
    nom: "Université de l'Ontario français",
    type: "Éducation · Toronto",
    lat: 43.6466, lng: -79.3708,
    photo: "assets/images/photos/uof.jpg",
    alt: "Entrée vitrée de l'Université de l'Ontario français, rue Lower Jarvis à Toronto",
    credit: "Photo : Heights, CC BY-SA 4.0, via Wikimedia Commons",
    description: "Université de langue française créée par une loi adoptée en 2017. Elle a accueilli ses premiers étudiants en septembre 2021, au centre-ville de Toronto.",
    importance: "L'UOF répond à une revendication de longue date : une université gérée par et pour les francophones, dans le Centre-Sud-Ouest, où la population francophone est en forte croissance."
  },
  {
    id: "notre-place",
    nom: "Monument Notre Place",
    type: "Monument · Toronto (Queen's Park)",
    lat: 43.6625, lng: -79.3916,
    photo: "assets/images/photos/notre-place.jpg",
    alt: "Monument Notre Place, formé de hautes lames de métal, près de Queen's Park à Toronto",
    credit: "Photo : Leventio, CC BY-SA 4.0, via Wikimedia Commons",
    description: "Monument consacré à la francophonie ontarienne, situé près de l'Assemblée législative de l'Ontario, à Queen's Park.",
    importance: "Sa présence à côté du Parlement provincial rappelle que les francophones font partie de l'histoire et de l'avenir de toute la province."
  },
  {
    id: "college-francais",
    nom: "Le Collège français",
    type: "Éducation · Toronto",
    lat: 43.6604, lng: -79.3742,
    photo: "assets/images/photos/college-francais-toronto.jpg",
    alt: "École secondaire Le Collège français, à Toronto",
    credit: "Photo : Ken Lund, CC BY-SA 2.0, via Wikimedia Commons",
    description: "École secondaire de langue française de Toronto, qui fait partie du Conseil scolaire Viamonde.",
    importance: "Elle illustre la présence de l'éducation en français dans la plus grande ville du pays et dans une communauté très diversifiée."
  }
];
