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
        btn_contact: "Me contacter",
        about_title: "À propos",
        about_lead: "Mon profil, mon parcours académique, mes compétences techniques et mon curriculum vitae.",
        about_p1: "Actuellement étudiant en BUT Génie Électrique et Informatique Industrielle (GEII) à l'IUT de Montpellier, je me spécialise en électronique et systèmes embarqués. J'apprécie particulièrement les projets complets qui relient le matériel et le logiciel : de l'analyse fonctionnelle et la conception de schémas sous KiCad jusqu'à la programmation de microcontrôleurs STM32 en C/C++ et aux phases de tests sur banc de mesure.",
        about_p2: "Mon parcours est également marqué par une ouverture internationale forte, notamment grâce à une année d'échange scolaire au lycée aux États-Unis (Mendon High School, Michigan) qui m'a permis d'acquérir un niveau d'anglais courant (C1) et une grande capacité d'adaptation. En parallèle de mes études, je m'investis dans la vie étudiante au sein du BDE GEII et développe des applications mobiles et outils logiciels sur mon temps libre.",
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
        preview_title: "Projets",
        preview_lead: "Projet actuellement en cours de développement, avant de découvrir l'ensemble des réalisations.",
        badge_wip: "En cours",
        badge_done: "Terminé",
        cat_school: "Projet scolaire",
        cat_personal: "Projet personnel",
        feat_proj_name: "Voiture radiocommandée & télécommande sur mesure",
        feat_proj_subtitle: "Conception matérielle, liaison sans fil et programmation embarquée",
        feat_proj_desc: "Développement en cours d'un châssis radiocommandé et de sa télécommande associée : conception de circuits imprimés, liaison sans fil (2.4 GHz / Bluetooth) et firmware microcontrôleur pour le pilotage et les essais.",
        btn_see_all_projects: "Voir tous mes projets & compétences →",
        exp_title: "Expériences",
        exp_lead: "Objectifs professionnels et expériences de terrain.",
        exp1_date: "À partir de Mai 2027",
        exp1_title: "Recherche de stage international",
        exp1_desc: "Recherche d'une opportunité de stage technique à l'international en électronique et systèmes embarqués.",
        exp2_date: "Expérience saisonnière",
        exp2_title: "Saisonnier — Plagiste",
        exp2_desc: "Accueil, organisation, réactivité et travail en équipe dans un environnement à forte fréquentation.",
        contact_title: "Contact",
        contact_lead: "Échangeons autour d'un projet, d'un stage ou d'une collaboration.",
        contact_mail_label: "Email",
        contact_mail_btn: "Envoyer un mail",
        contact_wa_btn: "Discuter sur WhatsApp",
        contact_social_label: "Réseau professionnel",
        contact_li_btn: "Voir mon profil LinkedIn",
        btn_back_home: "← Retour à l'accueil",
        projects_page_title: "Tous mes Projets & Compétences",
        projects_page_lead: "Ensemble de mes projets scolaires et personnels en électronique, systèmes embarqués et développement logiciel, associés aux apprentissages critiques de BUT GEII (Parcours ESE).",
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
        matrix_title: "Associer projets scolaires aux compétences (BUT 1 & BUT 2 GEII — Parcours ESE)",
        comp_concevoir: "Concevoir — Niveau B.U.T. 1 & B.U.T. 2 (Fiabiliser les solutions)",
        comp_verifier: "Vérifier — Niveau B.U.T. 1 & B.U.T. 2 (Protocole de tests)",
        comp_maintenir: "Maintenir — Niveau B.U.T. 2 (Diagnostic & Maintenance)",
        comp_implanter: "Implanter (Parcours ESE) — Niveau B.U.T. 2 (Démarche qualité)",
        ac1101: "<strong>AC11.01 | Produire une analyse fonctionnelle d'un système simple :</strong> Spécifications et commande moteur (PWM) du robot suiveur de ligne.",
        ac1102: "<strong>AC11.02 | Réaliser un prototype pour des solutions techniques matériel et/ou logiciel :</strong> Prototypage de firmware STM32 en C/C++ et interfaçage matériel.",
        ac1103: "<strong>AC11.03 | Rédiger un dossier de fabrication à partir d'un dossier de conception :</strong> Préparation des fichiers de fabrication KiCad (robot suiveur de ligne, capteur de température).",
        ac2101: "<strong>AC21.01 | Proposer des solutions techniques liées à l'analyse fonctionnelle :</strong> Choix de l'architecture STM32, du driver moteur, des bus et des liaisons RF 2.4 GHz / BLE (voiture RC).",
        ac2102: "<strong>AC21.02 | Dérisquer les solutions techniques retenues :</strong> Dimensionnement électrique, protection contre les pertes de signal (fail-safe) et validation par sous-ensembles.",
        ac1201: "<strong>AC12.01 | Appliquer une procédure d'essais :</strong> Tests bloc par bloc et global sur le dé électronique et validation du capteur de température.",
        ac1202: "<strong>AC12.02 | Identifier un dysfonctionnement :</strong> Localisation de pannes par analyse des signaux d'entrée/sortie sur le dé électronique, débogage STM32 et mesures à l'oscilloscope.",
        ac1203: "<strong>AC12.03 | Décrire un dysfonctionnement :</strong> Documentation claire des écarts et anomalies relevés lors des essais.",
        ac2201: "<strong>AC22.01 | Identifier les tests et mesures à mettre en place pour valider le fonctionnement d'un système :</strong> Définition du plan de validation RF, PWM et télémétrie de la voiture RC.",
        ac2303: "<strong>AC23.03 | Diagnostiquer un dysfonctionnement dans un système :</strong> Analyse des signaux sur bus de communication et contrôle matériel sur carte embarquée.",
        ac2304: "<strong>AC23.04 | Identifier la cause racine du dysfonctionnement :</strong> Isolation des pannes matérielles/logicielles via débogueur matériel et oscilloscope sur cible STM32.",
        ac2401: "<strong>AC24.01ESE | Appliquer une procédure de fabrication pour implanter les composants matériels et/ou logiciels :</strong> Assemblage des cartes PCB et flashage du firmware embarqué selon le dossier de fabrication.",
        ac2402: "<strong>AC24.02ESE | Évaluer la conformité du système :</strong> Vérification électrique et fonctionnelle des cartes réalisées par rapport aux schémas et spécifications.",
        card_click_more: "Cliquer pour plus de détails →",
        modal_sec_context: "Contexte & Objectifs",
        modal_sec_tech: "Réalisations techniques",
        modal_sec_result: "Résultats & Validation",
        project_details: {
            p0: {
                context: "Projet académique de BUT 2 GEII visant à concevoir et fiabiliser un véhicule radiocommandé et sa télécommande dédiée, en reliant conception électronique, radiofréquence et développement embarqué.",
                tech: [
                    "<strong>Architecture & Dérisquage (AC21.01, AC21.02) :</strong> Choix des composants (STM32, driver pont en H, servomoteur), dimensionnement des étages d'alimentation et mise en place d'un fail-safe en cas de perte de signal.",
                    "<strong>Communication sans fil :</strong> Intégration d'une double liaison RF 2.4 GHz (pilotage longue portée) et Bluetooth (télémétrie et diagnostic) avec voyants d'état dédiés.",
                    "<strong>Protocole de validation & Implantation (AC22.01, AC24.01ESE, AC24.02ESE) :</strong> Définition des essais fonctionnels, implantation des composants sur PCB, flashage du firmware C/C++ et vérification de conformité."
                ],
                result: "Schémas électriques et routage PCB finalisés ; implantation matérielle et validation des communications sans fil en cours."
            },
            p1: {
                context: "Projet académique de 1re année de BUT GEII consistant à concevoir l'électronique embarquée d'un robot autonome capable de suivre un tracé au sol.",
                tech: [
                    "<strong>Analyse fonctionnelle (AC11.01) :</strong> Définition du cahier des charges, dimensionnement des capteurs optiques infrarouges et de l'étage de puissance moteur.",
                    "<strong>CAO Électronique :</strong> Saisie du schéma électrique et routage du circuit imprimé sous KiCad en respectant les contraintes de largeur de pistes et de plan de masse.",
                    "<strong>Dossier de fabrication (AC11.03) :</strong> Génération des fichiers Gerber, perçage et nomenclature (BOM) prêts pour la mise en production."
                ],
                result: "Carte fabriquée et fonctionnelle permettant le pilotage différentiel des moteurs en PWM selon l'écart mesuré par les capteurs."
            },
            p2: {
                context: "Projet académique consistant à vérifier l'état de fonctionnement d'un dé électronique : une carte électronique générant aléatoirement un chiffre entre 1 et 6 et l'affichant sur un afficheur 7 segments.",
                tech: [
                    "<strong>Analyse fonctionnelle par blocs (AC12.01) :</strong> Étude séparée de chaque composant correspondant à une fonction (génération d'horloge, comptage, décodage 7 segments), puis validation du comportement global de la carte.",
                    "<strong>Mesures & Signaux d'entrée/sortie (AC12.02) :</strong> Relevé et vérification des signaux logiques d'entrée/sortie sur chaque circuit intégré ainsi que contrôle visuel de l'affichage 7 segments.",
                    "<strong>Diagnostic & Correction (AC12.03) :</strong> Localisation précise des dysfonctionnements pouvant survenir sur la carte, rédaction du bilan d'anomalies et mise en œuvre des actions correctives."
                ],
                result: "Identification méthodique des défauts matériels, validation complète de la séquence d'affichage de 1 à 6 et remise en conformité de la carte."
            },
            p3: {
                context: "Conception d'un module d'acquisition analogique permettant de mesurer la température ambiante et de convertir le signal pour un traitement numérique.",
                tech: [
                    "<strong>Conditionnement de signal :</strong> Étude du capteur thermique, filtrage analogique et adaptation d'impédance.",
                    "<strong>Routage KiCad :</strong> Placement optimisé pour limiter l'auto-échauffement du capteur et génération des fichiers de fabrication (AC11.03).",
                    "<strong>Validation expérimentale (AC12.01) :</strong> Relevés comparatifs en enceinte thermique / banc de mesure et tracé de la courbe d'étalonnage."
                ],
                result: "Écart de mesure conforme aux tolérances attendues sur l'ensemble de la plage de température testée."
            },
            p4: {
                context: "Ensemble de travaux pratiques et projets sur cartes de développement STM32 Nucleo visant à maîtriser l'architecture embarquée, la programmation bas niveau et le diagnostic.",
                tech: [
                    "<strong>Solutions techniques & Prototypage (AC11.02, AC21.01) :</strong> Sélection et configuration des périphériques internes (horloges, GPIO, timers PWM, ADC, bus UART/I2C/SPI) en C/C++.",
                    "<strong>Interface & affichage :</strong> Pilotage d'afficheurs et gestion d'interruptions matérielles pour une exécution temps réel.",
                    "<strong>Diagnostic & Cause racine (AC12.02, AC23.03, AC23.04) :</strong> Utilisation du débogueur matériel (points d'arrêt, registres) et de l'oscilloscope pour isoler l'origine exacte des anomalies."
                ],
                result: "Acquisition d'une méthodologie complète de conception, de test et de diagnostic sur microcontrôleurs ARM Cortex-M."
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
        btn_contact: "Contact me",
        about_title: "About",
        about_lead: "My profile, academic background, technical skills, and resume.",
        about_p1: "Currently pursuing a Bachelor of Technology (BUT) in Electrical Engineering and Industrial Computing (GEII) at IUT de Montpellier, I specialize in electronics and embedded systems. I enjoy end-to-end projects that bridge hardware and software—from functional analysis and PCB layout in KiCad to C/C++ firmware development on STM32 microcontrollers and benchtop hardware validation.",
        about_p2: "My background also reflects a strong international outlook, highlighted by a full high school exchange year in the United States (Mendon High School, Michigan), where I achieved C1-level fluency in English and strong adaptability. Alongside my coursework, I am actively involved in the GEII student association and build mobile apps and software tools in my spare time.",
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
        preview_title: "Projects",
        preview_lead: "Project currently in progress, before exploring the full project catalog.",
        badge_wip: "In progress",
        badge_done: "Completed",
        cat_school: "Academic project",
        cat_personal: "Personal project",
        feat_proj_name: "Custom RC Car & Transmitter",
        feat_proj_subtitle: "PCB design, wireless link, and embedded firmware",
        feat_proj_desc: "Ongoing development of an RC car platform and matching controller: custom PCB design, wireless link (2.4 GHz / Bluetooth), and microcontroller firmware for control and testing.",
        btn_see_all_projects: "View all projects & skills →",
        exp_title: "Experience",
        exp_lead: "Career goals and field experience.",
        exp1_date: "Starting May 2027",
        exp1_title: "International Engineering Internship Search",
        exp1_desc: "Seeking an international technical internship in electronics and embedded systems.",
        exp2_date: "Seasonal Work",
        exp2_title: "Seasonal Beach Attendant",
        exp2_desc: "Customer service, organization, responsiveness, and teamwork in a high-traffic environment.",
        contact_title: "Contact",
        contact_lead: "Get in touch to discuss a project, an internship, or a collaboration.",
        contact_mail_label: "Email",
        contact_mail_btn: "Send an email",
        contact_wa_btn: "Message on WhatsApp",
        contact_social_label: "Professional Network",
        contact_li_btn: "View LinkedIn Profile",
        btn_back_home: "← Back to Home",
        projects_page_title: "All Projects & Competencies",
        projects_page_lead: "Complete overview of my academic and personal projects in electronics, embedded systems, and software development, mapped to Year 1 & Year 2 BUT GEII (Embedded Systems track) learning outcomes.",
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
        matrix_title: "Mapping Academic Projects to Competencies (Year 1 & Year 2 BUT GEII — Embedded Track)",
        comp_concevoir: "Design — Year 1 & Year 2 (De-risking & Devising Reliable Solutions)",
        comp_verifier: "Verify — Year 1 & Year 2 (System Validation Test Protocols)",
        comp_maintenir: "Maintain — Year 2 (Diagnostics & Root-Cause Analysis)",
        comp_implanter: "Deploy / Integrate (Embedded Track) — Year 2 (Quality & Conformity)",
        ac1101: "<strong>AC11.01 | Produce a functional analysis of a simple system:</strong> Specifications and PWM motor control for the line-following robot.",
        ac1102: "<strong>AC11.02 | Build a prototype for hardware and/or software technical solutions:</strong> STM32 firmware prototyping in C/C++ and hardware interfacing.",
        ac1103: "<strong>AC11.03 | Draft a manufacturing file from a design file:</strong> KiCad manufacturing output for the line-following robot and temperature sensor.",
        ac2101: "<strong>AC21.01 | Propose technical solutions aligned with functional analysis:</strong> Selection of STM32 architecture, motor driver, buses, and 2.4 GHz RF / BLE links (RC car).",
        ac2102: "<strong>AC21.02 | De-risk selected technical solutions:</strong> Power sizing, signal-loss fail-safe protection, and subsystem validation.",
        ac1201: "<strong>AC12.01 | Apply a test procedure:</strong> Block-by-block and system-wide testing on the electronic dice and temperature sensor validation.",
        ac1202: "<strong>AC12.02 | Identify a malfunction:</strong> Fault localization via IC input/output signal analysis on the electronic dice, STM32 debugging, and oscilloscope measurements.",
        ac1203: "<strong>AC12.03 | Describe a malfunction:</strong> Clear technical reporting of discrepancies and faults observed during testing.",
        ac2201: "<strong>AC22.01 | Identify tests and measurements to validate system operation:</strong> Defining the RF, PWM, and telemetry test plan for the RC vehicle.",
        ac2303: "<strong>AC23.03 | Diagnose a system malfunction:</strong> Communication bus signal analysis and hardware checks on embedded boards.",
        ac2304: "<strong>AC23.04 | Identify the root cause of a malfunction:</strong> Isolating hardware/software faults using hardware debuggers and oscilloscopes on STM32 targets.",
        ac2401: "<strong>AC24.01ESE | Apply a manufacturing procedure to integrate hardware/software components:</strong> PCB component assembly and embedded firmware flashing per manufacturing files.",
        ac2402: "<strong>AC24.02ESE | Evaluate system conformity:</strong> Electrical and functional verification of assembled boards against schematics and specifications.",
        card_click_more: "Click for more details →",
        modal_sec_context: "Context & Objectives",
        modal_sec_tech: "Technical Implementation",
        modal_sec_result: "Results & Validation",
        project_details: {
            p0: {
                context: "Year 2 BUT GEII academic project aimed at designing and de-risking a custom RC vehicle and matching transmitter, bridging PCB hardware, wireless links, and embedded firmware.",
                tech: [
                    "<strong>Architecture & De-risking (AC21.01, AC21.02):</strong> Component selection (STM32, H-bridge motor driver, servo), power stage sizing, and signal-loss fail-safe implementation.",
                    "<strong>Wireless Communication:</strong> Dual 2.4 GHz RF (long-range control) and Bluetooth (telemetry & diagnostics) links with dedicated status LEDs.",
                    "<strong>Validation Protocol & Integration (AC22.01, AC24.01ESE, AC24.02ESE):</strong> Functional test plan definition, PCB assembly, C/C++ firmware flashing, and system conformity checks."
                ],
                result: "Schematics and PCB routing completed; hardware assembly and wireless link validation currently underway."
            },
            p1: {
                context: "First-year BUT GEII academic project focused on designing the onboard electronics for an autonomous line-following robot.",
                tech: [
                    "<strong>Functional Analysis (AC11.01):</strong> System specifications, infrared optical sensor array sizing, and motor drive stage design.",
                    "<strong>ECAD Layout:</strong> Schematic capture and PCB routing in KiCad respecting trace width rules and ground plane integrity.",
                    "<strong>Manufacturing Package (AC11.03):</strong> Generation of Gerber files, drill files, and Bill of Materials (BOM) ready for production."
                ],
                result: "Manufactured and working PCB driving differential PWM motor control based on sensor feedback."
            },
            p2: {
                context: "Academic project focused on verifying the operation of an electronic dice—a circuit board that generates a number between 1 and 6 and shows it on a 7-segment display.",
                tech: [
                    "<strong>Block-by-Block Analysis (AC12.01):</strong> Individual study of each IC corresponding to a specific function (clock generation, counting, 7-segment decoding), followed by full-board system verification.",
                    "<strong>I/O Signal Measurements (AC12.02):</strong> Probing input and output logic signals on every chip and inspecting the 7-segment display output.",
                    "<strong>Fault Diagnosis & Repair (AC12.03):</strong> Locating board malfunctions, documenting observed discrepancies, and implementing corrective fixes."
                ],
                result: "Systematic localization of hardware faults, full validation of the 1-to-6 display sequence, and restoration of proper board operation."
            },
            p3: {
                context: "Design of an analog acquisition module to measure ambient temperature and condition the signal for digital processing.",
                tech: [
                    "<strong>Signal Conditioning:</strong> Thermal sensor analysis, analog filtering, and impedance matching.",
                    "<strong>KiCad Routing:</strong> Thermal-aware component placement to minimize self-heating and manufacturing file export (AC11.03).",
                    "<strong>Experimental Validation (AC12.01):</strong> Comparative measurements and calibration curve plotting."
                ],
                result: "Measurement accuracy verified within expected tolerances across the tested temperature range."
            },
            p4: {
                context: "Series of embedded labs and projects on STM32 Nucleo boards to master embedded architecture, bare-metal/HAL programming, and root-cause diagnostics.",
                tech: [
                    "<strong>Technical Solutions & Prototyping (AC11.02, AC21.01):</strong> Peripheral selection and setup (clock tree, GPIO, PWM timers, ADCs, UART/I2C/SPI buses) in C/C++.",
                    "<strong>Peripherals & Display:</strong> Display drivers and hardware interrupt handling for real-time responsiveness.",
                    "<strong>Diagnostics & Root Cause (AC12.02, AC23.03, AC23.04):</strong> Hardware debugger breakpoints, register inspection, and oscilloscope waveform analysis to isolate fault root causes."
                ],
                result: "Solid end-to-end methodology in designing, testing, and diagnosing ARM Cortex-M embedded systems."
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
        btn_contact: "お問い合わせ",
        about_title: "自己紹介",
        about_lead: "プロフィール、学歴、技術スキル、履歴書（PDF）。",
        about_p1: "現在、モンペリエ大学技術短期大学部（IUT de Montpellier）の電気工学・産業情報学科（BUT GEII）にて、電子工学および組込みシステムを専攻しています。機能分析やKiCadを用いた回路図・PCB設計から、STM32マイコンのC/C++ファームウェア開発、実機での測定・評価テストまで、ハードウェアとソフトウェアをつなぐ一貫した開発に注力しています。",
        about_p2: "また、米国ミシガン州の高校（Mendon High School）への1年間の交換留学を通じて、高い適応力とビジネス・技術コミュニケーションに通用する英語力（C1レベル）を培いました。学業の傍ら、学生会（BDE GEII）の運営に携わり、個人でもモバイルアプリや各種ソフトウェアツールの開発を行っています。",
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
        preview_title: "プロジェクト",
        preview_lead: "現在進行中の開発プロジェクトをご紹介します。",
        badge_wip: "進行中",
        badge_done: "完了",
        cat_school: "学校プロジェクト",
        cat_personal: "個人プロジェクト",
        feat_proj_name: "自作RCカー＆送信機システム",
        feat_proj_subtitle: "PCB設計・無線通信・組込みファームウェア",
        feat_proj_desc: "RCカー本体と専用送信機を開発中です。プリント基板設計、無線通信（2.4 GHz / Bluetooth）、制御・検証用ファームウェアに取り組んでいます。",
        btn_see_all_projects: "すべてのプロジェクトとスキルを見る →",
        exp_title: "経験・目標",
        exp_lead: "今後の目標と実務経験。",
        exp1_date: "2027年5月〜",
        exp1_title: "海外技術インターンシップ希望",
        exp1_desc: "電子工学・組込みシステム分野での海外インターンシップ先を探しています。",
        exp2_date: "季節アルバイト",
        exp2_title: "ビーチスタッフ（シーズン業務）",
        exp2_desc: "混雑環境での接客対応、組織運営、迅速なチームワークを経験しました。",
        contact_title: "お問い合わせ",
        contact_lead: "プロジェクトやインターンシップについてお気軽にご連絡ください。",
        contact_mail_label: "メール",
        contact_mail_btn: "メールを送る",
        contact_wa_btn: "WhatsAppで連絡する",
        contact_social_label: "ビジネスSNS",
        contact_li_btn: "LinkedInプロフィールを見る",
        btn_back_home: "← ホームに戻る",
        projects_page_title: "プロジェクト・専門スキル一覧",
        projects_page_lead: "電子工学、組込みシステム、ソフトウェア開発における学校課題プロジェクトおよび個人プロジェクトの一覧と、BUT GEII（1・2年次ESEコース）の到達目標との対応表です。",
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
        matrix_title: "学校プロジェクトと専門スキルの対応（BUT 1・2年次 GEII — ESEコース）",
        comp_concevoir: "設計 — レベル B.U.T. 1 & 2（技術解の提案とリスク低減）",
        comp_verifier: "検証 — レベル B.U.T. 1 & 2（検証試験プロトコルの策定）",
        comp_maintenir: "保守 — レベル B.U.T. 2（故障診断と根本原因の特定）",
        comp_implanter: "実装・統合（ESEコース）— レベル B.U.T. 2（品質管理と適合性評価）",
        ac1101: "<strong>AC11.01 | 単純なシステムの機能分析：</strong> ライントレースロボットの仕様およびPWMモーター制御。",
        ac1102: "<strong>AC11.02 | ハードウェア／ソフトウェア技術解の試作実現：</strong> C/C++によるSTM32ファームウェアの試作およびハードウェア制御。",
        ac1103: "<strong>AC11.03 | 設計資料からの製造資料作成：</strong> KiCad基板（ライントレースロボット、温度センサー）の製造データ作成。",
        ac2101: "<strong>AC21.01 | 機能分析に基づく技術解の提案：</strong> STM32構成、モータードライバ、2.4 GHz RF／BLE通信の選定（RCカー）。",
        ac2102: "<strong>AC21.02 | 採用した技術解のリスク低減：</strong> 電源設計、信号途絶時のフェイルセーフ実装、サブシステム単位での検証。",
        ac1201: "<strong>AC12.01 | 試験手順の適用：</strong> 電子サイコロのブロック単位・全体試験および温度センサーの測定値検証。",
        ac1202: "<strong>AC12.02 | 不具合の特定：</strong> 電子サイコロの各IC入出力信号解析による故障箇所特定、STM32実機デバッグ、オシロスコープ波形測定。",
        ac1203: "<strong>AC12.03 | 不具合の記述：</strong> 試験中に確認された異常や相違の技術的記録。",
        ac2201: "<strong>AC22.01 | システム動作を検証するための試験・測定項目の特定：</strong> RCカーのRF通信・PWM・テレメトリ検証計画の策定。",
        ac2303: "<strong>AC23.03 | システム内の不具合の診断：</strong> 通信バス信号の解析および組込み基板のハードウェア点検。",
        ac2304: "<strong>AC23.04 | 不具合の根本原因の特定：</strong> ハードウェアデバッガとオシロスコープを用いたSTM32実機での原因切り分け。",
        ac2401: "<strong>AC24.01ESE | 製造手順に従ったハードウェア／ソフトウェア部品の実装：</strong> 製造資料に基づくPCB部品実装および組込みファームウェア書き込み。",
        ac2402: "<strong>AC24.02ESE | システムの適合性評価：</strong> 製作した基板の回路図・仕様書に対する電気的および機能的適合確認。",
        card_click_more: "クリックして詳細を見る →",
        modal_sec_context: "背景・目的",
        modal_sec_tech: "技術的な実装内容",
        modal_sec_result: "結果・検証状況",
        project_details: {
            p0: {
                context: "BUT GEII 2年次の学校プロジェクトとして、電子回路設計・無線通信・組込みファームウェアを統合し、信頼性の高いRCカーと専用送信機を開発しています。",
                tech: [
                    "<strong>アーキテクチャ設計とリスク低減 (AC21.01, AC21.02)：</strong> STM32、Hブリッジドライバ、サーボの選定、電源回路設計、通信途絶時フェイルセーフの実装。",
                    "<strong>無線通信：</strong> 2.4 GHz RF（長距離制御）とBluetooth（テレメトリ・診断）のデュアル通信および状態表示LEDを実装。",
                    "<strong>検証計画と実装・適合性評価 (AC22.01, AC24.01ESE, AC24.02ESE)：</strong> 機能試験計画の策定、PCB部品実装、C/C++ファームウェア書き込みおよび適合性検証。"
                ],
                result: "回路図およびPCBレイアウトが完了し、現在ハードウェア実装と無線通信の検証を進めています。"
            },
            p1: {
                context: "自律走行ライントレースロボットの車載電子回路を設計するBUT GEII 1年次のプロジェクトです。",
                tech: [
                    "<strong>機能分析 (AC11.01)：</strong> 仕様策定、赤外線光学センサーアレイおよびモーター駆動回路の選定。",
                    "<strong>電子CAD設計：</strong> 配線幅やグラウンドプレーンを考慮したKiCadでの回路図・PCBレイアウト作成。",
                    "<strong>製造データ作成 (AC11.03)：</strong> 製造用のガーバーデータ、ドリルデータ、部品表（BOM）の作成。"
                ],
                result: "基板を製作し、センサー入力に応じたPWM制御による自律走行を達成しました。"
            },
            p2: {
                context: "1から6までの数字を生成し7セグメント表示器に表示する「電子サイコロ」基板の動作状態を検証する学校プロジェクトです。",
                tech: [
                    "<strong>機能ブロック別の段階的検証 (AC12.01)：</strong> 各機能（クロック生成、カウンタ、7セグメントデコーダ）を担う部品を個別に解析した上で、基板全体の動作を統合検証。",
                    "<strong>入出力信号の測定 (AC12.02)：</strong> 各ICの入出力ロジック信号の波形測定と7セグメント表示状態の確認。",
                    "<strong>故障診断と是正対応 (AC12.03)：</strong> 基板上で発生し得る不具合箇所の特定、異常内容の記録、および修復に必要な対策の実施。"
                ],
                result: "ハードウェア不具合の体系的な原因特定と、1〜6の表示シーケンスの正常動作を検証しました。"
            },
            p3: {
                context: "周囲温度を測定し、デジタル処理向けに信号を調整するアナログ計測モジュールの設計プロジェクトです。",
                tech: [
                    "<strong>信号処理：</strong> 温度センサーの特性解析、アナログフィルタリング、インピーダンス整合。",
                    "<strong>KiCadレイアウト：</strong> 自己発熱を抑える部品配置の最適化と製造データ出力 (AC11.03)。",
                    "<strong>実験的検証 (AC12.01)：</strong> 基準温度計との比較測定および校正曲線の作成。"
                ],
                result: "測定対象範囲全体において許容誤差内の精度を確認しました。"
            },
            p4: {
                context: "STM32 Nucleo開発ボードを用いたマイコン構成、低レイヤ制御および根本原因診断の実習プロジェクト群です。",
                tech: [
                    "<strong>技術解の選定と試作 (AC11.02, AC21.01)：</strong> C/C++によるクロック設定、GPIO、PWMタイマー、ADC、通信バス(UART/I2C/SPI)の実装。",
                    "<strong>周辺機器・表示制御：</strong> ディスプレイ駆動およびリアルタイム応答のためのハードウェア割り込み処理。",
                    "<strong>故障診断と原因特定 (AC12.02, AC23.03, AC23.04)：</strong> ハードウェアデバッガとオシロスコープを用いた波形解析による根本原因の特定。"
                ],
                result: "ARM Cortex-M組込みシステムの設計・検証・診断に関する一貫した手法を習得しました。"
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
        btn_contact: "联系我",
        about_title: "关于我",
        about_lead: "个人简介、教育背景、专业技能与简历下载。",
        about_p1: "目前就读于蒙彼利埃大学技术学院（IUT de Montpellier）电气工程与工业计算机专业（BUT GEII），主修电子工程与嵌入式系统。我热衷于连接硬件与软件的完整工程实践：从功能分析与 KiCad 原理图/PCB 设计，到 STM32 微控制器的 C/C++ 固件开发以及实验台测试验证。",
        about_p2: "我也拥有丰富的跨文化交流背景，曾赴美国密歇根州 Mendon High School 参加为期一年的高中交换项目，具备流利的英语沟通能力（C1水平）和出色的环境适应力。课余时间，我积极参与学生会（BDE GEII）组织工作，并独立开发移动应用与软件工具。",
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
        preview_title: "项目展示",
        preview_lead: "当前正在推进中的项目，随后可浏览全部项目。",
        badge_wip: "进行中",
        badge_done: "已完成",
        cat_school: "课程项目",
        cat_personal: "个人项目",
        feat_proj_name: "定制遥控车与遥控器系统",
        feat_proj_subtitle: "PCB硬件设计、无线通信与嵌入式固件",
        feat_proj_desc: "正在开发遥控车平台与配套遥控器：涵盖电路板设计、无线通信（2.4 GHz / Bluetooth）以及控制与测试嵌入式固件。",
        btn_see_all_projects: "查看全部项目与能力对应 →",
        exp_title: "经历与规划",
        exp_lead: "职业规划与实践经验。",
        exp1_date: "2027年5月起",
        exp1_title: "寻求海外工程实习",
        exp1_desc: "寻找电子工程与嵌入式系统领域的海外技术实习机会。",
        exp2_date: "暑期兼职经历",
        exp2_title: "海滨服务专员",
        exp2_desc: "在高客流环境中锻炼了客户服务、组织协调、快速响应与团队协作能力。",
        contact_title: "联系方式",
        contact_lead: "欢迎就项目合作或实习机会与我联系。",
        contact_mail_label: "电子邮箱",
        contact_mail_btn: "发送邮件",
        contact_wa_btn: "通过 WhatsApp 联系",
        contact_social_label: "职业社交平台",
        contact_li_btn: "查看 LinkedIn 主页",
        btn_back_home: "← 返回首页",
        projects_page_title: "全部项目与专业能力",
        projects_page_lead: "涵盖电子工程、嵌入式系统与软件开发的课程项目及个人项目合集，并关联 BUT GEII（一、二学年电子与嵌入式方向）核心能力指标。",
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
        matrix_title: "课程项目与专业能力关联（BUT 1 & BUT 2 GEII — 电子与嵌入式方向）",
        comp_concevoir: "设计能力 — B.U.T. 1 & 2 级（方案可靠化与风险控制）",
        comp_verifier: "验证能力 — B.U.T. 1 & 2 级（系统验证测试方案制定）",
        comp_maintenir: "维护能力 — B.U.T. 2 级（故障诊断与根因定位）",
        comp_implanter: "部署与集成（ESE方向）— B.U.T. 2 级（质量流程与符合性评估）",
        ac1101: "<strong>AC11.01 | 编写简单系统的功能分析：</strong> 循迹机器人的功能指标与PWM电机控制。",
        ac1102: "<strong>AC11.02 | 实现软硬件技术方案原型：</strong> 基于 C/C++ 的 STM32 固件原型开发与硬件接口控制。",
        ac1103: "<strong>AC11.03 | 根据设计文件编写制造文件：</strong> 循迹机器人与温度传感器KiCad电路板的制造文件准备。",
        ac2101: "<strong>AC21.01 | 提出符合功能分析的技术方案：</strong> STM32 架构选型、电机驱动器及 2.4 GHz RF / BLE 无线链路设计（遥控车）。",
        ac2102: "<strong>AC21.02 | 降低所选技术方案的风险：</strong> 电源功率核算、信号丢失保护（Fail-safe）及子系统分步验证。",
        ac1201: "<strong>AC12.01 | 执行测试流程：</strong> 电子骰子分模块与整体功能测试及温度传感器测量验证。",
        ac1202: "<strong>AC12.02 | 识别系统故障：</strong> 通过分析电子骰子各芯片输入/输出信号定位故障，结合 STM32 调试与示波器波形测量。",
        ac1203: "<strong>AC12.03 | 描述系统故障：</strong> 清晰记录测试中发现的异常与偏差问题。",
        ac2201: "<strong>AC22.01 | 确定验证系统运行所需的测试与测量：</strong> 制定遥控车射频通信、PWM 控制及遥测验证方案。",
        ac2303: "<strong>AC23.03 | 诊断系统故障：</strong> 通信总线信号分析与嵌入式电路板硬件检测。",
        ac2304: "<strong>AC23.04 | 确定故障根本原因：</strong> 结合硬件调试器与示波器在 STM32 目标板上定位软硬件故障根因。",
        ac2401: "<strong>AC24.01ESE | 按制造规程部署硬件与软件组件：</strong> 根据制造文件完成 PCB 元器件焊接装配与嵌入式固件烧录。",
        ac2402: "<strong>AC24.02ESE | 评估系统符合性：</strong> 对照原理图与技术规范验证已装配电路板的电气与功能一致性。",
        card_click_more: "点击查看详情 →",
        modal_sec_context: "项目背景与目标",
        modal_sec_tech: "技术实现细节",
        modal_sec_result: "成果与验证状态",
        project_details: {
            p0: {
                context: "BUT GEII 第二学年综合性课程工程项目，旨在设计并可靠化定制遥控车及配套遥控器，打通PCB硬件设计、无线通信与嵌入式固件开发。",
                tech: [
                    "<strong>架构设计与风险控制 (AC21.01, AC21.02)：</strong> 完成 STM32、H 桥电机驱动与舵机选型、供电级核算及信号丢失保护（Fail-safe）机制。",
                    "<strong>无线通信：</strong> 实现 2.4 GHz 射频（远距离控制）与蓝牙（遥测与诊断）双模链路，并配备独立状态指示灯。",
                    "<strong>验证方案与部署符合性 (AC22.01, AC24.01ESE, AC24.02ESE)：</strong> 制定功能测试计划，完成 PCB 组件装配、C/C++ 固件烧录与系统符合性检验。"
                ],
                result: "已完成原理图与 PCB 布线，目前正在进行硬件装配与无线通信链路联调。"
            },
            p1: {
                context: "BUT GEII 第一学年工程项目，旨在为自主循迹机器人设计完整的车载电子控制系统。",
                tech: [
                    "<strong>功能分析 (AC11.01)：</strong> 制定系统技术指标，完成红外光电传感器阵列与电机驱动级选型。",
                    "<strong>电子CAD设计：</strong> 在 KiCad 中绘制原理图并完成 PCB 布线，严格遵循线宽与接地平面规范。",
                    "<strong>制造文件编制 (AC11.03)：</strong> 生成可直接用于打样生产的 Gerber 文件、钻孔文件及物料清单（BOM）。"
                ],
                result: "完成电路板制作与调试，实现根据传感器反馈的差速 PWM 电机循迹控制。"
            },
            p2: {
                context: "课程实践项目，旨在验证电子骰子电路板的工作状态——该电路板可随机生成 1 至 6 之间的数字并通过七段数码管显示。",
                tech: [
                    "<strong>分模块与整体功能分析 (AC12.01)：</strong> 针对对应不同功能（时钟脉冲、计数、七段译码）的元器件逐一独立分析，随后验证整板协同工作状态。",
                    "<strong>芯片输入/输出信号测量 (AC12.02)：</strong> 检测每颗芯片的输入/输出逻辑信号，并核对七段数码管的实际显示效果。",
                    "<strong>故障定位与修复 (AC12.03)：</strong> 精准定位电路板可能出现的各类故障，记录异常现象并实施相应的修复方案。"
                ],
                result: "系统定位并排除了硬件故障，完整验证了 1 至 6 的数码管显示逻辑并使电路板恢复正常工作。"
            },
            p3: {
                context: "设计模拟信号采集模块，用于测量环境温度并将信号调理后供数字系统处理。",
                tech: [
                    "<strong>信号调理：</strong> 热敏传感器特性分析、模拟滤波电路及阻抗匹配设计。",
                    "<strong>KiCad布线：</strong> 优化元器件布局以减少自发热影响，并导出完整制造文件 (AC11.03)。",
                    "<strong>实验验证 (AC12.01)：</strong> 开展对比测温实验并绘制传感器校准曲线。"
                ],
                result: "在测试温度范围内，测量误差均控制在预期公差之内。"
            },
            p4: {
                context: "基于 STM32 Nucleo 开发板的系列嵌入式实验与项目，深入掌握嵌入式架构、底层固件开发与故障根因诊断。",
                tech: [
                    "<strong>技术方案与原型开发 (AC11.02, AC21.01)：</strong> 使用 C/C++ 选型并配置时钟树、GPIO、PWM 定时器、ADC 及通信总线（UART、I2C、SPI）。",
                    "<strong>外设与显示驱动：</strong> 编写显示屏驱动及硬件中断服务程序，保障系统实时响应。",
                    "<strong>故障诊断与根因定位 (AC12.02, AC23.03, AC23.04)：</strong> 结合硬件调试器与示波器波形分析精准隔离软硬件故障根因。"
                ],
                result: "掌握了 ARM Cortex-M 嵌入式系统的设计、验证与故障诊断完整方法。"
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
        hobby_bia_desc: "持有法国航空入门证书（BIA），对空气动力学、气象学、航空导航及飞行器高可靠性嵌入式航电系统抱有浓厚兴趣。",
        life_sec_assoc: "校园社团参与",
        assoc_bde_meta: "蒙彼利埃IUT • 学生会",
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
});
