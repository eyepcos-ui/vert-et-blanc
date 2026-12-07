/* ==========================================================================
   Questions du quiz (quiz.html)
   - "bonne" est la position de la bonne réponse (0 = première option).
   - "explication" s'affiche après la réponse, avec sa source.
   ========================================================================== */
window.VB_QUIZ = [
  {
    question: "En quelle année le gouvernement de l'Ontario a-t-il adopté le Règlement 17 ?",
    options: ["1867", "1912", "1944", "1975"],
    bonne: 1,
    explication: "Le Règlement 17 a été publié en juillet 1912 par le gouvernement de James P. Whitney. Il limitait sévèrement l'enseignement en français dans les écoles de l'Ontario.",
    source: "Université Laval (CEFAN), « Le Règlement 17 »"
  },
  {
    question: "Que limitait le Règlement 17 ?",
    options: ["Le commerce en français", "L'enseignement en français à l'école", "L'affichage en français", "Les journaux en français"],
    bonne: 1,
    explication: "Il interdisait l'enseignement en français au-delà des premières années du primaire. Les Franco-Ontariens ont résisté pendant des années ; le règlement a été abandonné en 1927 et a disparu des lois en 1944.",
    source: "Fiducie du patrimoine ontarien ; Université Laval (CEFAN)"
  },
  {
    question: "Comment appelle-t-on l'occupation de l'École Guigues par des mères de famille en janvier 1916 ?",
    options: ["La bataille des épingles à chapeaux", "La marche des parents", "La grève des institutrices", "La nuit de Guigues"],
    bonne: 0,
    explication: "Armées de leurs épingles à chapeau, des mères ont occupé l'École Guigues, à Ottawa, pour empêcher les autorités de prendre possession de l'école pendant la crise du Règlement 17.",
    source: "Plaque historique de l'École Guigues, Ottawa"
  },
  {
    question: "Quelle jeune enseignante a aidé des parents à ouvrir une école libre de langue française à Pembroke en 1923 ?",
    options: ["Gisèle Lalonde", "Jeanne Lajoie", "Marie Gérin-Lajoie", "Jeanne Mance"],
    bonne: 1,
    explication: "Jeanne Lajoie (1899-1930) a enseigné à l'École libre Jeanne-d'Arc, ouverte en novembre 1923. On la surnomme la « Pucelle de Pembroke ».",
    source: "Dictionnaire biographique du Canada ; Fiducie du patrimoine ontarien"
  },
  {
    question: "Quand le drapeau franco-ontarien a-t-il été hissé pour la première fois ?",
    options: ["Le 24 juin 1970", "Le 1er juillet 1967", "Le 25 septembre 1975", "Le 18 novembre 1986"],
    bonne: 2,
    explication: "Il a été hissé le 25 septembre 1975 à Sudbury. Cette date est devenue le Jour des Franco-Ontariens et des Franco-Ontariennes.",
    source: "Loi de 2001 sur l'emblème franco-ontarien"
  },
  {
    question: "Dans quelle ville le drapeau franco-ontarien a-t-il été hissé pour la première fois ?",
    options: ["Ottawa", "Toronto", "Cornwall", "Sudbury"],
    bonne: 3,
    explication: "Le drapeau a été conçu par le professeur d'histoire Gaétan Gervais et l'étudiant Michel Dupuis, avec un groupe d'étudiants, puis hissé à Sudbury.",
    source: "Gouvernement de l'Ontario ; Encyclopédie canadienne"
  },
  {
    question: "Sur le drapeau franco-ontarien, que représente le trille ?",
    options: ["La francophonie mondiale", "L'Ontario", "Le Canada", "L'hiver"],
    bonne: 1,
    explication: "Le trille est l'emblème floral de l'Ontario. Le lys évoque la francophonie mondiale.",
    source: "Loi de 2001 sur l'emblème franco-ontarien"
  },
  {
    question: "Selon la loi, que représentent les couleurs verte et blanche du drapeau ?",
    options: ["L'été et l'hiver", "La forêt et la neige", "L'espoir et la paix", "La terre et le ciel"],
    bonne: 0,
    explication: "Le vert représente l'été et le blanc l'hiver. Ensemble, elles représentent la diversité du climat de l'Ontario.",
    source: "Loi de 2001 sur l'emblème franco-ontarien"
  },
  {
    question: "En quelle année la Loi sur les services en français (Loi 8) a-t-elle été adoptée ?",
    options: ["1969", "1986", "1997", "2010"],
    bonne: 1,
    explication: "La Loi 8, parrainée par Bernard Grandmaître, a reçu la sanction royale le 18 novembre 1986 et est entrée en vigueur trois ans plus tard.",
    source: "Encyclopédie canadienne ; Revue du Nouvel-Ontario"
  },
  {
    question: "Qui a dirigé le mouvement SOS Montfort à partir de 1997 ?",
    options: ["Gisèle Lalonde", "Jeanne Lajoie", "Gaétan Gervais", "Bernard Grandmaître"],
    bonne: 0,
    explication: "Gisèle Lalonde, ancienne mairesse de Vanier, a mené la lutte pour sauver l'Hôpital Montfort, hôpital de langue française d'Ottawa.",
    source: "Encyclopédie canadienne, « SOS Montfort »"
  },
  {
    question: "Quel tribunal a donné raison à SOS Montfort en décembre 2001 ?",
    options: ["La Cour suprême du Canada", "La Cour d'appel de l'Ontario", "La Cour fédérale", "La Cour du Québec"],
    bonne: 1,
    explication: "Le 7 décembre 2001, la Cour d'appel de l'Ontario a rendu une décision favorable à Montfort. Le gouvernement ontarien a annoncé en 2002 qu'il acceptait ce jugement.",
    source: "Encyclopédie canadienne, « SOS Montfort »"
  },
  {
    question: "Depuis quelle loi le 25 septembre est-il le Jour des Franco-Ontariens et des Franco-Ontariennes ?",
    options: ["Une loi de 1975", "Une loi de 1986", "Une loi de 2001", "Une loi de 2010"],
    bonne: 3,
    explication: "La Loi de 2010 sur le Jour des Franco-Ontariens et des Franco-Ontariennes a reçu la sanction royale le 18 mai 2010.",
    source: "Gouvernement de l'Ontario, Lois en ligne"
  },
  {
    question: "Combien de francophones vivaient en Ontario en 2021, selon la définition inclusive de francophone ?",
    options: ["Environ 150 000", "Environ 350 000", "Environ 650 000", "Environ 1,5 million"],
    bonne: 2,
    explication: "Le gouvernement de l'Ontario compte 652 540 francophones en 2021, soit 4,6 % de la population de la province.",
    source: "Gouvernement de l'Ontario, Profil de la population francophone de l'Ontario – 2021"
  },
  {
    question: "En quelle année le Collège Boréal a-t-il été fondé à Sudbury ?",
    options: ["1975", "1986", "1995", "2017"],
    bonne: 2,
    explication: "Le Collège Boréal a ouvert ses portes en septembre 1995, à Sudbury.",
    source: "Collège Boréal, « Qui sommes-nous »"
  },
  {
    question: "Dans quelle ville se trouve l'Université de l'Ontario français, qui a accueilli ses premiers étudiants en 2021 ?",
    options: ["Toronto", "Sudbury", "Ottawa", "Hearst"],
    bonne: 0,
    explication: "L'UOF, créée par une loi de 2017, est installée au centre-ville de Toronto.",
    source: "Gouvernement de l'Ontario, Loi de 2017 sur l'Université de l'Ontario français"
  },
  {
    question: "Quel organisme porte-parole de la francophonie ontarienne a été créé en 2006 ?",
    options: ["Les Clubs Richelieu", "L'Assemblée de la francophonie de l'Ontario (AFO)", "Le CEPEO", "La FESFO"],
    bonne: 1,
    explication: "L'AFO est née en 2006 de la fusion de l'ACFO provinciale et de la Direction Entente Canada-communauté Ontario.",
    source: "Encyclopédie canadienne, « Assemblée de la francophonie de l'Ontario »"
  },
  {
    question: "En 1979, pourquoi des parents de Penetanguishene ont-ils ouvert une « école de la résistance » ?",
    options: ["Pour protester contre le Règlement 17", "Parce que le conseil scolaire refusait de créer une école secondaire de langue française", "Pour célébrer le premier lever du drapeau", "Pour sauver un hôpital francophone"],
    bonne: 1,
    explication: "Le conseil scolaire du comté de Simcoe refusait une école secondaire de langue française. L'École secondaire de la Huronie a ouvert sans autorisation le 3 septembre 1979 ; l'École secondaire Le Caron a ouvert en 1982.",
    source: "Radio-Canada ; La Clé d'la Baie en Huronie"
  },
  {
    question: "Que désigne le « jeudi noir » du 15 novembre 2018 ?",
    options: ["La fermeture de l'Hôpital Montfort", "L'adoption du Règlement 17", "L'annonce de l'abandon du financement de l'Université de l'Ontario français et de l'abolition du Commissariat aux services en français", "La création du drapeau franco-ontarien"],
    bonne: 2,
    explication: "Ces compressions ont provoqué une quarantaine de rassemblements le 1er décembre 2018. L'université a été sauvée par une entente de financement Canada-Ontario signée le 22 janvier 2020.",
    source: "CBC News, 2018 ; Patrimoine canadien, 2020"
  },
  {
    question: "Quelle chanson est devenue l'hymne franco-ontarien en 2017 ?",
    options: ["« Notre place »", "« Mon pays »", "« Le Ça ira »", "« Vert et blanc »"],
    bonne: 0,
    explication: "« Notre place », de Paul Demers et François Dubé, a été présentée pour la première fois le 18 novembre 1989. L'Assemblée législative l'a adoptée à l'unanimité comme hymne franco-ontarien en mars 2017.",
    source: "Encyclopédie canadienne, « Paul Demers »"
  }
];
