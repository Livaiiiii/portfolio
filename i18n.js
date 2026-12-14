const translations = {
    fr: {
        auto_notice: "",
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_projects: "Projets",
        nav_life: "Vie & Passions",
        nav_exp: "Expériences",
        nav_contact: "Contact",
        hero_eyebrow: "BUT GEII — Électronique & Systèmes Embarqués",
        hero_title: "Concevoir et valider des systèmes matériels et logiciels fiables.",
        hero_desc: "Étudiant en BUT GEII à l'IUT de Montpellier, je m'intéresse à la conception de cartes électroniques, au développement embarqué sur microcontrôleurs et à la création d'outils logiciels.",
        pill_elec: "Électronique",
        pill_emb: "Systèmes Embarqués",
        pill_soft: "Développement Logiciel",
        btn_all_projects: "Explorer mes projets",
        btn_discover_about: "En savoir plus sur mon profil",
        btn_contact: "Me contacter",
        preview_title: "Projet à la une",
        preview_lead: "Projet actuellement en cours de développement, avant de découvrir l'ensemble des réalisations.",
        badge_wip: "En cours",
        badge_done: "Terminé",
        cat_school: "Projet scolaire",
        cat_personal: "Projet personnel",
        feat_proj_name: "Voiture radiocommandée & télécommande sur mesure",
        feat_proj_subtitle: "Conception matérielle, liaison sans fil et programmation embarquée",
        feat_proj_desc: "Développement en cours d'un châssis radiocommandé et de sa télécommande associée : conception de circuits imprimés, liaison sans fil (2.4 GHz / Bluetooth) et firmware microcontrôleur pour le pilotage et les essais.",
        btn_see_all_projects: "Voir tous mes projets & compétences →",
        home_explore_title: "Explorer le portfolio",
        home_explore_lead: "Accédez directement aux différentes sections pour découvrir mon parcours, mes réalisations et mes objectifs.",
        home_card_about_meta: "Profil • Technique & Motivations",
        home_card_about_desc: "Découvrez mon approche technique, mes motivations d'ingénierie, mon parcours personnel et téléchargez mon CV en français ou en anglais.",
        home_card_about_btn: "Découvrir mon profil →",
        home_card_exp_meta: "Stage Mai 2027 • Terrain",
        home_card_exp_desc: "Consultez mon projet de stage technique à partir de mai 2027 (avec un souhait d'ouverture à l'international) ainsi que mes expériences de terrain.",
        home_card_exp_btn: "Voir mes expériences →",
        home_card_life_meta: "International • Sport & BDE",
        home_card_life_desc: "Mon année d'échange aux États-Unis, mes voyages au Japon et en Europe, le basketball, la boulangerie maison, le bivouac et le BDE GEII.",
        home_card_life_btn: "Explorer mes passions →",

        about_eyebrow: "Profil & Vision",
        about_title: "À propos",
        about_lead: "Mon approche technique, mes motivations d'ingénierie, mon parcours personnel et mon curriculum vitae.",
        about_pillar1_meta: "01 • Ingénierie & Savoir-faire",
        about_pillar1_title: "Aspect technique",
        about_pillar1_p1: "Actuellement étudiant en BUT Génie Électrique et Informatique Industrielle (GEII) à l'IUT de Montpellier, je me spécialise en électronique et systèmes embarqués. J'aborde chaque système de façon globale, en reliant le matériel et le logiciel.",
        about_pillar1_p2: "De l'analyse fonctionnelle et la conception de cartes sous KiCad jusqu'à la programmation de microcontrôleurs STM32 en C/C++, l'intégration de liaisons sans fil (RF 2.4 GHz, Bluetooth) et la validation sur oscilloscope, j'accorde une importance particulière à la rigueur des tests et à la fiabilité.",
        about_pillar2_meta: "02 • Ambition & Objectifs",
        about_pillar2_title: "Mes motivations",
        about_pillar2_p1: "Ce qui me motive avant tout, c'est de comprendre comment fonctionne un système dans ses moindres détails et de transformer une idée ou un cahier des charges en un prototype concret, mesurable et fonctionnel.",
        about_pillar2_p2: "Curieux et ouvert sur le monde, j'aimerais mettre mes compétences en électronique et systèmes embarqués au service d'une équipe technique dès mai 2027 — idéalement lors d'une expérience à l'international — et poursuivre ensuite vers une formation d'ingénieur orientée systèmes complexes.",
        about_pillar3_meta: "03 • Parcours humain & Ouverture",
        about_pillar3_title: "Approche personnelle",
        about_pillar3_p1: "Mon année d'échange scolaire dans un lycée américain (Mendon High School, Michigan) a profondément façonné ma personnalité : elle m'a appris à m'adapter rapidement à un nouvel environnement, à gagner en autonomie et à communiquer couramment en anglais (niveau C1).",
        about_pillar3_p2: "En dehors des cours, je m'investis dans la vie étudiante au sein du BDE GEII, je développe des applications mobiles et mods par passion, et je cultive le goût de l'effort et de la précision à travers le basketball, le bivouac et la boulangerie maison.",
        about_details_heading: "Formation, Compétences & Curriculum Vitae",
        btn_discover_life: "Découvrir mes voyages & passions →",
        about_edu_title: "Parcours académique",
        about_but: "<strong>BUT GEII — IUT de Montpellier :</strong> Parcours Électronique et systèmes embarqués.",
        about_usa: "<strong>Année d'échange (2024–2025) :</strong> Mendon High School, Michigan (USA) — Anglais courant (C1).",
        about_bac: "<strong>Baccalauréat &amp; Certifications :</strong> Spécialités Mathématiques &amp; Sciences de l'Ingénieur, titulaire du BIA.",
        about_skills_title: "Compétences techniques",
        about_skill_elec: "<strong>Électronique &amp; CAO :</strong> Schématique et routage PCB (KiCad), simulation analogique et logique (VHDL, Quartus).",
        about_skill_emb: "<strong>Systèmes embarqués :</strong> Programmation microcontrôleurs STM32 en C/C++, bus de communication, tests et mesures.",
        about_skill_soft: "<strong>Développement logiciel :</strong> Applications mobiles (Flutter/Dart), développement Kotlin/Java et scripts.",
        about_cv_title: "CV &amp; Objectif",
        about_cv_desc: "Retrouvez le détail de ma formation, mes projets techniques et mes expériences. Choisissez la version du CV à télécharger :",
        btn_dl_cv: "Télécharger le CV (PDF)",
        cv_choose_prompt: "Quelle version du CV souhaitez-vous télécharger ?",
        cv_btn_fr: "🇫🇷 CV Français",
        cv_btn_en: "🇬🇧 CV Anglais",

        exp_eyebrow: "Parcours professionnel & Objectifs",
        exp_title: "Expériences",
        exp_lead: "Objectifs professionnels, recherche de stage et expériences de terrain.",
        exp_sec_goal: "Objectif professionnel",
        exp1_date: "À partir de Mai 2027",
        exp1_title: "Recherche de stage technique (ouverture à l'international)",
        exp1_desc: "Dans le cadre de mon BUT GEII, je recherche un stage technique de 8 à 10 semaines minimum à partir de mai 2027, avec le souhait de vivre une expérience à l'international tout en restant ouvert à toute opportunité formatrice en électronique et systèmes embarqués.",
        exp1_b1: "<strong>Domaines d'intérêt :</strong> Conception de cartes électroniques (PCB / KiCad), développement firmware sur microcontrôleurs (STM32, C/C++), robotique, capteurs et systèmes communicants.",
        exp1_b2: "<strong>Environnement de travail :</strong> Équipes francophones ou anglophones (anglais courant niveau C1 acquis lors d'une année d'échange aux États-Unis).",
        exp1_b3: "<strong>Mobilité :</strong> Souhait d'effectuer ce stage à l'étranger (Asie, Amérique du Nord ou Europe), tout en restant disponible en France.",
        exp_propose_btn: "Échanger au sujet d'un stage →",
        exp_sec_field: "Expériences de terrain & Responsabilités",
        exp2_date: "Expérience saisonnière",
        exp2_title: "Saisonnier — Plagiste",
        exp2_desc: "Accueil, organisation, réactivité et travail en équipe dans un environnement à forte fréquentation.",
        exp2_b1: "<strong>Relation client internationale :</strong> Accueil et conseil d'une clientèle variée en français et en anglais.",
        exp2_b2: "<strong>Logistique &amp; Rigueur :</strong> Installation, entretien du matériel et gestion des flux aux heures de pointe.",
        exp2_b3: "<strong>Esprit d'équipe :</strong> Coordination fluide avec l'équipe sous rythme soutenu.",
        exp3_date: "IUT de Montpellier • Responsabilité associative",
        exp3_title: "Organisation événementielle — BDE GEII",
        exp3_desc: "Participation active à l'organisation et à la logistique de la vie étudiante du département Génie Électrique et Informatique Industrielle.",
        exp3_b1: "<strong>Gestion de projet :</strong> Planification d'événements d'intégration et coordination entre étudiants et administration.",
        exp3_b2: "<strong>Communication :</strong> Promotion des activités auprès des promotions de BUT 1, 2 et 3.",
        exp3_b3: "<strong>Sens des responsabilités :</strong> Suivi logistique, accueil des nouveaux étudiants et cohésion de promotion.",

        contact_eyebrow: "Échanges & Opportunités",
        contact_title: "Contact",
        contact_lead: "Échangeons autour d'un projet, d'une opportunité de stage ou d'une collaboration technique.",
        contact_mail_label: "Email & Messagerie",
        contact_mail_desc: "Pour toute proposition de stage, question technique ou demande de dossier complet, n'hésitez pas à m'écrire par email ou sur WhatsApp.",
        contact_mail_btn: "Envoyer un mail",
        contact_wa_btn: "Discuter sur WhatsApp",
        contact_social_label: "Réseau professionnel",
        contact_social_desc: "Retrouvez mon actualité académique, mes réalisations techniques et connectons-nous sur LinkedIn.",
        contact_li_btn: "Voir mon profil LinkedIn",
        contact_topics_title: "Informations pratiques",
        contact_info1_meta: "Localisation & Mobilité",
        contact_info1_title: "Montpellier & Ouverture internationale",
        contact_info1_desc: "Basé à Montpellier (France) dans le cadre de mon BUT GEII, je suis mobile et souhaite idéalement réaliser mon stage de mai 2027 à l'international (Asie, Amérique du Nord, Europe), tout en restant ouvert aux opportunités en France.",
        contact_info2_meta: "Communication",
        contact_info2_title: "Langues de travail",
        contact_info2_desc: "Échanges possibles en français (langue maternelle) et en anglais courant (niveau C1 certifié par une année d'études aux États-Unis).",
        contact_info3_meta: "Documents",
        contact_info3_title: "Curriculum Vitae",
        contact_info3_desc: "Vous pouvez télécharger directement mon CV en français ou en anglais depuis la page À propos.",
        contact_info3_btn: "Accéder aux CV →",

        btn_back_home: "← Retour à l'accueil",
        projects_page_title: "Tous mes Projets & Compétences",
        projects_page_lead: "Ensemble de mes projets scolaires et personnels en électronique, systèmes embarqués et développement logiciel. Cliquez sur un projet pour afficher son détail technique et les compétences mobilisées.",
        filter_all: "Tous",
        filter_school: "Projets scolaires",
        filter_personal: "Projets personnels",
        p0_title: "Voiture radiocommandée & télécommande",
        p0_desc: "Conception matérielle PCB, liaison sans fil (2.4 GHz / Bluetooth) et programmation embarquée en cours de réalisation.",
        p1_title: "Robot suiveur de ligne (KiCad)",
        p1_desc: "Conception schématique, routage PCB et préparation à la fabrication pour un robot suiveur de ligne.",
        p2_title: "Dé électronique (Afficheur 7 segments)",
        p2_desc: "Vérification fonctionnelle d'une carte générant un chiffre de 1 à 6 sur afficheur 7 segments et diagnostic de pannes.",
        p3_title: "Capteur de température (KiCad)",
        p3_desc: "Routage de carte d'acquisition thermique et validation expérimentale des relevés de température.",
        p4_title: "Développement STM32 en C/C++",
        p4_desc: "Prototypage de firmware, gestion de périphériques/affichage et débogage sur cible embarquée.",
        p5_title: "App mobile de gestion de penderie",
        p5_desc: "Application mobile pour organiser et retrouver facilement ses vêtements au quotidien.",
        p6_title: "Modding Minecraft en Kotlin",
        p6_desc: "Développement de fonctionnalités personnalisées, tests et résolution d'erreurs d'exécution.",
        card_click_more: "Cliquer pour plus de détails →",
        modal_sec_context: "Contexte & Objectifs",
        modal_sec_tech: "Réalisations techniques",
        modal_sec_result: "Résultats & Validation",
        modal_sec_comp: "Compétences BUT GEII (AC & Description)",
        project_details: {
            p0: {
                context: "Projet académique de BUT 2 GEII visant à concevoir et fiabiliser un véhicule radiocommandé et sa télécommande dédiée, en reliant conception électronique, radiofréquence et développement embarqué.",
                tech: [
                    "<strong>Architecture & Dérisquage :</strong> Choix des composants (STM32, driver pont en H, servomoteur), dimensionnement des étages d'alimentation et mise en place d'un fail-safe en cas de perte de signal.",
                    "<strong>Communication sans fil :</strong> Intégration d'une double liaison RF 2.4 GHz (pilotage longue portée) et Bluetooth (télémétrie et diagnostic) avec voyants d'état dédiés.",
                    "<strong>Protocole de validation & Implantation :</strong> Définition des essais fonctionnels, implantation des composants sur PCB, flashage du firmware C/C++ et vérification de conformité."
                ],
                result: "Schémas électriques et routage PCB finalisés ; implantation matérielle et validation des communications sans fil en cours.",
                competencies: [
                    {
                        code: "Concevoir • AC21.01",
                        title: "Proposer des solutions techniques liées à l'analyse fonctionnelle",
                        desc: "Choix de l'architecture STM32, du driver moteur en pont en H, des bus de communication et des liaisons sans fil RF 2.4 GHz / Bluetooth."
                    },
                    {
                        code: "Concevoir • AC21.02",
                        title: "Dérisquer les solutions techniques retenues",
                        desc: "Dimensionnement des étages d'alimentation, protection contre les pertes de signal (fail-safe) et validation par sous-ensembles."
                    },
                    {
                        code: "Vérifier • AC22.01",
                        title: "Identifier les tests et mesures à mettre en place pour valider le fonctionnement d'un système",
                        desc: "Élaboration du protocole d'essais pour valider la portée radio, la commande PWM des moteurs et la télémétrie."
                    },
                    {
                        code: "Implanter ESE • AC24.01ESE",
                        title: "Appliquer une procédure de fabrication pour implanter les composants matériels et/ou logiciels",
                        desc: "Assemblage des composants sur les circuits imprimés et flashage du firmware embarqué C/C++."
                    },
                    {
                        code: "Implanter ESE • AC24.02ESE",
                        title: "Évaluer la conformité du système",
                        desc: "Vérification électrique et fonctionnelle des cartes assemblées par rapport aux schémas et au cahier des charges."
                    }
                ]
            },
            p1: {
                context: "Projet académique de 1re année de BUT GEII consistant à concevoir l'électronique embarquée d'un robot autonome capable de suivre un tracé au sol.",
                tech: [
                    "<strong>Analyse fonctionnelle :</strong> Définition du cahier des charges, dimensionnement des capteurs optiques infrarouges et de l'étage de puissance moteur.",
                    "<strong>CAO Électronique :</strong> Saisie du schéma électrique et routage du circuit imprimé sous KiCad en respectant les contraintes de largeur de pistes et de plan de masse.",
                    "<strong>Dossier de fabrication :</strong> Génération des fichiers Gerber, perçage et nomenclature (BOM) prêts pour la mise en production."
                ],
                result: "Carte fabriquée et fonctionnelle permettant le pilotage différentiel des moteurs en PWM selon l'écart mesuré par les capteurs.",
                competencies: [
                    {
                        code: "Concevoir • AC11.01",
                        title: "Produire une analyse fonctionnelle d'un système simple",
                        desc: "Définition des spécifications des capteurs optiques infrarouges et de la commande différentielle des moteurs en PWM."
                    },
                    {
                        code: "Concevoir • AC11.03",
                        title: "Rédiger un dossier de fabrication à partir d'un dossier de conception",
                        desc: "Routage PCB sous KiCad et génération des fichiers Gerber, de perçage et de la nomenclature (BOM)."
                    }
                ]
            },
            p2: {
                context: "Projet académique consistant à vérifier l'état de fonctionnement d'un dé électronique : une carte électronique générant aléatoirement un chiffre entre 1 et 6 et l'affichant sur un afficheur 7 segments.",
                tech: [
                    "<strong>Analyse fonctionnelle par blocs :</strong> Étude séparée de chaque composant correspondant à une fonction (génération d'horloge, comptage, décodage 7 segments), puis validation du comportement global de la carte.",
                    "<strong>Mesures & Signaux d'entrée/sortie :</strong> Relevé et vérification des signaux logiques d'entrée/sortie sur chaque circuit intégré ainsi que contrôle visuel de l'affichage 7 segments.",
                    "<strong>Diagnostic & Correction :</strong> Localisation précise des dysfonctionnements pouvant survenir sur la carte, rédaction du bilan d'anomalies et mise en œuvre des actions correctives."
                ],
                result: "Identification méthodique des défauts matériels, validation complète de la séquence d'affichage de 1 à 6 et remise en conformité de la carte.",
                competencies: [
                    {
                        code: "Vérifier • AC12.01",
                        title: "Appliquer une procédure d'essais",
                        desc: "Tests séquentiels bloc par bloc (oscillateur, compteur, décodeur 7 segments) suivis de la validation globale de la carte."
                    },
                    {
                        code: "Vérifier • AC12.02",
                        title: "Identifier un dysfonctionnement",
                        desc: "Relevé et analyse des signaux logiques en entrée et en sortie de chaque circuit intégré pour localiser les composants défaillants."
                    },
                    {
                        code: "Vérifier • AC12.03",
                        title: "Décrire un dysfonctionnement",
                        desc: "Rédaction d'un compte-rendu structuré des anomalies constatées et des actions correctives appliquées."
                    }
                ]
            },
            p3: {
                context: "Conception d'un module d'acquisition analogique permettant de mesurer la température ambiante et de convertir le signal pour un traitement numérique.",
                tech: [
                    "<strong>Conditionnement de signal :</strong> Étude du capteur thermique, filtrage analogique et adaptation d'impédance.",
                    "<strong>Routage KiCad :</strong> Placement optimisé pour limiter l'auto-échauffement du capteur et génération des fichiers de fabrication.",
                    "<strong>Validation expérimentale :</strong> Relevés comparatifs en enceinte thermique / banc de mesure et tracé de la courbe d'étalonnage."
                ],
                result: "Écart de mesure conforme aux tolérances attendues sur l'ensemble de la plage de température testée.",
                competencies: [
                    {
                        code: "Concevoir • AC11.03",
                        title: "Rédiger un dossier de fabrication à partir d'un dossier de conception",
                        desc: "Routage de la carte d'acquisition thermique sous KiCad et export des fichiers de production."
                    },
                    {
                        code: "Vérifier • AC12.01",
                        title: "Appliquer une procédure d'essais",
                        desc: "Réalisation des relevés de température sur banc de mesure et tracé de la courbe d'étalonnage."
                    }
                ]
            },
            p4: {
                context: "Ensemble de travaux pratiques et projets sur cartes de développement STM32 Nucleo visant à maîtriser l'architecture embarquée, la programmation bas niveau et le diagnostic.",
                tech: [
                    "<strong>Solutions techniques & Prototypage :</strong> Sélection et configuration des périphériques internes (horloges, GPIO, timers PWM, ADC, bus UART/I2C/SPI) en C/C++.",
                    "<strong>Interface & affichage :</strong> Pilotage d'afficheurs et gestion d'interruptions matérielles pour une exécution temps réel.",
                    "<strong>Diagnostic & Cause racine :</strong> Utilisation du débogueur matériel (points d'arrêt, registres) et de l'oscilloscope pour isoler l'origine exacte des anomalies."
                ],
                result: "Acquisition d'une méthodologie complète de conception, de test et de diagnostic sur microcontrôleurs ARM Cortex-M.",
                competencies: [
                    {
                        code: "Concevoir • AC11.02",
                        title: "Réaliser un prototype pour des solutions techniques matériel et/ou logiciel",
                        desc: "Développement et test de firmware embarqué en C/C++ sur cible STM32 Nucleo avec gestion d'interruptions."
                    },
                    {
                        code: "Concevoir • AC21.01",
                        title: "Proposer des solutions techniques liées à l'analyse fonctionnelle",
                        desc: "Sélection et paramétrage des périphériques internes adaptés (timers PWM, ADC, bus UART/I2C/SPI)."
                    },
                    {
                        code: "Maintenir • AC23.03 & AC23.04",
                        title: "Diagnostiquer un dysfonctionnement et identifier sa cause racine",
                        desc: "Analyse des trames sur bus de communication, inspection des registres au débogueur et mesures à l'oscilloscope."
                    }
                ]
            },
            p5: {
                context: "Application mobile personnelle conçue pour digitaliser sa garde-robe, catégoriser ses vêtements et composer facilement des tenues au quotidien.",
                tech: [
                    "<strong>Développement multiplateforme :</strong> Architecture de l'interface et de la logique applicative avec Flutter et Dart.",
                    "<strong>Gestion des données :</strong> Ajout de vêtements avec photo, filtrage par catégorie, saison ou couleur et sauvegarde locale.",
                    "<strong>Ergonomie :</strong> Interface épurée pensée pour un accès rapide sur smartphone."
                ],
                result: "Application en cours de développement : fonctionnalités de base opérationnelles, amélioration de l'interface et ajout de nouveaux filtres en cours."
            },
            p6: {
                context: "Développement personnel d'un mod personnalisé pour Minecraft afin d'ajouter de nouvelles mécaniques de jeu et outils utilitaires.",
                tech: [
                    "<strong>Développement Kotlin :</strong> Implémentation de fonctionnalités personnalisées via l'API Fabric en exploitant la programmation orientée objet et événementielle.",
                    "<strong>Tests & Débogage :</strong> Analyse des stacktraces, résolution des conflits d'exécution et optimisation des performances côté client/serveur."
                ],
                result: "Mod en cours de développement continu : premières mécaniques fonctionnelles, ajout progressif de nouvelles fonctionnalités et phases de tests."
            }
        },
        life_eyebrow: "En dehors de l'ingénierie",
        life_page_title: "Voyages, Passions & Vie étudiante",
        life_page_lead: "Ce qui m'anime au quotidien au-delà de l'électronique et du code : découvrir de nouvelles cultures, le sport collectif, la boulangerie maison, le bivouac et l'engagement associatif.",
        life_sec_travel: "Voyages & Ouverture internationale",
        travel_usa_meta: "États-Unis • 2024–2025",
        travel_usa_title: "Année d'échange — Mendon, Michigan",
        travel_usa_desc: "Immersion complète d'une année scolaire dans un lycée américain (Mendon High School). Une expérience déterminante qui m'a permis de devenir bilingue (anglais C1), de gagner en autonomie et de m'intégrer à une nouvelle culture.",
        travel_jp_meta: "Asie • Tokyo & Osaka",
        travel_jp_title: "Voyage au Japon",
        travel_jp_desc: "Découverte du Japon en autonomie entre Tokyo et Osaka : culture urbaine et traditionnelle, gastronomie locale, exploration des quartiers technologiques et ouverture vers une possible expérience professionnelle à l'international.",
        travel_eu_meta: "Europe Centrale • Interrail",
        travel_eu_title: "Itinéraire Interrail : Slovénie, Autriche & Allemagne",
        travel_eu_desc: "Voyage itinérant en train à travers l'Europe centrale : organisation des étapes, découverte des paysages alpins de Slovénie et d'Autriche, et immersion culturelle dans les villes allemandes.",
        life_sec_hobbies: "Passions & Savoir-faire",
        hobby_basket_meta: "Sport & Esprit d'équipe",
        hobby_basket_title: "Basketball",
        hobby_basket_desc: "Pratique régulière du basketball (notamment en format 3x3 et matchs pickup, y compris lors de mes déplacements à l'étranger). Un sport qui développe la vision du jeu, l'esprit collectif et la persévérance.",
        hobby_cook_meta: "Gastronomie & Précision",
        hobby_cook_title: "Cuisine, Pâtisserie & Pizzas maison",
        hobby_cook_desc: "Passionné par la boulangerie et la pâtisserie maison : réalisation de pains, baguettes, brioches et pâtes à pizza. J'aime l'aspect presque scientifique du dosage, des taux d'hydratation et des temps de fermentation.",
        hobby_trek_meta: "Plein air & Autonomie",
        hobby_trek_title: "Bivouac & Trek",
        hobby_trek_desc: "Randonnées itinérantes et nuits en bivouac en pleine nature : préparation de l'itinéraire, gestion du matériel en autonomie, endurance et déconnexion loin du quotidien.",
        hobby_bia_meta: "Aéronautique • Diplôme",
        hobby_bia_title: "Aéronautique & Titulaire du BIA",
        hobby_bia_desc: "Titulaire du Brevet d'Initiation Aéronautique (BIA). Intérêt marqué pour l'aérodynamique, la météorologie, la navigation et les systèmes embarqués critiques utilisés dans l'aviation.",
        life_sec_assoc: "Engagement étudiant",
        assoc_bde_meta: "IUT de Montpellier • Vie associative",
        assoc_bde_title: "Membre actif du BDE GEII",
        assoc_bde_desc: "Investi au sein du Bureau des Étudiants (BDE) du département GEII à l'IUT de Montpellier : participation à l'organisation d'événements étudiants, accueil et intégration des nouvelles promotions, et animation de la vie de campus. Une expérience enrichissante en gestion d'équipe, logistique et communication.",
        footer_text: "Romain Danlos — Portfolio BUT GEII"
    },
    en: {
        auto_notice: "",
        nav_home: "Home",
        nav_about: "About",
        nav_projects: "Projects",
        nav_life: "Life & Passions",
        nav_exp: "Experience",
        nav_contact: "Contact",
        hero_eyebrow: "Bachelor of Technology (BUT) in Electrical Engineering & Industrial Computing",
        hero_title: "Designing and validating reliable hardware and software systems.",
        hero_desc: "Undergraduate student in Electrical Engineering and Embedded Systems at IUT de Montpellier, focused on PCB design, microcontroller firmware, and software tools.",
        pill_elec: "Electronics",
        pill_emb: "Embedded Systems",
        pill_soft: "Software Development",
        btn_all_projects: "Explore my projects",
        btn_discover_about: "Learn more about my profile",
        btn_contact: "Contact me",
        preview_title: "Featured Project",
        preview_lead: "Project currently in progress, before exploring the full project catalog.",
        badge_wip: "In progress",
        badge_done: "Completed",
        cat_school: "Academic project",
        cat_personal: "Personal project",
        feat_proj_name: "Custom RC Car & Transmitter",
        feat_proj_subtitle: "PCB design, wireless link, and embedded firmware",
        feat_proj_desc: "Ongoing development of an RC car platform and matching controller: custom PCB design, wireless link (2.4 GHz / Bluetooth), and microcontroller firmware for control and testing.",
        btn_see_all_projects: "View all projects & skills →",
        home_explore_title: "Explore the Portfolio",
        home_explore_lead: "Jump directly to each section to discover my background, engineering projects, and goals.",
        home_card_about_meta: "Profile • Technical & Motivations",
        home_card_about_desc: "Discover my technical approach, engineering motivations, personal background, and download my French or English resume.",
        home_card_about_btn: "Discover my profile →",
        home_card_exp_meta: "May 2027 Internship • Field Work",
        home_card_exp_desc: "View my technical internship search starting May 2027 (with a wish for international exposure) along with my hands-on work experience.",
        home_card_exp_btn: "View my experience →",
        home_card_life_meta: "International • Sports & Student Union",
        home_card_life_desc: "My US exchange year, travels in Japan and Europe, basketball, home bread baking, wilderness trekking, and the GEII student association.",
        home_card_life_btn: "Explore my passions →",

        about_eyebrow: "Profile & Vision",
        about_title: "About",
        about_lead: "My technical approach, engineering motivations, personal journey, and resume.",
        about_pillar1_meta: "01 • Engineering & Craft",
        about_pillar1_title: "Technical Approach",
        about_pillar1_p1: "Currently pursuing a Bachelor of Technology (BUT) in Electrical Engineering and Industrial Computing (GEII) at IUT de Montpellier, I specialize in electronics and embedded systems, approaching every project as a unified hardware-software system.",
        about_pillar1_p2: "From functional analysis and PCB layout in KiCad to C/C++ firmware on STM32 microcontrollers, wireless integration (2.4 GHz RF, Bluetooth), and oscilloscope validation, I place strong emphasis on rigorous testing and reliability.",
        about_pillar2_meta: "02 • Ambition & Goals",
        about_pillar2_title: "My Motivations",
        about_pillar2_p1: "What drives me most is understanding how a system works down to the lowest level and turning specifications or an idea into a tangible, measurable, working prototype.",
        about_pillar2_p2: "Curious and globally minded, I hope to contribute my electronics and embedded systems skills to an engineering team starting May 2027—ideally through an international experience—and continue toward an engineering degree focused on complex systems.",
        about_pillar3_meta: "03 • Human Journey & Openness",
        about_pillar3_title: "Personal Perspective",
        about_pillar3_p1: "My full academic exchange year at an American high school (Mendon High School, Michigan) deeply shaped who I am: it taught me to adapt quickly to new environments, grow self-reliant, and communicate fluently in English (C1 level).",
        about_pillar3_p2: "Outside coursework, I am actively involved in the GEII student association (BDE), develop mobile apps and game mods out of curiosity, and cultivate endurance and precision through basketball, wilderness trekking, and home baking.",
        about_details_heading: "Education, Technical Skills & Resume",
        btn_discover_life: "Explore my travels & hobbies →",
        about_edu_title: "Academic Background",
        about_but: "<strong>BUT GEII — IUT de Montpellier:</strong> Majoring in Electronics and Embedded Systems.",
        about_usa: "<strong>Exchange Year (2024–2025):</strong> Mendon High School, Michigan (USA) — Fluent English (C1).",
        about_bac: "<strong>Baccalauréat &amp; Certifications:</strong> Mathematics &amp; Engineering Sciences tracks, Aeronautical Initiation Certificate (BIA).",
        about_skills_title: "Technical Skills",
        about_skill_elec: "<strong>Electronics &amp; ECAD:</strong> Schematic capture and PCB layout (KiCad), analog and digital simulation (VHDL, Quartus).",
        about_skill_emb: "<strong>Embedded Systems:</strong> STM32 microcontroller firmware in C/C++, communication buses, testing and measurements.",
        about_skill_soft: "<strong>Software Development:</strong> Mobile apps (Flutter/Dart), Kotlin/Java development, and scripting.",
        about_cv_title: "Resume &amp; Goal",
        about_cv_desc: "Find details of my education, technical projects, and experience. Choose which resume version to download:",
        btn_dl_cv: "Download Resume (PDF)",
        cv_choose_prompt: "Which resume version would you like to download?",
        cv_btn_fr: "🇫🇷 French CV",
        cv_btn_en: "🇬🇧 English CV",

        exp_eyebrow: "Career Path & Objectives",
        exp_title: "Experience",
        exp_lead: "Career objectives, technical internship search, and hands-on field experience.",
        exp_sec_goal: "Career Objective",
        exp1_date: "Starting May 2027",
        exp1_title: "Technical Internship Search (Open to International Opportunities)",
        exp1_desc: "As part of my BUT GEII degree, I am seeking an 8 to 10+ week technical internship starting May 2027, with the wish to gain international experience while remaining open to any rewarding opportunity in electronics and embedded systems.",
        exp1_b1: "<strong>Areas of Interest:</strong> PCB design (KiCad), microcontroller firmware development (STM32, C/C++), robotics, sensors, and wireless communicating systems.",
        exp1_b2: "<strong>Work Environment:</strong> French- or English-speaking teams (C1 fluent English gained during a full exchange year in the United States).",
        exp1_b3: "<strong>Mobility:</strong> Hoping to complete this internship abroad (Asia, North America, or Europe), while remaining open to opportunities in France.",
        exp_propose_btn: "Discuss an internship opportunity →",
        exp_sec_field: "Field Experience & Responsibilities",
        exp2_date: "Seasonal Work",
        exp2_title: "Seasonal Beach Attendant",
        exp2_desc: "Customer service, organization, responsiveness, and teamwork in a high-traffic environment.",
        exp2_b1: "<strong>International Customer Service:</strong> Assisting and advising diverse visitors in both French and English.",
        exp2_b2: "<strong>Logistics &amp; Reliability:</strong> Equipment setup, maintenance, and crowd-flow management during peak hours.",
        exp2_b3: "<strong>Teamwork:</strong> Smooth coordination with teammates under fast-paced conditions.",
        exp3_date: "IUT de Montpellier • Student Leadership",
        exp3_title: "Event & Campus Logistics — GEII Student Association (BDE)",
        exp3_desc: "Active involvement in organizing and managing student life for the Electrical Engineering & Industrial Computing department.",
        exp3_b1: "<strong>Project Coordination:</strong> Planning integration events and coordinating between students and faculty staff.",
        exp3_b2: "<strong>Communication:</strong> Promoting campus activities across Year 1, Year 2, and Year 3 cohorts.",
        exp3_b3: "<strong>Responsibility:</strong> Event logistics, welcoming incoming students, and fostering department cohesion.",

        contact_eyebrow: "Connections & Opportunities",
        contact_title: "Contact",
        contact_lead: "Get in touch to discuss a project, an internship opportunity, or a technical collaboration.",
        contact_mail_label: "Email & Messaging",
        contact_mail_desc: "For internship opportunities, technical questions, or full application materials, feel free to reach out via email or WhatsApp.",
        contact_mail_btn: "Send an email",
        contact_wa_btn: "Message on WhatsApp",
        contact_social_label: "Professional Network",
        contact_social_desc: "Follow my academic updates, technical builds, and connect with me on LinkedIn.",
        contact_li_btn: "View LinkedIn Profile",
        contact_topics_title: "Practical Information",
        contact_info1_meta: "Location & Mobility",
        contact_info1_title: "Montpellier & International Openness",
        contact_info1_desc: "Based in Montpellier (France) during my BUT GEII degree, I am mobile and hope to complete my May 2027 internship abroad (Asia, North America, Europe), while remaining open to opportunities in France.",
        contact_info2_meta: "Communication",
        contact_info2_title: "Working Languages",
        contact_info2_desc: "Available for discussions in French (native) and fluent English (C1 level backed by a full academic year in the United States).",
        contact_info3_meta: "Documents",
        contact_info3_title: "Curriculum Vitae",
        contact_info3_desc: "You can download my French or English resume directly from the About page.",
        contact_info3_btn: "Go to Resumes →",

        btn_back_home: "← Back to Home",
        projects_page_title: "All Projects & Competencies",
        projects_page_lead: "Complete overview of my academic and personal projects in electronics, embedded systems, and software development. Click any project to inspect its technical implementation and applied competencies.",
        filter_all: "All",
        filter_school: "Academic Projects",
        filter_personal: "Personal Projects",
        p0_title: "Custom RC Car & Transmitter",
        p0_desc: "Ongoing hardware PCB design, wireless communication (2.4 GHz / Bluetooth), and embedded firmware development.",
        p1_title: "Line-Following Robot (KiCad)",
        p1_desc: "Schematic capture, PCB layout, and manufacturing file preparation for an autonomous line-following robot.",
        p2_title: "Electronic Dice (7-Segment Display)",
        p2_desc: "Functional verification of an electronic board generating numbers 1 to 6 on a 7-segment display and fault diagnosis.",
        p3_title: "Temperature Sensor (KiCad)",
        p3_desc: "Thermal acquisition PCB routing and experimental validation of temperature readings.",
        p4_title: "STM32 Development in C/C++",
        p4_desc: "Firmware prototyping, peripheral/display drivers, and on-target embedded debugging.",
        p5_title: "Wardrobe Management Mobile App",
        p5_desc: "Cross-platform mobile app to organize and find clothing items easily.",
        p6_title: "Minecraft Modding in Kotlin",
        p6_desc: "Custom feature development, testing, and runtime issue debugging.",
        card_click_more: "Click for more details →",
        modal_sec_context: "Context & Objectives",
        modal_sec_tech: "Technical Implementation",
        modal_sec_result: "Results & Validation",
        modal_sec_comp: "BUT GEII Competencies (Learning Outcomes & Description)",
        project_details: {
            p0: {
                context: "Year 2 BUT GEII academic project aimed at designing and de-risking a custom RC vehicle and matching transmitter, bridging PCB hardware, wireless links, and embedded firmware.",
                tech: [
                    "<strong>Architecture & De-risking:</strong> Component selection (STM32, H-bridge motor driver, servo), power stage sizing, and signal-loss fail-safe implementation.",
                    "<strong>Wireless Communication:</strong> Dual 2.4 GHz RF (long-range control) and Bluetooth (telemetry & diagnostics) links with dedicated status LEDs.",
                    "<strong>Validation Protocol & Integration:</strong> Functional test plan definition, PCB assembly, C/C++ firmware flashing, and system conformity checks."
                ],
                result: "Schematics and PCB routing completed; hardware assembly and wireless link validation currently underway.",
                competencies: [
                    {
                        code: "Design • AC21.01",
                        title: "Propose technical solutions aligned with functional analysis",
                        desc: "Selecting the STM32 microcontroller architecture, H-bridge motor driver, communication buses, and 2.4 GHz RF / BLE links."
                    },
                    {
                        code: "Design • AC21.02",
                        title: "De-risk selected technical solutions",
                        desc: "Sizing power stages, implementing a signal-loss fail-safe mechanism, and validating subsystems incrementally."
                    },
                    {
                        code: "Verify • AC22.01",
                        title: "Identify tests and measurements to validate system operation",
                        desc: "Defining the validation test protocol for RF range, PWM motor control, and telemetry."
                    },
                    {
                        code: "Deploy ESE • AC24.01ESE",
                        title: "Apply a manufacturing procedure to integrate hardware/software components",
                        desc: "Soldering and assembling PCB components and flashing the embedded C/C++ firmware."
                    },
                    {
                        code: "Deploy ESE • AC24.02ESE",
                        title: "Evaluate system conformity",
                        desc: "Conducting electrical and functional checks on assembled boards against schematics and specifications."
                    }
                ]
            },
            p1: {
                context: "First-year BUT GEII academic project focused on designing the onboard electronics for an autonomous line-following robot.",
                tech: [
                    "<strong>Functional Analysis:</strong> System specifications, infrared optical sensor array sizing, and motor drive stage design.",
                    "<strong>ECAD Layout:</strong> Schematic capture and PCB routing in KiCad respecting trace width rules and ground plane integrity.",
                    "<strong>Manufacturing Package:</strong> Generation of Gerber files, drill files, and Bill of Materials (BOM) ready for production."
                ],
                result: "Manufactured and working PCB driving differential PWM motor control based on sensor feedback.",
                competencies: [
                    {
                        code: "Design • AC11.01",
                        title: "Produce a functional analysis of a simple system",
                        desc: "Specifying the infrared optical sensor array and differential PWM motor control stage."
                    },
                    {
                        code: "Design • AC11.03",
                        title: "Draft a manufacturing file from a design file",
                        desc: "Routing the PCB in KiCad and generating Gerber, drill, and Bill of Materials (BOM) files."
                    }
                ]
            },
            p2: {
                context: "Academic project focused on verifying the operation of an electronic dice—a circuit board that generates a number between 1 and 6 and shows it on a 7-segment display.",
                tech: [
                    "<strong>Block-by-Block Analysis:</strong> Individual study of each IC corresponding to a specific function (clock generation, counting, 7-segment decoding), followed by full-board system verification.",
                    "<strong>I/O Signal Measurements:</strong> Probing input and output logic signals on every chip and inspecting the 7-segment display output.",
                    "<strong>Fault Diagnosis & Repair:</strong> Locating board malfunctions, documenting observed discrepancies, and implementing corrective fixes."
                ],
                result: "Systematic localization of hardware faults, full validation of the 1-to-6 display sequence, and restoration of proper board operation.",
                competencies: [
                    {
                        code: "Verify • AC12.01",
                        title: "Apply a test procedure",
                        desc: "Executing sequential block-by-block tests (oscillator, counter, 7-segment decoder) followed by full-board validation."
                    },
                    {
                        code: "Verify • AC12.02",
                        title: "Identify a malfunction",
                        desc: "Probing and analyzing logic input/output signals on each IC to isolate faulty components."
                    },
                    {
                        code: "Verify • AC12.03",
                        title: "Describe a malfunction",
                        desc: "Writing a structured fault report documenting observed discrepancies and corrective actions."
                    }
                ]
            },
            p3: {
                context: "Design of an analog acquisition module to measure ambient temperature and condition the signal for digital processing.",
                tech: [
                    "<strong>Signal Conditioning:</strong> Thermal sensor analysis, analog filtering, and impedance matching.",
                    "<strong>KiCad Routing:</strong> Thermal-aware component placement to minimize self-heating and manufacturing file export.",
                    "<strong>Experimental Validation:</strong> Comparative measurements and calibration curve plotting."
                ],
                result: "Measurement accuracy verified within expected tolerances across the tested temperature range.",
                competencies: [
                    {
                        code: "Design • AC11.03",
                        title: "Draft a manufacturing file from a design file",
                        desc: "Routing the thermal acquisition PCB in KiCad and exporting production manufacturing files."
                    },
                    {
                        code: "Verify • AC12.01",
                        title: "Apply a test procedure",
                        desc: "Performing benchmark temperature measurements and plotting the sensor calibration curve."
                    }
                ]
            },
            p4: {
                context: "Series of embedded labs and projects on STM32 Nucleo boards to master embedded architecture, bare-metal/HAL programming, and root-cause diagnostics.",
                tech: [
                    "<strong>Technical Solutions & Prototyping:</strong> Peripheral selection and setup (clock tree, GPIO, PWM timers, ADCs, UART/I2C/SPI buses) in C/C++.",
                    "<strong>Peripherals & Display:</strong> Display drivers and hardware interrupt handling for real-time responsiveness.",
                    "<strong>Diagnostics & Root Cause:</strong> Hardware debugger breakpoints, register inspection, and oscilloscope waveform analysis to isolate fault root causes."
                ],
                result: "Solid end-to-end methodology in designing, testing, and diagnosing ARM Cortex-M embedded systems.",
                competencies: [
                    {
                        code: "Design • AC11.02",
                        title: "Build a prototype for hardware and/or software technical solutions",
                        desc: "Developing and testing C/C++ embedded firmware on STM32 Nucleo boards using hardware interrupts."
                    },
                    {
                        code: "Design • AC21.01",
                        title: "Propose technical solutions aligned with functional analysis",
                        desc: "Selecting and configuring appropriate internal peripherals (PWM timers, ADCs, UART/I2C/SPI buses)."
                    },
                    {
                        code: "Maintain • AC23.03 & AC23.04",
                        title: "Diagnose a malfunction and identify its root cause",
                        desc: "Analyzing communication bus frames, inspecting debugger registers, and probing waveforms on an oscilloscope."
                    }
                ]
            },
            p5: {
                context: "Personal mobile app built to digitize a wardrobe, categorize clothing items, and plan daily outfits effortlessly.",
                tech: [
                    "<strong>Cross-Platform Development:</strong> UI and application logic built with Flutter and Dart.",
                    "<strong>Data Management:</strong> Photo capture, filtering by category, season, or color, and local storage.",
                    "<strong>UX Design:</strong> Clean mobile-first interface designed for fast everyday browsing."
                ],
                result: "Currently in active development: core wardrobe features are working, with UI refinements and additional filters underway."
            },
            p6: {
                context: "Personal development of a custom Minecraft mod introducing new gameplay mechanics and utility tools.",
                tech: [
                    "<strong>Kotlin Development:</strong> Custom features built on the Fabric API using object-oriented and event-driven patterns.",
                    "<strong>Testing & Debugging:</strong> Stacktrace analysis, runtime conflict resolution, and client/server performance tuning."
                ],
                result: "Ongoing personal project: initial mechanics implemented and tested, with new custom features actively being added."
            }
        },
        life_eyebrow: "Beyond Engineering",
        life_page_title: "Travels, Passions & Student Life",
        life_page_lead: "What drives me outside of electronics and coding: exploring new cultures, team sports, home baking, wilderness trekking, and student association leadership.",
        life_sec_travel: "Travels & International Outlook",
        travel_usa_meta: "United States • 2024–2025",
        travel_usa_title: "Exchange Year — Mendon, Michigan",
        travel_usa_desc: "Full academic year immersed in an American high school (Mendon High School). A defining experience that brought me to C1-level English fluency, built independence, and strengthened cross-cultural adaptability.",
        travel_jp_meta: "Asia • Tokyo & Osaka",
        travel_jp_title: "Trip to Japan",
        travel_jp_desc: "Independent travel across Tokyo and Osaka: experiencing traditional and modern Japanese culture, local cuisine, tech districts, and exploring future international engineering opportunities.",
        travel_eu_meta: "Central Europe • Interrail",
        travel_eu_title: "Interrail Route: Slovenia, Austria & Germany",
        travel_eu_desc: "Overland train journey through Central Europe: planning multi-city itineraries, exploring the Alpine landscapes of Slovenia and Austria, and immersing in German cities.",
        life_sec_hobbies: "Passions & Craft",
        hobby_basket_meta: "Sports & Teamwork",
        hobby_basket_title: "Basketball",
        hobby_basket_desc: "Regular basketball player (especially 3x3 and pickup games, including while traveling abroad). A sport that sharpens court vision, teamwork, and resilience.",
        hobby_cook_meta: "Baking & Precision",
        hobby_cook_title: "Cooking, Pastry & Homemade Pizza",
        hobby_cook_desc: "Passionate about home bread baking, pastry, and pizza dough—from baguettes and brioche to high-hydration doughs. I enjoy the almost scientific precision of ratios, fermentation schedules, and temperature control.",
        hobby_trek_meta: "Outdoors & Self-Reliance",
        hobby_trek_title: "Wilderness Camping & Trekking",
        hobby_trek_desc: "Multi-day hiking and wild camping in nature: route planning, self-sufficient gear management, endurance, and disconnecting outdoors.",
        hobby_bia_meta: "Aviation • Certification",
        hobby_bia_title: "Aviation & Aeronautical Certificate (BIA)",
        hobby_bia_desc: "Holder of the French Aeronautical Initiation Certificate (BIA), with a strong interest in aerodynamics, meteorology, navigation, and safety-critical avionics.",
        life_sec_assoc: "Student Involvement",
        assoc_bde_meta: "IUT de Montpellier • Student Union",
        assoc_bde_title: "Active Member of the GEII Student Association (BDE)",
        assoc_bde_desc: "Actively involved in the GEII Student Association at IUT de Montpellier: organizing student events, welcoming incoming cohorts, and building campus spirit—gaining hands-on experience in teamwork, logistics, and communication.",
        footer_text: "Romain Danlos — BUT GEII Portfolio"
    },
    ja: {
        auto_notice: "注：この日本語ページは自動翻訳されています。",
        nav_home: "ホーム",
        nav_about: "自己紹介",
        nav_projects: "プロジェクト",
        nav_life: "ライフ＆趣味",
        nav_exp: "経験",
        nav_contact: "お問い合わせ",
        hero_eyebrow: "BUT GEII — 電子工学・組込みシステム専攻",
        hero_title: "信頼性の高いハードウェアおよびソフトウェアシステムの設計と検証。",
        hero_desc: "モンペリエ大学IUTで電子工学と組込みシステムを専攻。PCB設計、マイコン開発、ソフトウェア開発に取り組んでいます。",
        pill_elec: "電子工学",
        pill_emb: "組込みシステム",
        pill_soft: "ソフトウェア開発",
        btn_all_projects: "プロジェクト一覧を見る",
        btn_discover_about: "プロフィールの詳細を見る",
        btn_contact: "お問い合わせ",
        preview_title: "注目プロジェクト",
        preview_lead: "現在進行中の開発プロジェクトをご紹介します。",
        badge_wip: "進行中",
        badge_done: "完了",
        cat_school: "学校プロジェクト",
        cat_personal: "個人プロジェクト",
        feat_proj_name: "自作RCカー＆送信機システム",
        feat_proj_subtitle: "PCB設計・無線通信・組込みファームウェア",
        feat_proj_desc: "RCカー本体と専用送信機を開発中です。プリント基板設計、無線通信（2.4 GHz / Bluetooth）、制御・検証用ファームウェアに取り組んでいます。",
        btn_see_all_projects: "すべてのプロジェクトとスキルを見る →",
        home_explore_title: "ポートフォリオを探索する",
        home_explore_lead: "各ページへ移動し、経歴、技術プロジェクト、今後の目標をご覧ください。",
        home_card_about_meta: "プロフィール • 技術・志望動機",
        home_card_about_desc: "技術へのアプローチ、エンジニアリングへの志望動機、これまでの歩み、履歴書（PDF）をご覧いただけます。",
        home_card_about_btn: "プロフィールを見る →",
        home_card_exp_meta: "2027年5月インターン • 実務経験",
        home_card_exp_desc: "2027年5月からの技術インターンシップ希望内容（海外経験への意欲を含む）と、これまでの実務経験を掲載しています。",
        home_card_exp_btn: "経験を見る →",
        home_card_life_meta: "国際経験 • スポーツ・学生会",
        home_card_life_desc: "米国高校留学、日本やヨーロッパへの旅、バスケットボール、パン作り、ビバーク、BDE学生会活動について紹介しています。",
        home_card_life_btn: "ライフ＆趣味を見る →",

        about_eyebrow: "プロフィール・ビジョン",
        about_title: "自己紹介",
        about_lead: "技術的なアプローチ、エンジニアリングへの志望動機、パーソナルな背景、および履歴書。",
        about_pillar1_meta: "01 • エンジニアリング・技術力",
        about_pillar1_title: "技術的アプローチ",
        about_pillar1_p1: "現在、モンペリエ大学技術短期大学部（IUT de Montpellier）の電気工学・産業情報学科（BUT GEII）にて電子工学および組込みシステムを専攻しており、ハードウェアとソフトウェアを一体として捉えるシステム開発に取り組んでいます。",
        about_pillar1_p2: "機能分析やKiCadによる回路図・PCB設計から、STM32マイコンのC/C++ファームウェア開発、無線通信（2.4 GHz RF・Bluetooth）の統合、オシロスコープを用いた実機検証まで、徹底した試験と信頼性の確保を重視しています。",
        about_pillar2_meta: "02 • 志望動機・目標",
        about_pillar2_title: "モチベーションと目標",
        about_pillar2_p1: "私の最大の原動力は、システムが細部までどのように動作するのかを深く理解し、仕様やアイデアを実際に測定・検証可能なプロトタイプへと形にすることです。",
        about_pillar2_p2: "国際的な視野を持ち、2027年5月からは技術チームの一員として電子工学・組込みシステムの力を活かしたいと考えており、可能であれば海外での実務経験を積みたいと願っています。その後は複雑システムを扱うエンジニア課程への進学を目指しています。",
        about_pillar3_meta: "03 • 国際経験・パーソナリティ",
        about_pillar3_title: "パーソナルな歩み",
        about_pillar3_p1: "米国ミシガン州の高校（Mendon High School）での1年間の交換留学は、新しい環境へ素早く適応する力、自立心、そして実務・技術コミュニケーションに通用する英語力（C1レベル）を培う大きな転機となりました。",
        about_pillar3_p2: "学業以外では、学科学生会（BDE GEII）の運営や個人でのモバイルアプリ・Mod開発に取り組むほか、バスケットボール、ビバーク、パン作りを通じて粘り強さと精密さを養っています。",
        about_details_heading: "学歴・技術スキル・履歴書",
        btn_discover_life: "旅行・趣味・学生生活を見る →",
        about_edu_title: "学歴・資格",
        about_but: "<strong>BUT GEII — モンペリエIUT：</strong> 電子工学・組込みシステムコース。",
        about_usa: "<strong>高校交換留学（2024–2025）：</strong> 米国ミシガン州 Mendon High School — 英語力 C1レベル。",
        about_bac: "<strong>バカロレア・資格：</strong> 数学・工学科学専攻、航空入門資格（BIA）取得。",
        about_skills_title: "技術スキル",
        about_skill_elec: "<strong>電子工学・CAD：</strong> 回路設計・PCBレイアウト（KiCad）、アナログ・論理シミュレーション（VHDL、Quartus）。",
        about_skill_emb: "<strong>組込みシステム：</strong> STM32マイコン開発（C/C++）、通信バス制御、測定・評価試験。",
        about_skill_soft: "<strong>ソフトウェア開発：</strong> モバイルアプリ開発（Flutter/Dart）、Kotlin/Java開発、スクリプト作成。",
        about_cv_title: "履歴書・目標",
        about_cv_desc: "学歴、技術プロジェクト、経験をまとめた履歴書をダウンロードできます。言語を選択してください：",
        btn_dl_cv: "履歴書をダウンロード (PDF)",
        cv_choose_prompt: "どちらの言語の履歴書をダウンロードしますか？",
        cv_btn_fr: "🇫🇷 フランス語版 CV",
        cv_btn_en: "🇬🇧 英語版 CV",

        exp_eyebrow: "キャリア目標・実務経験",
        exp_title: "経験",
        exp_lead: "今後のキャリア目標、技術インターンシップの希望内容、および現場での実務経験。",
        exp_sec_goal: "キャリア目標",
        exp1_date: "2027年5月〜",
        exp1_title: "技術インターンシップ希望（海外経験への意欲）",
        exp1_desc: "BUT GEIIの課程の一環として、2027年5月より8〜10週間以上の技術インターンシップ先を探しています。電子工学・組込みシステム分野での幅広い学びの機会に開かれつつ、ぜひ海外での実務経験を積みたいと考えています。",
        exp1_b1: "<strong>関心分野：</strong> 電子基板設計（PCB / KiCad）、マイコンファームウェア開発（STM32, C/C++）、ロボティクス、センサー、無線通信システム。",
        exp1_b2: "<strong>業務環境：</strong> フランス語圏または英語圏のチーム（米国留学で培ったC1レベルの英語力で対応可能）。",
        exp1_b3: "<strong>渡航可能性：</strong> 海外（アジア、北米、欧州）でのインターンシップを希望しつつ、フランス国内の機会にも対応可能です。",
        exp_propose_btn: "インターンシップについて相談する →",
        exp_sec_field: "現場経験・運営責任",
        exp2_date: "季節アルバイト",
        exp2_title: "ビーチスタッフ（シーズン業務）",
        exp2_desc: "混雑環境での接客対応、組織運営、迅速なチームワークを経験しました。",
        exp2_b1: "<strong>国際的な接客対応：</strong> フランス語および英語での多様な来場者への案内・対応。",
        exp2_b2: "<strong>運営・管理力：</strong> ピーク時間帯における機材管理、会場設営、スムーズな誘導。",
        exp2_b3: "<strong>チームワーク：</strong> 忙しい現場環境でのスタッフ間の円滑な連携。",
        exp3_date: "モンペリエIUT • 学生自治会運営",
        exp3_title: "イベント企画・運営 — BDE GEII（学生会）",
        exp3_desc: "電気工学・産業情報学科の学生生活を支えるイベント企画およびロジスティクス運営に参画。",
        exp3_b1: "<strong>プロジェクト運営：</strong> 新入生歓迎イベントの企画立案および学生・教職員間の調整。",
        exp3_b2: "<strong>広報活動：</strong> BUT 1〜3年次の各学年に対する行事案内と参加促進。",
        exp3_b3: "<strong>責任感と協調性：</strong> 当日の運営管理、新入生サポート、学科全体の交流活性化。",

        contact_eyebrow: "ご連絡・ご相談",
        contact_title: "お問い合わせ",
        contact_lead: "プロジェクト、インターンシップの機会、技術的なコラボレーションについてお気軽にご連絡ください。",
        contact_mail_label: "メール・メッセージ",
        contact_mail_desc: "インターンシップのご提案、技術的なご質問、詳細資料のご請求などはメールまたはWhatsAppにてお気軽にご連絡ください。",
        contact_mail_btn: "メールを送る",
        contact_wa_btn: "WhatsAppで連絡する",
        contact_social_label: "ビジネスSNS",
        contact_social_desc: "学業や開発プロジェクトの最新情報はLinkedInでも発信しています。",
        contact_li_btn: "LinkedInプロフィールを見る",
        contact_topics_title: "基本情報",
        contact_info1_meta: "拠点・渡航可能性",
        contact_info1_title: "モンペリエおよび海外渡航可",
        contact_info1_desc: "現在はフランス・モンペリエに在住し、2027年5月からのインターンシップではアジア・北米・欧州など海外での挑戦を希望しつつ、フランス国内の機会にも柔軟に対応可能です。",
        contact_info2_meta: "対応言語",
        contact_info2_title: "使用可能言語",
        contact_info2_desc: "フランス語（母語）および英語（米国での1年間の留学経験を有するC1レベル）でのコミュニケーションが可能です。",
        contact_info3_meta: "応募書類",
        contact_info3_title: "履歴書（CV）",
        contact_info3_desc: "フランス語版・英語版の履歴書（PDF）は「自己紹介」ページから直接ダウンロードいただけます。",
        contact_info3_btn: "履歴書ページへ →",

        btn_back_home: "← ホームに戻る",
        projects_page_title: "プロジェクト・専門スキル一覧",
        projects_page_lead: "電子工学、組込みシステム、ソフトウェア開発における学校課題プロジェクトおよび個人プロジェクトの一覧です。各カードをクリックすると詳細と活用スキルが表示されます。",
        filter_all: "すべて",
        filter_school: "学校プロジェクト",
        filter_personal: "個人プロジェクト",
        p0_title: "自作RCカー＆送信機",
        p0_desc: "PCBハードウェア設計、無線通信（2.4 GHz / Bluetooth）、組込みファームウェア開発を進行中。",
        p1_title: "ライントレースロボット (KiCad)",
        p1_desc: "自律走行ライントレースロボットの回路図作成、PCBルーティング、製造データ作成。",
        p2_title: "電子サイコロ（7セグメント表示器）",
        p2_desc: "1〜6の数字を生成し7セグメント表示器に表示する電子基板の動作確認および故障診断。",
        p3_title: "温度センサー基板 (KiCad)",
        p3_desc: "温度計測用PCBの設計および測定値の実験的検証。",
        p4_title: "STM32 組込み開発 (C/C++)",
        p4_desc: "ファームウェア試作、周辺機器・ディスプレイ制御、実機デバッグ。",
        p5_title: "ワードローブ管理モバイルアプリ",
        p5_desc: "日々の衣類を整理・検索できるモバイルアプリケーションの開発。",
        p6_title: "Minecraft Mod開発 (Kotlin)",
        p6_desc: "独自機能の実装、動作テスト、実行時エラーの解析と修正。",
        card_click_more: "クリックして詳細を見る →",
        modal_sec_context: "背景・目的",
        modal_sec_tech: "技術的な実装内容",
        modal_sec_result: "結果・検証状況",
        modal_sec_comp: "BUT GEII 専門スキル（到達目標 AC と内容）",
        project_details: {
            p0: {
                context: "BUT GEII 2年次の学校プロジェクトとして、電子回路設計・無線通信・組込みファームウェアを統合し、信頼性の高いRCカーと専用送信機を開発しています。",
                tech: [
                    "<strong>アーキテクチャ設計とリスク低減：</strong> STM32、Hブリッジドライバ、サーボの選定、電源回路設計、通信途絶時フェイルセーフの実装。",
                    "<strong>無線通信：</strong> 2.4 GHz RF（長距離制御）とBluetooth（テレメトリ・診断）のデュアル通信および状態表示LEDを実装。",
                    "<strong>検証計画と実装・適合性評価：</strong> 機能試験計画の策定、PCB部品実装、C/C++ファームウェア書き込みおよび適合性検証。"
                ],
                result: "回路図およびPCBレイアウトが完了し、現在ハードウェア実装と無線通信の検証を進めています。",
                competencies: [
                    {
                        code: "設計 • AC21.01",
                        title: "機能分析に基づく技術解の提案",
                        desc: "STM32マイコン構成、Hブリッジモータードライバ、通信バスおよび 2.4 GHz RF / BLE 無線方式の選定。"
                    },
                    {
                        code: "設計 • AC21.02",
                        title: "採用した技術解のリスク低減",
                        desc: "電源回路の設計計算、信号途絶時のフェイルセーフ実装、サブシステムごとの段階的検証。"
                    },
                    {
                        code: "検証 • AC22.01",
                        title: "システム動作を検証するための試験・測定項目の特定",
                        desc: "無線通信距離、PWMモーター制御、テレメトリを検証するための試験計画の策定。"
                    },
                    {
                        code: "実装 ESE • AC24.01ESE",
                        title: "製造手順に従ったハードウェア／ソフトウェア部品の実装",
                        desc: "プリント基板への電子部品実装および組込みC/C++ファームウェアの書き込み。"
                    },
                    {
                        code: "実装 ESE • AC24.02ESE",
                        title: "システムの適合性評価",
                        desc: "製作した基板の回路図および仕様書に対する電気的・機能的適合性の検証。"
                    }
                ]
            },
            p1: {
                context: "自律走行ライントレースロボットの車載電子回路を設計するBUT GEII 1年次のプロジェクトです。",
                tech: [
                    "<strong>機能分析：</strong> 仕様策定、赤外線光学センサーアレイおよびモーター駆動回路の選定。",
                    "<strong>電子CAD設計：</strong> 配線幅やグラウンドプレーンを考慮したKiCadでの回路図・PCBレイアウト作成。",
                    "<strong>製造データ作成：</strong> 製造用のガーバーデータ、ドリルデータ、部品表（BOM）の作成。"
                ],
                result: "基板を製作し、センサー入力に応じたPWM制御による自律走行を達成しました。",
                competencies: [
                    {
                        code: "設計 • AC11.01",
                        title: "単純なシステムの機能分析の作成",
                        desc: "赤外線光学センサー配列およびPWM差動モーター制御の仕様策定。"
                    },
                    {
                        code: "設計 • AC11.03",
                        title: "設計資料からの製造資料作成",
                        desc: "KiCadでのPCBルーティングおよびガーバー・ドリル・部品表（BOM）データの生成。"
                    }
                ]
            },
            p2: {
                context: "1から6までの数字を生成し7セグメント表示器に表示する「電子サイコロ」基板の動作状態を検証する学校プロジェクトです。",
                tech: [
                    "<strong>機能ブロック別の段階的検証：</strong> 各機能（クロック生成、カウンタ、7セグメントデコーダ）を担う部品を個別に解析した上で、基板全体の動作を統合検証。",
                    "<strong>入出力信号の測定：</strong> 各ICの入出力ロジック信号の波形測定と7セグメント表示状態の確認。",
                    "<strong>故障診断と是正対応：</strong> 基板上で発生し得る不具合箇所の特定、異常内容の記録、および修復に必要な対策の実施。"
                ],
                result: "ハードウェア不具合の体系的な原因特定と、1〜6の表示シーケンスの正常動作を検証しました。",
                competencies: [
                    {
                        code: "検証 • AC12.01",
                        title: "試験手順の適用",
                        desc: "発振・カウンタ・7セグメントデコーダの各ブロック単位の試験と基板全体の統合検証。"
                    },
                    {
                        code: "検証 • AC12.02",
                        title: "不具合の特定",
                        desc: "各ICの入出力ロジック信号を測定・解析し、故障箇所を特定。"
                    },
                    {
                        code: "検証 • AC12.03",
                        title: "不具合の記述",
                        desc: "確認された異常内容および実施した是正処置に関する技術報告書の作成。"
                    }
                ]
            },
            p3: {
                context: "周囲温度を測定し、デジタル処理向けに信号を調整するアナログ計測モジュールの設計プロジェクトです。",
                tech: [
                    "<strong>信号処理：</strong> 温度センサーの特性解析、アナログフィルタリング、インピーダンス整合。",
                    "<strong>KiCadレイアウト：</strong> 自己発熱を抑える部品配置の最適化と製造データ出力。",
                    "<strong>実験的検証：</strong> 基準温度計との比較測定および校正曲線の作成。"
                ],
                result: "測定対象範囲全体において許容誤差内の精度を確認しました。",
                competencies: [
                    {
                        code: "設計 • AC11.03",
                        title: "設計資料からの製造資料作成",
                        desc: "KiCadによる温度計測用PCBのルーティングと製造データの出力。"
                    },
                    {
                        code: "検証 • AC12.01",
                        title: "試験手順の適用",
                        desc: "測定ベンチでの比較温度計測および校正曲線の作成。"
                    }
                ]
            },
            p4: {
                context: "STM32 Nucleo開発ボードを用いたマイコン構成、低レイヤ制御および根本原因診断の実習プロジェクト群です。",
                tech: [
                    "<strong>技術解の選定と試作：</strong> C/C++によるクロック設定、GPIO、PWMタイマー、ADC、通信バス(UART/I2C/SPI)の実装。",
                    "<strong>周辺機器・表示制御：</strong> ディスプレイ駆動およびリアルタイム応答のためのハードウェア割り込み処理。",
                    "<strong>故障診断と原因特定：</strong> ハードウェアデバッガとオシロスコープを用いた波形解析による根本原因の特定。"
                ],
                result: "ARM Cortex-M組込みシステムの設計・検証・診断に関する一貫した手法を習得しました。",
                competencies: [
                    {
                        code: "設計 • AC11.02",
                        title: "ハードウェア／ソフトウェア技術解の試作実現",
                        desc: "STM32 Nucleoターゲット上でのC/C++組込みファームウェアおよび割り込み処理の実装・検証。"
                    },
                    {
                        code: "設計 • AC21.01",
                        title: "機能分析に基づく技術解の提案",
                        desc: "用途に応じた内部周辺機能（PWMタイマー、ADC、UART/I2C/SPIバス）の選定と設定。"
                    },
                    {
                        code: "保守 • AC23.03 & AC23.04",
                        title: "不具合の診断と根本原因の特定",
                        desc: "通信バス信号の解析、デバッガでのレジスタ確認、オシロスコープ測定による原因切り分け。"
                    }
                ]
            },
            p5: {
                context: "手持ちの衣類をデジタル管理し、日々のコーディネートを素早く決められる個人開発のモバイルアプリです。",
                tech: [
                    "<strong>クロスプラットフォーム開発：</strong> FlutterとDartを用いたUIおよびアプリロジックの構築。",
                    "<strong>データ管理：</strong> 写真付き衣類登録、カテゴリー・季節・色別のフィルタリング、ローカル保存機能。",
                    "<strong>UI/UX設計：</strong> スマートフォンで片手でも素早く操作できるシンプルな画面設計。"
                ],
                result: "現在も開発を継続中：基本の衣類管理機能は実装済みで、UI改善と新しいフィルター機能を追加中です。"
            },
            p6: {
                context: "新しいゲームメカニクスや便利ツールを追加するMinecraft用カスタムModの個人開発プロジェクトです。",
                tech: [
                    "<strong>Kotlin開発：</strong> Fabric APIを活用し、オブジェクト指向およびイベント駆動設計で独自機能を実装。",
                    "<strong>テスト・デバッグ：</strong> スタックトレース解析、実行時エラーの修正、パフォーマンス最適化。"
                ],
                result: "継続的に開発中：初期のカスタム機能は動作確認済みで、新要素の実装とテストを進めています。"
            }
        },
        life_eyebrow: "エンジニアリング以外の活動",
        life_page_title: "旅行・趣味・学生生活",
        life_page_lead: "電子工学やプログラミング以外に私を突き動かすもの：異文化体験、チームスポーツ、パン・お菓子作り、ビバーク・トレッキング、そして学生会活動。",
        life_sec_travel: "海外経験・旅行",
        travel_usa_meta: "アメリカ • 2024–2025",
        travel_usa_title: "高校交換留学 — ミシガン州メンドン",
        travel_usa_desc: "米国の高校（Mendon High School）に1年間通い、現地の生活と文化に深く浸りました。英語力（C1レベル）だけでなく、自立心と異文化への高い適応力を身につけた貴重な経験です。",
        travel_jp_meta: "アジア • 東京・大阪",
        travel_jp_title: "日本への旅",
        travel_jp_desc: "東京から大阪まで個人で巡り、伝統文化と現代都市の魅力、食文化、テクノロジー街を体感しました。将来的な日本での技術インターンシップへの意欲にもつながっています。",
        travel_eu_meta: "中央ヨーロッパ • ユーレイル",
        travel_eu_title: "ユーレイル周遊旅：スロベニア・オーストリア・ドイツ",
        travel_eu_desc: "列車で中央ヨーロッパを巡る個人旅行。ルート計画からスロベニアやオーストリアのアルプス自然、ドイツ各都市の文化体験まで多くの発見がありました。",
        life_sec_hobbies: "趣味・こだわり",
        hobby_basket_meta: "スポーツ・チームワーク",
        hobby_basket_title: "バスケットボール",
        hobby_basket_desc: "3x3やピックアップゲームを中心にバスケットボールを続けており、海外滞在時にも現地のコートで交流しています。状況判断力とチームワークを養っています。",
        hobby_cook_meta: "料理・パン作り",
        hobby_cook_title: "料理・お菓子作り・手作りピザ",
        hobby_cook_desc: "パンやバゲット、お菓子、ピザ生地の仕込みが趣味です。加水率の計算や発酵時間の管理など、科学的なアプローチで理想の焼き上がりを追求する過程を楽しんでいます。",
        hobby_trek_meta: "アウトドア・自立",
        hobby_trek_title: "ビバーク・トレッキング",
        hobby_trek_desc: "自然の中での縦走ハイキングや野営（ビバーク）：ルート計画、装備管理、持久力、そして日常から離れて自然の中でリフレッシュする時間を大切にしています。",
        hobby_bia_meta: "航空・資格",
        hobby_bia_title: "航空分野・航空入門資格（BIA）取得",
        hobby_bia_desc: "フランス航空入門資格（BIA）を取得しており、空気力学、気象学、航法、そして航空機に搭載される高信頼性組込みシステムに強い関心を持っています。",
        life_sec_assoc: "学生会活動",
        assoc_bde_meta: "モンペリエIUT • 学生自治会",
        assoc_bde_title: "BDE GEII（学生会）アクティブメンバー",
        assoc_bde_desc: "モンペリエIUTのGEII学科学生会（BDE）にて、学生イベントの企画運営、新入生歓迎、キャンパスライフの活性化に携わり、チーム運営やロジスティクスを実践しています。",
        footer_text: "Romain Danlos — Portfolio BUT GEII"
    },
    zh: {
        auto_notice: "提示：本中文页面由机器自动翻译生成。",
        nav_home: "首页",
        nav_about: "关于我",
        nav_projects: "项目展示",
        nav_life: "生活与兴趣",
        nav_exp: "经历",
        nav_contact: "联系方式",
        hero_eyebrow: "BUT GEII — 电子工程与嵌入式系统专业",
        hero_title: "设计与验证可靠的硬件与软件系统。",
        hero_desc: "就读于蒙彼利埃大学技术学院（IUT de Montpellier）电子工程与嵌入式系统专业，专注于PCB设计、微控制器固件开发及软件工具构建。",
        pill_elec: "电子工程",
        pill_emb: "嵌入式系统",
        pill_soft: "软件开发",
        btn_all_projects: "浏览全部项目",
        btn_discover_about: "深入了解我的背景",
        btn_contact: "联系我",
        preview_title: "精选项目",
        preview_lead: "当前正在推进中的项目，随后可浏览全部项目。",
        badge_wip: "进行中",
        badge_done: "已完成",
        cat_school: "课程项目",
        cat_personal: "个人项目",
        feat_proj_name: "定制遥控车与遥控器系统",
        feat_proj_subtitle: "PCB硬件设计、无线通信与嵌入式固件",
        feat_proj_desc: "正在开发遥控车平台与配套遥控器：涵盖电路板设计、无线通信（2.4 GHz / Bluetooth）以及控制与测试嵌入式固件。",
        btn_see_all_projects: "查看全部项目与能力对应 →",
        home_explore_title: "浏览作品集板块",
        home_explore_lead: "快速进入各个独立页面，了解我的专业背景、工程实践与职业规划。",
        home_card_about_meta: "个人简介 • 技术与动机",
        home_card_about_desc: "了解我的技术方法论、工程初心与个人成长经历，并可直接下载法语版或英语版简历。",
        home_card_about_btn: "查看个人简介 →",
        home_card_exp_meta: "2027年5月实习 • 实践经历",
        home_card_exp_desc: "查看我2027年5月起的技术实习规划（希望有机会走向国际）以及一线工作与社团组织经验。",
        home_card_exp_btn: "查看经历与规划 →",
        home_card_life_meta: "国际视野 • 运动与学生会",
        home_card_life_desc: "了解我的美国高中交换经历、日本与欧洲之旅、篮球运动、家庭烘焙、户外露营及学生会活动。",
        home_card_life_btn: "探索生活与兴趣 →",

        about_eyebrow: "个人简介与愿景",
        about_title: "关于我",
        about_lead: "我的技术方法论、工程初心、个人成长经历与简历下载。",
        about_pillar1_meta: "01 • 工程与技术能力",
        about_pillar1_title: "技术视角",
        about_pillar1_p1: "目前就读于蒙彼利埃大学技术学院（IUT de Montpellier）电气工程与工业计算机专业（BUT GEII），主修电子工程与嵌入式系统。我习惯从系统全局出发，打通硬件设计与软件开发。",
        about_pillar1_p2: "从功能分析、KiCad 原理图与 PCB 布线，到 STM32 微控制器的 C/C++ 固件开发、无线通信（2.4 GHz RF、蓝牙）集成以及示波器实验台测试，我始终注重测试的严谨性与系统可靠性。",
        about_pillar2_meta: "02 • 抱负与职业规划",
        about_pillar2_title: "我的初心与动力",
        about_pillar2_p1: "驱动我不断前进的核心动力，是深入理解系统底层的运行机制，并将技术需求或创意转化为可测量、可验证的实体原型。",
        about_pillar2_p2: "我保持好奇心并向往国际交流，希望自2027年5月起加入技术团队贡献我在电子与嵌入式领域的专长——如果能获得海外实习机会将尤为理想——并在未来继续深造复杂系统工程师课程。",
        about_pillar3_meta: "03 • 跨文化经历与个性",
        about_pillar3_title: "个人成长视角",
        about_pillar3_p1: "在美国高中（Mendon High School，密歇根州）度过的完整一学年交换生活深刻塑造了我：它让我学会快速适应全新环境、增强独立解决问题的能力，并达到流利的英语沟通水平（C1）。",
        about_pillar3_p2: "在学业之外，我积极投身 GEII 学生会（BDE）组织工作，利用业余时间开发移动应用与游戏模组，并通过篮球、野外露营徒步与家庭烘焙培养专注力与精益求精的态度。",
        about_details_heading: "教育背景、专业技能与简历",
        btn_discover_life: "了解我的旅行与兴趣爱好 →",
        about_edu_title: "教育背景",
        about_but: "<strong>BUT GEII — 蒙彼利埃IUT：</strong> 电子工程与嵌入式系统方向。",
        about_usa: "<strong>交换生项目（2024–2025）：</strong> 美国密歇根州 Mendon High School — 英语流利（C1）。",
        about_bac: "<strong>高中毕业文凭与证书：</strong> 数学与工程科学方向，持有航空入门证书（BIA）。",
        about_skills_title: "专业技术栈",
        about_skill_elec: "<strong>电子与EDA设计：</strong> 原理图与PCB布线（KiCad）、模拟与数字逻辑仿真（VHDL、Quartus）。",
        about_skill_emb: "<strong>嵌入式系统：</strong> STM32 微控制器 C/C++ 固件开发、通信总线与仪器测试测量。",
        about_skill_soft: "<strong>软件开发：</strong> 跨平台移动应用（Flutter/Dart）、Kotlin/Java 开发及脚本工具。",
        about_cv_title: "简历与职业目标",
        about_cv_desc: "查看我的教育背景、技术项目与实践经历，请选择要下载的简历语言版本：",
        btn_dl_cv: "下载简历 (PDF)",
        cv_choose_prompt: "请选择要下载的简历版本：",
        cv_btn_fr: "🇫🇷 法语版简历",
        cv_btn_en: "🇬🇧 英语版简历",

        exp_eyebrow: "职业规划与实践经历",
        exp_title: "经历",
        exp_lead: "职业发展目标、技术实习意向以及一线实践与组织经历。",
        exp_sec_goal: "职业目标",
        exp1_date: "2027年5月起",
        exp1_title: "寻求技术实习机会（向往国际化体验）",
        exp1_desc: "作为 BUT GEII 学业的一部分，我正在寻找2027年5月起、时长8至10周以上的技术实习机会。我非常希望能够获得海外实践经历，同时也对电子工程与嵌入式系统领域的各类优质机会保持开放。",
        exp1_b1: "<strong>关注领域：</strong> 电子电路板设计（PCB / KiCad）、微控制器固件开发（STM32, C/C++）、机器人、传感器及无线通信系统。",
        exp1_b2: "<strong>工作环境：</strong> 法语或英语工程团队（凭借美国一学年交换经历，具备英语 C1 流利水平）。",
        exp1_b3: "<strong>流动性：</strong> 希望有机会赴海外（亚洲、北美或欧洲）完成实习，同时也欢迎法国本土的实习机会。",
        exp_propose_btn: "洽谈实习机会 →",
        exp_sec_field: "一线实践与组织职责",
        exp2_date: "暑期兼职经历",
        exp2_title: "海滨服务专员",
        exp2_desc: "在高客流环境中锻炼了客户服务、组织协调、快速响应与团队协作能力。",
        exp2_b1: "<strong>跨语言客户接待：</strong> 使用法语和英语为来自不同国家的游客提供接待与咨询服务。",
        exp2_b2: "<strong>运营与执行力：</strong> 负责设施布置、日常维护及客流高峰期现场调度。",
        exp2_b3: "<strong>团队协作：</strong> 在高强度工作节奏下与团队保持高效配合。",
        exp3_date: "蒙彼利埃IUT • 学生组织职责",
        exp3_title: "校园活动统筹 — GEII 学生会（BDE）",
        exp3_desc: "积极参与电气工程与工业计算机学院学生生活的活动策划与后勤组织工作。",
        exp3_b1: "<strong>活动项目管理：</strong> 策划新生迎新活动并协调学生群体与学院行政之间的沟通。",
        exp3_b2: "<strong>宣传与联络：</strong> 面向 BUT 一、二、三年级学生推广校园活动。",
        exp3_b3: "<strong>责任感与凝聚力：</strong> 负责现场后勤保障、新生引导及增强专业凝聚力。",

        contact_eyebrow: "交流与合作机会",
        contact_title: "联系方式",
        contact_lead: "欢迎就项目合作、实习机会或工程交流随时与我联系。",
        contact_mail_label: "电子邮箱与即时通讯",
        contact_mail_desc: "如有实习机会推荐、技术交流或需要完整申请材料，欢迎通过电子邮件或 WhatsApp 与我联系。",
        contact_mail_btn: "发送邮件",
        contact_wa_btn: "通过 WhatsApp 联系",
        contact_social_label: "职业社交平台",
        contact_social_desc: "欢迎在 LinkedIn 上查看我的学业动态与工程项目成果并与我建立联系。",
        contact_li_btn: "查看 LinkedIn 主页",
        contact_topics_title: "实用信息",
        contact_info1_meta: "所在地与流动性",
        contact_info1_title: "法国蒙彼利埃及国际化意向",
        contact_info1_desc: "目前在法国蒙彼利埃就读 BUT GEII，具备良好流动性，希望有机会在2027年5月前往海外（亚洲、北美、欧洲）完成实习，同时也对法国本地机会保持开放。",
        contact_info2_meta: "工作语言",
        contact_info2_title: "双语沟通能力",
        contact_info2_desc: "可使用法语（母语）和流利英语（C1水平，拥有美国高中一学年学习经历）进行专业沟通。",
        contact_info3_meta: "个人简历",
        contact_info3_title: "Curriculum Vitae",
        contact_info3_desc: "您可直接前往“关于我”页面下载法语版或英语版 PDF 简历。",
        contact_info3_btn: "前往下载简历 →",

        btn_back_home: "← 返回首页",
        projects_page_title: "全部项目与专业能力",
        projects_page_lead: "涵盖电子工程、嵌入式系统与软件开发的课程项目及个人项目合集。点击任意项目可查看详细技术实现与所运用的专业能力。",
        filter_all: "全部",
        filter_school: "课程项目",
        filter_personal: "个人项目",
        p0_title: "定制遥控车与遥控器",
        p0_desc: "正在推进PCB硬件设计、无线通信（2.4 GHz / Bluetooth）及嵌入式固件开发。",
        p1_title: "循迹机器人 (KiCad)",
        p1_desc: "自主循迹机器人的原理图设计、PCB布线及生产制造文件准备。",
        p2_title: "电子骰子（七段数码管显示）",
        p2_desc: "验证生成1至6数字并在七段数码管上显示的电子电路板工作状态及故障诊断。",
        p3_title: "温度传感器板 (KiCad)",
        p3_desc: "热采集PCB布线设计及温度测量数据的实验验证。",
        p4_title: "STM32 C/C++ 嵌入式开发",
        p4_desc: "固件原型开发、外设与屏幕驱动编写及目标板级调试。",
        p5_title: "衣橱管理移动应用",
        p5_desc: "用于日常整理与快速查找衣物的跨平台移动应用程序。",
        p6_title: "Minecraft 模组开发 (Kotlin)",
        p6_desc: "自定义游戏功能开发、测试及运行时错误排查。",
        card_click_more: "点击查看详情 →",
        modal_sec_context: "项目背景与目标",
        modal_sec_tech: "技术实现细节",
        modal_sec_result: "成果与验证状态",
        modal_sec_comp: "BUT GEII 专业能力（关键学习指标 AC 与说明）",
        project_details: {
            p0: {
                context: "BUT GEII 第二学年综合性课程工程项目，旨在设计并可靠化定制遥控车及配套遥控器，打通PCB硬件设计、无线通信与嵌入式固件开发。",
                tech: [
                    "<strong>架构设计与风险控制：</strong> 完成 STM32、H 桥电机驱动与舵机选型、供电级核算及信号丢失保护（Fail-safe）机制。",
                    "<strong>无线通信：</strong> 实现 2.4 GHz 射频（远距离控制）与蓝牙（遥测与诊断）双模链路，并配备独立状态指示灯。",
                    "<strong>验证方案与部署符合性：</strong> 制定功能测试计划，完成 PCB 组件装配、C/C++ 固件烧录与系统符合性检验。"
                ],
                result: "已完成原理图与 PCB 布线，目前正在进行硬件装配与无线通信链路联调。",
                competencies: [
                    {
                        code: "设计能力 • AC21.01",
                        title: "提出符合功能分析的技术方案",
                        desc: "完成 STM32 微控制器架构、H 桥电机驱动器、通信总线及 2.4 GHz RF / 蓝牙双模链路的选型设计。"
                    },
                    {
                        code: "设计能力 • AC21.02",
                        title: "降低所选技术方案的风险",
                        desc: "进行电源供电核算、实现信号丢失保护（Fail-safe）机制并分模块逐步验证。"
                    },
                    {
                        code: "验证能力 • AC22.01",
                        title: "确定验证系统运行所需的测试与测量",
                        desc: "制定用于验证射频通信距离、PWM 电机控制与遥测数据的功能测试方案。"
                    },
                    {
                        code: "部署能力 ESE • AC24.01ESE",
                        title: "按制造规程部署硬件与软件组件",
                        desc: "完成 PCB 电路板元器件焊接装配并烧录嵌入式 C/C++ 固件。"
                    },
                    {
                        code: "部署能力 ESE • AC24.02ESE",
                        title: "评估系统符合性",
                        desc: "对照电气原理图与技术规范对已装配电路板进行电气及功能符合性检验。"
                    }
                ]
            },
            p1: {
                context: "BUT GEII 第一学年工程项目，旨在为自主循迹机器人设计完整的车载电子控制系统。",
                tech: [
                    "<strong>功能分析：</strong> 制定系统技术指标，完成红外光电传感器阵列与电机驱动级选型。",
                    "<strong>电子CAD设计：</strong> 在 KiCad 中绘制原理图并完成 PCB 布线，严格遵循线宽与接地平面规范。",
                    "<strong>制造文件编制：</strong> 生成可直接用于打样生产的 Gerber 文件、钻孔文件及物料清单（BOM）。"
                ],
                result: "完成电路板制作与调试，实现根据传感器反馈的差速 PWM 电机循迹控制。",
                competencies: [
                    {
                        code: "设计能力 • AC11.01",
                        title: "编写简单系统的功能分析",
                        desc: "制定红外光电传感器阵列及差速 PWM 电机驱动控制的技术规格。"
                    },
                    {
                        code: "设计能力 • AC11.03",
                        title: "根据设计文件编写制造文件",
                        desc: "在 KiCad 中完成 PCB 布线并导出 Gerber、钻孔及物料清单（BOM）文件。"
                    }
                ]
            },
            p2: {
                context: "课程实践项目，旨在验证电子骰子电路板的工作状态——该电路板可随机生成 1 至 6 之间的数字并通过七段数码管显示。",
                tech: [
                    "<strong>分模块与整体功能分析：</strong> 针对对应不同功能（时钟脉冲、计数、七段译码）的元器件逐一独立分析，随后验证整板协同工作状态。",
                    "<strong>芯片输入/输出信号测量：</strong> 检测每颗芯片的输入/输出逻辑信号，并核对七段数码管的实际显示效果。",
                    "<strong>故障定位与修复：</strong> 精准定位电路板可能出现的各类故障，记录异常现象并实施相应的修复方案。"
                ],
                result: "系统定位并排除了硬件故障，完整验证了 1 至 6 的数码管显示逻辑并使电路板恢复正常工作。",
                competencies: [
                    {
                        code: "验证能力 • AC12.01",
                        title: "执行测试流程",
                        desc: "依次开展时钟发生、计数、七段译码等分模块测试及整板系统综合验证。"
                    },
                    {
                        code: "验证能力 • AC12.02",
                        title: "识别系统故障",
                        desc: "测量并分析每颗集成电路芯片的输入/输出逻辑信号，精准定位故障元器件。"
                    },
                    {
                        code: "验证能力 • AC12.03",
                        title: "描述系统故障",
                        desc: "编写结构化故障诊断报告，记录异常现象及所采取的修复措施。"
                    }
                ]
            },
            p3: {
                context: "设计模拟信号采集模块，用于测量环境温度并将信号调理后供数字系统处理。",
                tech: [
                    "<strong>信号调理：</strong> 热敏传感器特性分析、模拟滤波电路及阻抗匹配设计。",
                    "<strong>KiCad布线：</strong> 优化元器件布局以减少自发热影响，并导出完整制造文件。",
                    "<strong>实验验证：</strong> 开展对比测温实验并绘制传感器校准曲线。"
                ],
                result: "在测试温度范围内，测量误差均控制在预期公差之内。",
                competencies: [
                    {
                        code: "设计能力 • AC11.03",
                        title: "根据设计文件编写制造文件",
                        desc: "在 KiCad 中完成温度采集 PCB 布线并生成生产制造文件。"
                    },
                    {
                        code: "验证能力 • AC12.01",
                        title: "执行测试流程",
                        desc: "在测试台上开展对比测温实验并绘制传感器校准曲线。"
                    }
                ]
            },
            p4: {
                context: "基于 STM32 Nucleo 开发板的系列嵌入式实验与项目，深入掌握嵌入式架构、底层固件开发与故障根因诊断。",
                tech: [
                    "<strong>技术方案与原型开发：</strong> 使用 C/C++ 选型并配置时钟树、GPIO、PWM 定时器、ADC 及通信总线（UART、I2C、SPI）。",
                    "<strong>外设与显示驱动：</strong> 编写显示屏驱动及硬件中断服务程序，保障系统实时响应。",
                    "<strong>故障诊断与根因定位：</strong> 结合硬件调试器与示波器波形解析精准隔离软硬件故障根因。"
                ],
                result: "掌握了 ARM Cortex-M 嵌入式系统的设计、验证与故障诊断完整方法。",
                competencies: [
                    {
                        code: "设计能力 • AC11.02",
                        title: "实现软硬件技术方案原型",
                        desc: "在 STM32 Nucleo 目标板上开发并验证基于硬件中断的 C/C++ 嵌入式固件。"
                    },
                    {
                        code: "设计能力 • AC21.01",
                        title: "提出符合功能分析的技术方案",
                        desc: "选型并配置匹配的片上外设（PWM 定时器、ADC、UART/I2C/SPI 通信总线）。"
                    },
                    {
                        code: "维护能力 • AC23.03 & AC23.04",
                        title: "诊断系统故障并确定根本原因",
                        desc: "结合通信总线信号分析、硬件调试器寄存器查看与示波器测量定位故障根因。"
                    }
                ]
            },
            p5: {
                context: "个人开发的跨平台移动应用，用于数字化管理个人衣橱、分类整理衣物并快速搭配日常穿搭。",
                tech: [
                    "<strong>跨平台开发：</strong> 使用 Flutter 与 Dart 构建应用界面与核心业务逻辑。",
                    "<strong>数据管理：</strong> 支持拍照录入衣物、按类别/季节/颜色筛选及本地持久化存储。",
                    "<strong>交互体验：</strong> 界面简洁直观，针对手机端日常快速检索进行优化。"
                ],
                result: "目前仍在持续开发中：基础衣物管理功能已实现，正在优化界面交互并添加更多筛选维度。"
            },
            p6: {
                context: "为 Minecraft 个人开发的自定义模组，在游戏中引入全新玩法机制与实用工具。",
                tech: [
                    "<strong>Kotlin开发：</strong> 基于 Fabric API，采用面向对象与事件驱动编程实现自定义功能。",
                    "<strong>测试与排错：</strong> 分析异常堆栈日志，解决运行时冲突并优化客户端/服务端性能。"
                ],
                result: "持续迭代开发中：基础自定义机制已验证通过，正在逐步添加新功能并进行测试。"
            }
        },
        life_eyebrow: "工程之外的生活",
        life_page_title: "旅行、兴趣与校园生活",
        life_page_lead: "在电子与代码之外激励我的事物：探索多元文化、团队运动、家庭烘焙、户外露营徒步与学生会组织工作。",
        life_sec_travel: "旅行与国际视野",
        travel_usa_meta: "美国 • 2024–2025",
        travel_usa_title: "高中交换生项目 — 密歇根州门登",
        travel_usa_desc: "在美国高中（Mendon High School）度过完整一学年，深度融入当地生活。这段经历不仅让我达到英语 C1 流利水平，也锻炼了独立能力与跨文化适应力。",
        travel_jp_meta: "亚洲 • 东京与大阪",
        travel_jp_title: "日本探索之旅",
        travel_jp_desc: "自由行探访东京与大阪，深入体验日本传统与现代都市文化、地道美食与科技街区，也为未来赴日开展工程实习积累了实地认知。",
        travel_eu_meta: "中欧 • 欧铁通票之旅",
        travel_eu_title: "欧铁（Interrail）环游：斯洛文尼亚、奥地利与德国",
        travel_eu_desc: "乘火车纵贯中欧的背包旅行：自主规划多城市路线，领略斯洛文尼亚与奥地利的阿尔卑斯风光，并感受德国城市的人文氛围。",
        life_sec_hobbies: "兴趣爱好与专长",
        hobby_basket_meta: "运动与团队协作",
        hobby_basket_title: "篮球运动",
        hobby_basket_desc: "热衷于篮球运动（尤其是 3x3 与街头野球，在海外旅行期间也常与当地玩家切磋），在比赛中不断磨炼大局观、团队协作与拼搏精神。",
        hobby_cook_meta: "烘焙与匠心",
        hobby_cook_title: "烹饪、西点烘焙与手工披萨",
        hobby_cook_desc: "热爱家庭烘焙与西点制作，包括法棍、布里欧修面包及手工披萨面团。我享受研究面粉水合率、配比与发酵时间带来的精准乐趣。",
        hobby_trek_meta: "户外与独立能力",
        hobby_trek_title: "野外露营与长途徒步",
        hobby_trek_desc: "热爱自然中的长途徒步与野外露营（Bivouac）：自主规划路线、独立管理户外装备、锻炼耐力，在自然中放松身心。",
        hobby_bia_meta: "航空 • 认证证书",
        hobby_bia_title: "航空领域与航空入门证书（BIA）",
        hobby_bia_desc: "持有法国航空入门证书（BIA），对空气力学、气象学、航空导航及飞行器高可靠性嵌入式航电系统抱有浓厚兴趣。",
        life_sec_assoc: "校园社团参与",
        assoc_bde_meta: "蒙彼利埃IUT • 学生自治会",
        assoc_bde_title: "GEII 学生会（BDE）核心成员",
        assoc_bde_desc: "积极参与蒙彼利埃IUT GEII 学院学生会工作：策划组织学生活动、协助新生迎新与校园文化建设，在实践中锻炼了团队协作、活动统筹与沟通能力。",
        footer_text: "Romain Danlos — Portfolio BUT GEII"
    }
};

function applyLanguage(lang) {
    const dict = translations[lang] || translations.fr;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    const banner = document.getElementById("auto-translate-banner");
    if (banner) {
        if (dict.auto_notice) {
            banner.textContent = dict.auto_notice;
            banner.classList.remove("hidden");
        } else {
            banner.classList.add("hidden");
        }
    }

    const select = document.getElementById("lang-select");
    if (select && select.value !== lang) {
        select.value = lang;
    }

    localStorage.setItem("portfolio_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("portfolio_lang") || "fr";
    applyLanguage(savedLang);

    const select = document.getElementById("lang-select");
    if (select) {
        select.addEventListener("change", (e) => {
            applyLanguage(e.target.value);
        });
    }

    const toggleCvBtn = document.getElementById("toggle-cv-choice");
    const cvChoiceBox = document.getElementById("cv-choice-box");
    if (toggleCvBtn && cvChoiceBox) {
        toggleCvBtn.addEventListener("click", () => {
            cvChoiceBox.classList.toggle("hidden");
        });
    }
});
