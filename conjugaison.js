'use strict';
/* Banque d'exercices de conjugaison (500 phrases · 3 niveaux · tous temps mixés · 100 % hors ligne) */
const CJ_BANK = [
  {"id": "cj1", "lvl": 1, "tense": "Présent", "verb": "parler", "before": "Aujourd'hui, nous ", "after": " français avec notre professeur.", "ans": ["parlons"], "rule": "Présent du 1er groupe (-er) : on garde le radical « parl- » et on ajoute -ons avec « nous » (je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent)."},
  {"id": "cj2", "lvl": 1, "tense": "Présent", "verb": "habiter", "before": "Mes parents ", "after": " dans une petite maison près de la mer.", "ans": ["habitent"], "rule": "Présent du 1er groupe (-er) : avec « ils/elles » (mes parents), on ajoute -ent au radical « habit- » (le -ent final est muet)."},
  {"id": "cj3", "lvl": 1, "tense": "Présent", "verb": "choisir", "before": "Au restaurant, tu ", "after": " toujours un dessert au chocolat.", "ans": ["choisis"], "rule": "Présent du 2e groupe (-ir, participe en -issant) : radical « chois- » + terminaisons -is, -is, -it, -issons, -issez, -issent."},
  {"id": "cj4", "lvl": 1, "tense": "Présent", "verb": "finir", "before": "Les étudiants ", "after": " leurs examens à midi.", "ans": ["finissent"], "rule": "Présent du 2e groupe (-ir) : au pluriel, le radical s'allonge en « finiss- » avant -ons, -ez, -ent → ils finissent."},
  {"id": "cj5", "lvl": 1, "tense": "Présent", "verb": "être", "before": "Vous ", "after": " très ponctuels ce matin !", "ans": ["êtes"], "rule": "Verbe irrégulier « être » au présent : je suis, tu es, il/elle est, nous sommes, vous êtes (avec accent circonflexe), ils/elles sont."},
  {"id": "cj6", "lvl": 1, "tense": "Présent", "verb": "avoir", "before": "J'", "after": " un rendez-vous chez le médecin à 15 heures.", "ans": ["ai"], "rule": "Verbe irrégulier « avoir » au présent : j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont."},
  {"id": "cj7", "lvl": 1, "tense": "Présent", "verb": "aller", "before": "Le samedi, mes amis ", "after": " souvent au marché.", "ans": ["vont"], "rule": "Verbe irrégulier « aller » au présent : je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont."},
  {"id": "cj8", "lvl": 1, "tense": "Présent", "verb": "faire", "before": "Qu'est-ce que vous ", "after": " ce week-end ?", "ans": ["faites"], "rule": "Verbe irrégulier « faire » au présent : je fais, tu fais, il fait, nous faisons, vous faites (irrégulier, pas *faisez), ils font."},
  {"id": "cj9", "lvl": 1, "tense": "Présent", "verb": "prendre", "before": "Chaque matin, je ", "after": " le train de huit heures.", "ans": ["prends"], "rule": "Verbe « prendre » au présent : je prends, tu prends, il prend (sans -t), nous prenons, vous prenez, ils prennent (double n)."},
  {"id": "cj10", "lvl": 1, "tense": "Présent", "verb": "venir", "before": "Mes cousins ", "after": " nous voir dimanche prochain.", "ans": ["viennent"], "rule": "Verbe « venir » au présent : je viens, tu viens, il vient, nous venons, vous venez, ils viennent (le radical devient « vienn- » à la 3e pers. du pluriel)."},
  {"id": "cj11", "lvl": 1, "tense": "Présent", "verb": "pouvoir", "before": "Est-ce que tu ", "after": " m'aider à porter cette valise ?", "ans": ["peux"], "rule": "Verbe « pouvoir » au présent : je peux (ou puis), tu peux, il peut, nous pouvons, vous pouvez, ils peuvent."},
  {"id": "cj12", "lvl": 1, "tense": "Présent", "verb": "vouloir", "before": "Nous ", "after": " réserver une table pour quatre personnes.", "ans": ["voulons"], "rule": "Verbe « vouloir » au présent : je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent."},
  {"id": "cj13", "lvl": 1, "tense": "Présent", "verb": "boire", "before": "En hiver, elle ", "after": " beaucoup de thé chaud.", "ans": ["boit"], "rule": "Verbe « boire » au présent : je bois, tu bois, il/elle boit, nous buvons, vous buvez, ils boivent."},
  {"id": "cj14", "lvl": 1, "tense": "Présent", "verb": "lire", "before": "Les enfants ", "after": " une bande dessinée dans le salon.", "ans": ["lisent"], "rule": "Verbe « lire » au présent : je lis, tu lis, il lit, nous lisons, vous lisez, ils lisent."},
  {"id": "cj15", "lvl": 1, "tense": "Présent", "verb": "écrire", "before": "Tu ", "after": " une carte postale à ta grand-mère.", "ans": ["écris"], "rule": "Verbe « écrire » au présent : j'écris, tu écris, il écrit, nous écrivons, vous écrivez, ils écrivent."},
  {"id": "cj16", "lvl": 1, "tense": "Présent", "verb": "partir", "before": "Le train ", "after": " dans cinq minutes sur le quai B.", "ans": ["part"], "rule": "Verbe « partir » au présent (3e groupe) : je pars, tu pars, il/elle part (le -t du radical disparaît au singulier, sauf à la 3e personne)."},
  {"id": "cj17", "lvl": 1, "tense": "Présent", "verb": "dormir", "before": "Le bébé ", "after": " paisiblement dans sa chambre.", "ans": ["dort"], "rule": "Verbe « dormir » au présent : je dors, tu dors, il/elle dort, nous dormons, vous dormez, ils dorment."},
  {"id": "cj18", "lvl": 1, "tense": "Présent", "verb": "voir", "before": "De notre fenêtre, on ", "after": " toute la montagne.", "ans": ["voit"], "rule": "Verbe « voir » au présent : je vois, tu vois, il/elle/on voit, nous voyons, vous voyez, ils voient."},
  {"id": "cj19", "lvl": 1, "tense": "Passé composé", "verb": "manger", "before": "Hier midi, j'", "after": " une excellente tarte aux pommes.", "ans": ["ai mangé"], "rule": "Passé composé avec « avoir » : auxiliaire avoir au présent (j'ai) + participe passé en -é pour les verbes en -er (mangé)."},
  {"id": "cj20", "lvl": 1, "tense": "Passé composé", "verb": "regarder", "before": "Hier soir, nous ", "after": " un film français à la télévision.", "ans": ["avons regardé"], "rule": "Passé composé avec « avoir » : nous avons + participe passé « regardé ». Avec « avoir », le participe ne s'accorde pas avec le sujet."},
  {"id": "cj21", "lvl": 1, "tense": "Passé composé", "verb": "finir", "before": "Tu ", "after": " ton travail juste à temps !", "ans": ["as fini"], "rule": "Passé composé des verbes en -ir (2e groupe) : auxiliaire avoir (tu as) + participe passé en -i (fini)."},
  {"id": "cj22", "lvl": 1, "tense": "Passé composé", "verb": "aller", "before": "La semaine dernière, Paul ", "after": " à Lyon pour son travail.", "ans": ["est allé"], "rule": "Le verbe « aller » se conjugue avec l'auxiliaire « être » au passé composé : il est allé (accord en genre et en nombre avec le sujet)."},
  {"id": "cj23", "lvl": 1, "tense": "Passé composé", "verb": "aller", "before": "Hier après-midi, Marie ", "after": " chez le coiffeur.", "ans": ["est allée"], "rule": "Passé composé avec « être » : le participe passé s'accorde avec le sujet féminin singulier « Marie » → est allée (-ée)."},
  {"id": "cj24", "lvl": 1, "tense": "Passé composé", "verb": "venir", "before": "Mes parents ", "after": " dîner à la maison samedi soir.", "ans": ["sont venus"], "rule": "Le verbe « venir » utilise l'auxiliaire « être » : ils sont venus (accord masculin pluriel -s avec « mes parents »)."},
  {"id": "cj25", "lvl": 1, "tense": "Passé composé", "verb": "partir", "before": "Elles ", "after": " très tôt ce matin pour éviter les embouteillages.", "ans": ["sont parties"], "rule": "Passé composé avec « être » : accord au féminin pluriel (-ies) avec le sujet « elles » → sont parties."},
  {"id": "cj26", "lvl": 1, "tense": "Passé composé", "verb": "prendre", "before": "Ce matin, j'", "after": " un café avant de sortir.", "ans": ["ai pris"], "rule": "Verbe irrégulier « prendre » : participe passé « pris » → j'ai pris."},
  {"id": "cj27", "lvl": 1, "tense": "Passé composé", "verb": "faire", "before": "Qu'est-ce que vous ", "after": " pendant les vacances ?", "ans": ["avez fait"], "rule": "Verbe irrégulier « faire » : participe passé « fait » → vous avez fait."},
  {"id": "cj28", "lvl": 1, "tense": "Passé composé", "verb": "voir", "before": "Nous ", "after": " une exposition magnifique au musée.", "ans": ["avons vu"], "rule": "Verbe irrégulier « voir » : participe passé « vu » → nous avons vu."},
  {"id": "cj29", "lvl": 1, "tense": "Passé composé", "verb": "avoir", "before": "Hier, j'", "after": " beaucoup de chance de trouver une place.", "ans": ["ai eu"], "rule": "Verbe « avoir » au passé composé : auxiliaire avoir (j'ai) + participe passé « eu » (prononcé /y/)."},
  {"id": "cj30", "lvl": 1, "tense": "Passé composé", "verb": "être", "before": "La réunion ", "after": " très courte aujourd'hui.", "ans": ["a été"], "rule": "Le verbe « être » se conjugue avec l'auxiliaire « avoir » au passé composé : il/elle a été (participe passé invariable « été »)."},
  {"id": "cj31", "lvl": 1, "tense": "Passé composé", "verb": "lire", "before": "Est-ce que tu ", "after": " le dernier roman de cet auteur ?", "ans": ["as lu"], "rule": "Verbe « lire » au passé composé : auxiliaire avoir (tu as) + participe passé « lu »."},
  {"id": "cj32", "lvl": 1, "tense": "Passé composé", "verb": "boire", "before": "Les invités ", "after": " tout le jus d'orange.", "ans": ["ont bu"], "rule": "Verbe « boire » au passé composé : auxiliaire avoir (ils ont) + participe passé « bu »."},
  {"id": "cj33", "lvl": 1, "tense": "Passé composé", "verb": "arriver", "before": "Notre train ", "after": " à l'heure exacte.", "ans": ["est arrivé"], "rule": "Le verbe « arriver » (verbe de mouvement) se conjugue avec « être » : le train (masc. sing.) est arrivé."},
  {"id": "cj34", "lvl": 1, "tense": "Passé composé", "verb": "rester", "before": "Hier soir, je ", "after": " à la maison pour me reposer.", "ans": ["suis resté", "suis restée"], "rule": "Le verbe « rester » utilise l'auxiliaire « être » : je suis resté (ou « suis restée » au féminin)."},
  {"id": "cj35", "lvl": 1, "tense": "Imparfait", "verb": "être", "before": "Quand j'", "after": " enfant, j'adorais les glaces à la fraise.", "ans": ["étais"], "rule": "Imparfait de « être » (seul verbe à radical irrégulier « ét- ») : j'étais, tu étais, il était, nous étions, vous étiez, ils étaient."},
  {"id": "cj36", "lvl": 1, "tense": "Imparfait", "verb": "avoir", "before": "À l'époque, nous ", "after": " un petit chien très joueur.", "ans": ["avions"], "rule": "Formation de l'imparfait : radical de « nous » au présent (nous av-ons) + terminaisons -ais, -ais, -ait, -ions, -iez, -aient → nous avions."},
  {"id": "cj37", "lvl": 1, "tense": "Imparfait", "verb": "habiter", "before": "Avant de venir à Taipei, tu ", "after": " à Paris.", "ans": ["habitais"], "rule": "Imparfait du 1er groupe : radical « habit- » + -ais avec « tu »."},
  {"id": "cj38", "lvl": 1, "tense": "Imparfait", "verb": "faire", "before": "Pendant notre voyage, il ", "after": " beau tous les jours.", "ans": ["faisait"], "rule": "Imparfait de « faire » : radical de « nous fais-ons » + -ait → il faisait (prononcé /fəzɛ/)."},
  {"id": "cj39", "lvl": 1, "tense": "Imparfait", "verb": "aller", "before": "Tous les dimanches, nous ", "after": " chez nos grands-parents.", "ans": ["allions"], "rule": "Imparfait de « aller » : radical « all- » + -ions → nous allions."},
  {"id": "cj40", "lvl": 1, "tense": "Imparfait", "verb": "prendre", "before": "Autrefois, les gens ", "after": " plus de temps pour discuter.", "ans": ["prenaient"], "rule": "Imparfait de « prendre » : radical de « nous pren-ons » + -aient → ils prenaient (un seul n)."},
  {"id": "cj41", "lvl": 1, "tense": "Imparfait", "verb": "vouloir", "before": "Petit, mon frère ", "after": " devenir pompier.", "ans": ["voulait"], "rule": "Imparfait de « vouloir » : radical de « nous voul-ons » + -ait → il voulait."},
  {"id": "cj42", "lvl": 1, "tense": "Imparfait", "verb": "finir", "before": "Chaque soir, elle ", "after": " ses devoirs avant le dîner.", "ans": ["finissait"], "rule": "Imparfait du 2e groupe : radical de « nous finiss-ons » + -ait → elle finissait."},
  {"id": "cj43", "lvl": 1, "tense": "Imparfait", "verb": "parler", "before": "Vous ", "after": " déjà très bien français l'année dernière !", "ans": ["parliez"], "rule": "Imparfait avec « vous » : radical « parl- » + -iez → vous parliez."},
  {"id": "cj44", "lvl": 1, "tense": "Imparfait", "verb": "pouvoir", "before": "Hier soir, je ", "after": " à peine garder les yeux ouverts.", "ans": ["pouvais"], "rule": "Imparfait de « pouvoir » : radical de « nous pouv-ons » + -ais → je pouvais."},
  {"id": "cj45", "lvl": 1, "tense": "Futur proche", "verb": "partir", "before": "Dépêche-toi, le bus ", "after": " dans deux minutes !", "ans": ["va partir"], "rule": "Futur proche = verbe « aller » au présent + infinitif : le bus va partir (action imminente)."},
  {"id": "cj46", "lvl": 1, "tense": "Futur proche", "verb": "prendre", "before": "Ce soir, nous ", "after": " le métro pour rentrer.", "ans": ["allons prendre"], "rule": "Futur proche : « nous allons » + infinitif « prendre »."},
  {"id": "cj47", "lvl": 1, "tense": "Futur proche", "verb": "pleuvoir", "before": "Regarde les nuages noirs, il ", "after": " bientôt.", "ans": ["va pleuvoir"], "rule": "Futur proche : « il va » + infinitif « pleuvoir »."},
  {"id": "cj48", "lvl": 1, "tense": "Futur proche", "verb": "préparer", "before": "Ce week-end, je ", "after": " un bon dîner pour mes amis.", "ans": ["vais préparer"], "rule": "Futur proche : « je vais » + infinitif « préparer »."},
  {"id": "cj49", "lvl": 1, "tense": "Futur proche", "verb": "visiter", "before": "L'été prochain, ils ", "after": " le sud de la France.", "ans": ["vont visiter"], "rule": "Futur proche : « ils vont » + infinitif « visiter »."},
  {"id": "cj50", "lvl": 1, "tense": "Futur simple", "verb": "parler", "before": "Bientôt, tu ", "after": " français couramment.", "ans": ["parleras"], "rule": "Futur simple des verbes en -er : infinitif complet (« parler ») + terminaisons -ai, -as, -a, -ons, -ez, -ont → tu parleras."},
  {"id": "cj51", "lvl": 1, "tense": "Futur simple", "verb": "finir", "before": "Nous ", "after": " ce projet avant vendredi.", "ans": ["finirons"], "rule": "Futur simple des verbes en -ir : infinitif (« finir ») + -ons → nous finirons."},
  {"id": "cj52", "lvl": 1, "tense": "Futur simple", "verb": "être", "before": "Demain, je ", "after": " au bureau dès huit heures.", "ans": ["serai"], "rule": "Radical irrégulier de « être » au futur simple : « ser- » + -ai → je serai (sans -s final à la 1re personne !)."},
  {"id": "cj53", "lvl": 1, "tense": "Futur simple", "verb": "avoir", "before": "L'année prochaine, vous ", "after": " plus de vacances.", "ans": ["aurez"], "rule": "Radical irrégulier de « avoir » au futur simple : « aur- » + -ez → vous aurez."},
  {"id": "cj54", "lvl": 1, "tense": "Futur simple", "verb": "aller", "before": "Dimanche prochain, nous ", "after": " nous promener en forêt.", "ans": ["irons"], "rule": "Radical irrégulier de « aller » au futur simple : « ir- » + -ons → nous irons."},
  {"id": "cj55", "lvl": 1, "tense": "Futur simple", "verb": "faire", "before": "Que ", "after": "-tu pendant les vacances d'été ?", "ans": ["feras"], "rule": "Radical irrégulier de « faire » au futur simple : « fer- » + -as → tu feras (feras-tu)."},
  {"id": "cj56", "lvl": 1, "tense": "Futur simple", "verb": "venir", "before": "Est-ce que tes parents ", "after": " à ton anniversaire ?", "ans": ["viendront"], "rule": "Radical irrégulier de « venir » au futur simple : « viendr- » + -ont → ils viendront."},
  {"id": "cj57", "lvl": 1, "tense": "Futur simple", "verb": "pouvoir", "before": "Après la réunion, je ", "after": " te rappeler.", "ans": ["pourrai"], "rule": "Radical irrégulier de « pouvoir » au futur simple : « pourr- » (avec deux r) + -ai → je pourrai."},
  {"id": "cj58", "lvl": 1, "tense": "Futur simple", "verb": "voir", "before": "Tu ", "after": ", tout se passera très bien !", "ans": ["verras"], "rule": "Radical irrégulier de « voir » au futur simple : « verr- » (avec deux r) + -as → tu verras."},
  {"id": "cj59", "lvl": 1, "tense": "Futur simple", "verb": "prendre", "before": "Pour aller au centre-ville, elles ", "after": " un taxi.", "ans": ["prendront"], "rule": "Futur simple des verbes en -re : on enlève le -e final de l'infinitif (« prendr- ») + -ont → elles prendront."},
  {"id": "cj60", "lvl": 1, "tense": "Futur simple", "verb": "devoir", "before": "Demain matin, il ", "after": " se lever très tôt.", "ans": ["devra"], "rule": "Radical irrégulier de « devoir » au futur simple : « devr- » + -a → il devra."},
  {"id": "cj61", "lvl": 1, "tense": "Futur simple", "verb": "savoir", "before": "Un jour, nous ", "after": " la vérité sur cette histoire.", "ans": ["saurons"], "rule": "Radical irrégulier de « savoir » au futur simple : « saur- » + -ons → nous saurons."},
  {"id": "cj62", "lvl": 1, "tense": "Futur simple", "verb": "envoyer", "before": "Je t'", "after": " le document par e-mail ce soir.", "ans": ["enverrai"], "rule": "Radical irrégulier de « envoyer » au futur simple : « enverr- » (deux r) + -ai → j'enverrai."},
  {"id": "cj63", "lvl": 1, "tense": "Futur simple", "verb": "attendre", "before": "Nous vous ", "after": " devant l'entrée du cinéma.", "ans": ["attendrons"], "rule": "Futur simple des verbes en -re : on supprime le -e final (« attendr- ») + -ons → nous attendrons."},
  {"id": "cj64", "lvl": 1, "tense": "Passé composé", "verb": "écrire", "before": "Elle ", "after": " un long message pour expliquer son retard.", "ans": ["a écrit"], "rule": "Verbe « écrire » au passé composé : auxiliaire avoir (elle a) + participe passé « écrit »."},
  {"id": "cj65", "lvl": 1, "tense": "Passé composé", "verb": "ouvrir", "before": "Qui ", "after": " la fenêtre ? Il fait froid !", "ans": ["a ouvert"], "rule": "Verbe irrégulier « ouvrir » : participe passé en -ert (« ouvert ») → qui a ouvert."},
  {"id": "cj66", "lvl": 1, "tense": "Présent", "verb": "dire", "before": "Les médecins ", "after": " qu'il faut boire beaucoup d'eau.", "ans": ["disent"], "rule": "Verbe « dire » au présent : je dis, tu dis, il dit, nous disons, vous dites (irrégulier), ils disent."},
  {"id": "cj67", "lvl": 1, "tense": "Présent", "verb": "savoir", "before": "Je ne ", "after": " pas à quelle heure commence le concert.", "ans": ["sais"], "rule": "Verbe « savoir » au présent : je sais, tu sais, il sait, nous savons, vous savez, ils savent."},
  {"id": "cj68", "lvl": 1, "tense": "Présent", "verb": "devoir", "before": "Nous ", "after": " acheter des billets avant demain.", "ans": ["devons"], "rule": "Verbe « devoir » au présent : je dois, tu dois, il doit, nous devons, vous devez, ils doivent."},
  {"id": "cj69", "lvl": 1, "tense": "Imparfait", "verb": "voir", "before": "Quand nous habitions à la campagne, nous ", "after": " les étoiles chaque nuit.", "ans": ["voyions"], "rule": "Imparfait de « voir » : radical « voy- » + -ions → nous voyions (avec -yi- : le y du radical + le i de la terminaison)."},
  {"id": "cj70", "lvl": 1, "tense": "Passé composé", "verb": "comprendre", "before": "J'", "after": " toute l'explication du premier coup.", "ans": ["ai compris"], "rule": "Verbe « comprendre » (famille de « prendre ») : participe passé « compris » → j'ai compris."},
  {"id": "cj71", "lvl": 2, "tense": "Présent", "verb": "se lever", "before": "En semaine, je ", "after": " toujours à six heures et demie.", "ans": ["me lève"], "rule": "Verbe pronominal à « e » muet : pronom réfléchi « me » + accent grave sur le « e » devant une syllabe muette → je me lève."},
  {"id": "cj72", "lvl": 2, "tense": "Passé composé", "verb": "se lever", "before": "Ce matin, Claire ", "after": " avant le lever du soleil.", "ans": ["s'est levée"], "rule": "Tous les verbes pronominaux se conjuguent avec « être » au passé composé : accord féminin singulier (-ée) avec « Claire » → s'est levée."},
  {"id": "cj73", "lvl": 2, "tense": "Passé composé", "verb": "se dépêcher", "before": "Nous ", "after": " pour ne pas rater la correspondance.", "ans": ["nous sommes dépêchés", "nous sommes dépêchées"], "rule": "Verbe pronominal au passé composé : « nous nous sommes dépêchés » (ou « dépêchées » au féminin). Accord avec le sujet « nous »."},
  {"id": "cj74", "lvl": 2, "tense": "Présent", "verb": "se souvenir", "before": "Est-ce que vous ", "after": " du nom de ce restaurant ?", "ans": ["vous souvenez"], "rule": "Verbe pronominal « se souvenir » (comme « venir ») : pronom « vous » + « souvenez » → vous vous souvenez."},
  {"id": "cj75", "lvl": 2, "tense": "Passé composé", "verb": "s'amuser", "before": "Les enfants ", "after": " comme des fous au parc d'attractions.", "ans": ["se sont amusés"], "rule": "Verbe pronominal avec « être » : accord masculin pluriel (-és) avec « les enfants » → se sont amusés."},
  {"id": "cj76", "lvl": 2, "tense": "Futur simple", "verb": "s'asseoir", "before": "Attendez un instant, je ", "after": " à côté de vous.", "ans": ["m'assiérai", "m'assoirai"], "rule": "« S'asseoir » accepte deux formes au futur simple : « je m'assiérai » (la plus courante) ou « je m'assoirai »."},
  {"id": "cj77", "lvl": 2, "tense": "Présent", "verb": "manger", "before": "Le vendredi soir, nous ", "after": " souvent des sushis.", "ans": ["mangeons"], "rule": "Verbes en -ger : on ajoute un « e » après le « g » devant -ons (et -ais/-ait/-aient à l'imparfait) pour garder le son /ʒ/ → nous mangeons."},
  {"id": "cj78", "lvl": 2, "tense": "Imparfait", "verb": "commencer", "before": "À cette époque, il ", "after": " tout juste son nouveau travail.", "ans": ["commençait"], "rule": "Verbes en -cer : on met une cédille (ç) devant les terminaisons commençant par « a » ou « o » pour garder le son /s/ → il commençait."},
  {"id": "cj79", "lvl": 2, "tense": "Présent", "verb": "appeler", "before": "Comment ", "after": "-vous cette plante en français ?", "ans": ["appelez"], "rule": "Verbe « appeler » : on double le « l » uniquement devant une syllabe muette (j'appelle, ils appellent), mais pas devant -ez → vous appelez."},
  {"id": "cj80", "lvl": 2, "tense": "Futur simple", "verb": "jeter", "before": "Je ne ", "after": " pas ces vieux livres, je vais les donner.", "ans": ["jetterai"], "rule": "Verbe « jeter » : devant un « e » muet (au présent et au futur), on double le « t » → je jetterai."},
  {"id": "cj81", "lvl": 2, "tense": "Présent", "verb": "acheter", "before": "Mes voisins ", "after": " toujours leurs légumes au marché bio.", "ans": ["achètent"], "rule": "Verbe « acheter » (comme lever, mener, peser) : ne double pas le « t », mais prend un accent grave (è) devant une syllabe muette → ils achètent."},
  {"id": "cj82", "lvl": 2, "tense": "Présent", "verb": "préférer", "before": "En été, nous ", "after": " voyager en train plutôt qu'en avion.", "ans": ["préférons"], "rule": "Verbes en -é + consonne + -er : le « é » devient « è » devant une syllabe muette (je préfère), mais reste « é » devant -ons/-ez → nous préférons."},
  {"id": "cj83", "lvl": 2, "tense": "Présent", "verb": "payer", "before": "Tu ", "after": " par carte bancaire ou en espèces ?", "ans": ["paies", "payes"], "rule": "Verbes en -ayer : le « y » peut se transformer en « i » devant un « e » muet (tu paies) ou rester « y » (tu payes). Les deux sont corrects."},
  {"id": "cj84", "lvl": 2, "tense": "Présent", "verb": "nettoyer", "before": "Chaque dimanche, elle ", "after": " tout l'appartement.", "ans": ["nettoie"], "rule": "Verbes en -oyer et -uyer : le « y » devient obligatoirement « i » devant un « e » muet → elle nettoie."},
  {"id": "cj85", "lvl": 2, "tense": "Présent", "verb": "craindre", "before": "Nous ", "after": " que le vol soit retardé à cause du brouillard.", "ans": ["craignons"], "rule": "Verbes en -indre (craindre, peindre, joindre) : au pluriel du présent (et à l'imparfait), « nd » devient « gn » → nous craignons."},
  {"id": "cj86", "lvl": 2, "tense": "Présent", "verb": "conduire", "before": "En Angleterre, les automobilistes ", "after": " à gauche.", "ans": ["conduisent"], "rule": "Verbes en -uire (conduire, construire, traduire) : radical « conduis- » au pluriel → ils conduisent."},
  {"id": "cj87", "lvl": 2, "tense": "Passé composé", "verb": "peindre", "before": "L'été dernier, ils ", "after": " tous les murs du salon en blanc.", "ans": ["ont peint"], "rule": "Verbes en -indre au passé composé : participe passé en -t (« peint ») → ils ont peint."},
  {"id": "cj88", "lvl": 2, "tense": "Passé composé", "verb": "construire", "before": "On ", "after": " un nouveau pont au-dessus de la rivière.", "ans": ["a construit"], "rule": "Verbes en -uire au passé composé : participe passé en -t (« construit ») → on a construit."},
  {"id": "cj89", "lvl": 2, "tense": "Conditionnel présent", "verb": "vouloir", "before": "Bonjour, je ", "after": " deux croissants et une baguette, s'il vous plaît.", "ans": ["voudrais"], "rule": "Conditionnel de politesse de « vouloir » : radical du futur (« voudr- ») + terminaisons de l'imparfait (-ais) → je voudrais."},
  {"id": "cj90", "lvl": 2, "tense": "Conditionnel présent", "verb": "pouvoir", "before": "Est-ce que vous ", "after": " parler un peu plus lentement ?", "ans": ["pourriez"], "rule": "Conditionnel présent de « pouvoir » : radical du futur (« pourr- ») + -iez → vous pourriez."},
  {"id": "cj91", "lvl": 2, "tense": "Conditionnel présent", "verb": "avoir", "before": "Si j'avais plus de temps, j'", "after": " un grand jardin.", "ans": ["aurais"], "rule": "Concordance avec « si + imparfait » → conditionnel présent : radical « aur- » + -ais → j'aurais."},
  {"id": "cj92", "lvl": 2, "tense": "Conditionnel présent", "verb": "aller", "before": "À ta place, j'", "after": " voir un médecin dès aujourd'hui.", "ans": ["irais"], "rule": "Conditionnel présent de « aller » : radical du futur (« ir- ») + -ais → j'irais."},
  {"id": "cj93", "lvl": 2, "tense": "Conditionnel présent", "verb": "être", "before": "Ce ", "after": " génial de se retrouver tous ensemble ce week-end !", "ans": ["serait"], "rule": "Conditionnel présent de « être » : radical du futur (« ser- ») + -ait → ce serait."},
  {"id": "cj94", "lvl": 2, "tense": "Conditionnel présent", "verb": "faire", "before": "Qu'est-ce que tu ", "after": " si tu gagnais au loto ?", "ans": ["ferais"], "rule": "Concordance « si + imparfait » → conditionnel présent de « faire » : radical « fer- » + -ais → tu ferais."},
  {"id": "cj95", "lvl": 2, "tense": "Conditionnel présent", "verb": "devoir", "before": "Tu as l'air fatigué, tu ", "after": " te coucher plus tôt.", "ans": ["devrais"], "rule": "Conditionnel présent de conseil (« devoir ») : radical « devr- » + -ais → tu devrais."},
  {"id": "cj96", "lvl": 2, "tense": "Conditionnel présent", "verb": "venir", "before": "Ils ont dit qu'ils ", "after": " nous rejoindre vers vingt heures.", "ans": ["viendraient"], "rule": "Conditionnel présent (futur dans le passé) de « venir » : radical « viendr- » + -aient → ils viendraient."},
  {"id": "cj97", "lvl": 2, "tense": "Conditionnel présent", "verb": "aimer", "before": "Nous ", "after": " beaucoup visiter Kyoto au printemps.", "ans": ["aimerions"], "rule": "Conditionnel présent du 1er groupe : infinitif « aimer » + terminaison de l'imparfait -ions → nous aimerions."},
  {"id": "cj98", "lvl": 2, "tense": "Conditionnel présent", "verb": "savoir", "before": "Est-ce que quelqu'un ", "after": " où se trouve la sortie ?", "ans": ["saurait"], "rule": "Conditionnel présent de « savoir » : radical « saur- » + -ait → saurait."},
  {"id": "cj99", "lvl": 2, "tense": "Plus-que-parfait", "verb": "partir", "before": "Quand nous sommes arrivés à la gare, le train ", "after": " déjà.", "ans": ["était parti"], "rule": "Plus-que-parfait = auxiliaire (être/avoir) à l'imparfait + participe passé : le train était parti (antériorité dans le passé)."},
  {"id": "cj100", "lvl": 2, "tense": "Plus-que-parfait", "verb": "oublier", "before": "Elle s'est rendu compte qu'elle ", "after": " ses clés au bureau.", "ans": ["avait oublié"], "rule": "Plus-que-parfait avec « avoir » : auxiliaire à l'imparfait (avait) + participe passé (oublié) → avait oublié."},
  {"id": "cj101", "lvl": 2, "tense": "Plus-que-parfait", "verb": "finir", "before": "Nous ", "after": " de dîner quand tu as téléphoné.", "ans": ["avions fini"], "rule": "Plus-que-parfait : « nous avions » + participe passé « fini »."},
  {"id": "cj102", "lvl": 2, "tense": "Plus-que-parfait", "verb": "venir", "before": "Je ne savais pas que tes sœurs ", "after": " te rendre visite.", "ans": ["étaient venues"], "rule": "Plus-que-parfait avec « être » : accord féminin pluriel (-ues) avec « tes sœurs » → étaient venues."},
  {"id": "cj103", "lvl": 2, "tense": "Plus-que-parfait", "verb": "prendre", "before": "Ils ", "after": " la précaution de réserver leurs billets à l'avance.", "ans": ["avaient pris"], "rule": "Plus-que-parfait de « prendre » : « ils avaient » + participe passé « pris »."},
  {"id": "cj104", "lvl": 2, "tense": "Plus-que-parfait", "verb": "faire", "before": "Si tu ", "after": " attention, tu n'aurais pas fait cette erreur.", "ans": ["avais fait"], "rule": "Dans une hypothèse irréelle du passé : « si + plus-que-parfait » (tu avais fait) + conditionnel passé."},
  {"id": "cj105", "lvl": 2, "tense": "Impératif présent", "verb": "écouter", "before": "S'il te plaît, ", "after": " bien ce que je vais te dire !", "ans": ["écoute"], "rule": "Impératif présent à la 2e pers. du singulier (« tu ») : les verbes en -er perdent le -s final (sauf devant « en » et « y ») → écoute."},
  {"id": "cj106", "lvl": 2, "tense": "Impératif présent", "verb": "aller", "before": "Allez, ", "after": "-y, n'aie pas peur !", "ans": ["vas"], "rule": "Exception à l'impératif : devant le pronom « y » ou « en », les verbes en -er et « aller » prennent un -s euphonique → vas-y !"},
  {"id": "cj107", "lvl": 2, "tense": "Impératif présent", "verb": "prendre", "before": "Pour aller à la gare, ", "after": " la deuxième rue à gauche.", "ans": ["prenez"], "rule": "Impératif présent avec « vous » : même forme qu'au présent sans pronom sujet → prenez."},
  {"id": "cj108", "lvl": 2, "tense": "Impératif présent", "verb": "être", "before": "Ne ", "after": " pas en retard pour le début du spectacle !", "ans": ["soyez", "sois"], "rule": "Impératif irrégulier de « être » : sois (tu), soyons (nous), soyez (vous)."},
  {"id": "cj109", "lvl": 2, "tense": "Impératif présent", "verb": "avoir", "before": "N'", "after": " pas peur de poser des questions en cours.", "ans": ["aie", "ayez"], "rule": "Impératif irrégulier de « avoir » : aie (tu), ayons (nous), ayez (vous)."},
  {"id": "cj110", "lvl": 2, "tense": "Impératif présent", "verb": "savoir", "before": "Tu es très doué, ", "after": " que je suis fier de toi.", "ans": ["sache"], "rule": "Impératif irrégulier de « savoir » : sache (tu), sachons (nous), sachez (vous)."},
  {"id": "cj111", "lvl": 2, "tense": "Impératif présent", "verb": "se dépêcher", "before": "Les enfants, ", "after": "-vous, l'école commence dans dix minutes !", "ans": ["dépêchez"], "rule": "Impératif affirmatif d'un verbe pronominal : le pronom réfléchi passe après le verbe avec un trait d'union → dépêchez-vous."},
  {"id": "cj112", "lvl": 2, "tense": "Subjonctif présent", "verb": "faire", "before": "Il faut que tu ", "after": " un peu plus d'exercice cette semaine.", "ans": ["fasses"], "rule": "Après « il faut que », on utilise le subjonctif. Radical irrégulier de « faire » au subjonctif : « fass- » + -es → que tu fasses."},
  {"id": "cj113", "lvl": 2, "tense": "Subjonctif présent", "verb": "aller", "before": "Mes parents veulent que j'", "after": " les voir ce week-end.", "ans": ["aille"], "rule": "Après « vouloir que » + subjonctif. Radical irrégulier de « aller » : que j'aille, que tu ailles, qu'il aille, que nous allions, que vous alliez, qu'ils aillent."},
  {"id": "cj114", "lvl": 2, "tense": "Subjonctif présent", "verb": "être", "before": "Je suis ravi que vous ", "after": " venus à notre soirée !", "ans": ["soyez"], "rule": "Après une émotion (« être ravi que ») + subjonctif irrégulier de « être » : que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient."},
  {"id": "cj115", "lvl": 2, "tense": "Subjonctif présent", "verb": "avoir", "before": "Bien qu'il ", "after": " beaucoup de travail, il prend toujours le temps d'aider.", "ans": ["ait"], "rule": "Après « bien que » + subjonctif irrégulier de « avoir » : que j'aie, que tu aies, qu'il ait (sans -e final !), que nous ayons, que vous ayez, qu'ils aient."},
  {"id": "cj116", "lvl": 2, "tense": "Subjonctif présent", "verb": "pouvoir", "before": "J'ai peur qu'on ne ", "after": " pas partir à l'heure.", "ans": ["puisse"], "rule": "Verbe « pouvoir » au subjonctif : radical unique « puiss- » à toutes les personnes → qu'on puisse."},
  {"id": "cj117", "lvl": 2, "tense": "Subjonctif présent", "verb": "savoir", "before": "Je ne pense pas qu'elle ", "after": " la réponse à cette question.", "ans": ["sache"], "rule": "Verbe « savoir » au subjonctif : radical unique « sach- » → qu'elle sache."},
  {"id": "cj118", "lvl": 2, "tense": "Subjonctif présent", "verb": "prendre", "before": "Il vaut mieux que nous ", "after": " un parapluie, le ciel est gris.", "ans": ["prenions"], "rule": "Verbe « prendre » au subjonctif : radical « prenn- » au singulier/3e plur., mais « pren- » (un seul n) avec nous/vous → que nous prenions."},
  {"id": "cj119", "lvl": 2, "tense": "Subjonctif présent", "verb": "venir", "before": "J'aimerais bien que tu ", "after": " avec nous au concert demain.", "ans": ["viennes"], "rule": "Verbe « venir » au subjonctif : radical « vienn- » devant terminaison muette → que tu viennes."},
  {"id": "cj120", "lvl": 2, "tense": "Subjonctif présent", "verb": "finir", "before": "Il est essentiel que vous ", "after": " ce rapport avant midi.", "ans": ["finissiez"], "rule": "Subjonctif des verbes du 2e groupe : radical de « ils finiss-ent » + -iez → que vous finissiez."},
  {"id": "cj121", "lvl": 2, "tense": "Subjonctif présent", "verb": "partir", "before": "Attends ici jusqu'à ce que le train ", "after": ".", "ans": ["parte"], "rule": "Après « jusqu'à ce que » + subjonctif : radical de « ils part-ent » + -e → que le train parte."},
  {"id": "cj122", "lvl": 2, "tense": "Subjonctif présent", "verb": "voir", "before": "Il est dommage qu'on ne se ", "after": " pas plus souvent.", "ans": ["voie"], "rule": "Verbe « voir » au subjonctif : radical « voi- » au singulier (-e, -es, -e) et « voy- » à nous/vous (-ions, -iez) → qu'on se voie."},
  {"id": "cj123", "lvl": 2, "tense": "Subjonctif présent", "verb": "devoir", "before": "Je crains que nous ", "after": " reporter la réunion à lundi.", "ans": ["devions"], "rule": "Verbe « devoir » au subjonctif : radical « doiv- » (je doive) mais « dev- » avec nous/vous → que nous devions."},
  {"id": "cj124", "lvl": 2, "tense": "Subjonctif présent", "verb": "boire", "before": "Le médecin conseille que tu ", "after": " deux litres d'eau par jour.", "ans": ["boives"], "rule": "Verbe « boire » au subjonctif : radical de « ils boiv-ent » + -es → que tu boives."},
  {"id": "cj125", "lvl": 2, "tense": "Subjonctif présent", "verb": "dire", "before": "Quoi qu'il ", "after": ", je lui fais entièrement confiance.", "ans": ["dise"], "rule": "Après « quoi que » + subjonctif : radical de « ils dis-ent » + -e → qu'il dise."},
  {"id": "cj126", "lvl": 2, "tense": "Passé composé", "verb": "acheter", "before": "La robe que j'", "after": " hier est trop grande pour moi.", "ans": ["ai achetée"], "rule": "Avec « avoir », le participe passé s'accorde avec le COD s'il est placé avant le verbe : « la robe » (fém. sing., reprise par « que ») → j'ai achetée."},
  {"id": "cj127", "lvl": 2, "tense": "Passé composé", "verb": "écrire", "before": "Les lettres qu'il m'", "after": " sont toujours très touchantes.", "ans": ["a écrites"], "rule": "Accord du participe passé avec le COD placé avant (« les lettres », fém. plur., repris par « qu' ») → il m'a écrites."},
  {"id": "cj128", "lvl": 2, "tense": "Passé composé", "verb": "voir", "before": "Ces films, nous les ", "after": " au festival l'an dernier.", "ans": ["avons vus"], "rule": "Le pronom COD « les » (remplaçant « ces films », masc. plur.) est placé avant l'auxiliaire « avoir » → nous les avons vus."},
  {"id": "cj129", "lvl": 2, "tense": "Passé composé", "verb": "prendre", "before": "Cette décision, vous l'", "after": " finalement ?", "ans": ["avez prise"], "rule": "Avec « avoir », le participe passé s'accorde avec le COD placé avant le verbe : « l' » remplace « cette décision » (fém. sing.) → vous l'avez prise."},
  {"id": "cj130", "lvl": 2, "tense": "Futur simple", "verb": "courir", "before": "Dimanche prochain, elle ", "after": " son tout premier semi-marathon.", "ans": ["courra"], "rule": "Verbe « courir » au futur simple : deux « r » (radical « courr- ») + -a → elle courra (à distinguer de l'imparfait « courait » avec un seul r)."},
  {"id": "cj131", "lvl": 2, "tense": "Futur simple", "verb": "mourir", "before": "Sans eau, ces plantes ", "after": " en quelques jours.", "ans": ["mourront"], "rule": "Verbe « mourir » au futur simple : deux « r » (radical « mourr- ») + -ont → elles mourront."},
  {"id": "cj132", "lvl": 2, "tense": "Futur simple", "verb": "recevoir", "before": "Vous ", "after": " votre colis directement dans votre boîte aux lettres.", "ans": ["recevrez"], "rule": "Verbe « recevoir » au futur simple : radical « recevr- » + -ez → vous recevrez."},
  {"id": "cj133", "lvl": 2, "tense": "Futur simple", "verb": "falloir", "before": "Pour réussir ce concours, il ", "after": " travailler régulièrement.", "ans": ["faudra"], "rule": "Verbe impersonnel « falloir » au futur simple : radical irrégulier « faudr- » + -a → il faudra."},
  {"id": "cj134", "lvl": 2, "tense": "Futur simple", "verb": "pleuvoir", "before": "La météo annonce qu'il ", "after": " sur toute la région demain.", "ans": ["pleuvra"], "rule": "Verbe impersonnel « pleuvoir » au futur simple : radical « pleuvr- » + -a → il pleuvra."},
  {"id": "cj135", "lvl": 2, "tense": "Imparfait", "verb": "rire", "before": "Quand nous étions au lycée, nous ", "after": " pour un rien !", "ans": ["riions"], "rule": "Imparfait de « rire » : radical « ri- » + terminaison -ions → nous riions (avec deux « i » consécutifs)."},
  {"id": "cj136", "lvl": 2, "tense": "Imparfait", "verb": "étudier", "before": "L'année dernière, vous ", "after": " le français trois fois par semaine.", "ans": ["étudiiez"], "rule": "Verbes en -ier à l'imparfait : radical « étudi- » + terminaison -iez → vous étudiiez (avec deux « i »)."},
  {"id": "cj137", "lvl": 2, "tense": "Passé composé", "verb": "offrir", "before": "Pour son anniversaire, ses amis lui ", "after": " un beau voyage.", "ans": ["ont offert"], "rule": "Verbe « offrir » (comme ouvrir, couvrir, souffrir) : participe passé en -ert (« offert ») → ils lui ont offert."},
  {"id": "cj138", "lvl": 2, "tense": "Passé composé", "verb": "naître", "before": "Mon grand-père ", "after": " dans un petit village en Bretagne.", "ans": ["est né"], "rule": "Le verbe « naître » utilise l'auxiliaire « être » et a un participe passé irrégulier (« né ») → il est né."},
  {"id": "cj139", "lvl": 2, "tense": "Passé composé", "verb": "vivre", "before": "Nous ", "after": " à Montréal pendant trois ans.", "ans": ["avons vécu"], "rule": "Verbe « vivre » : participe passé irrégulier « vécu » avec l'auxiliaire « avoir » → nous avons vécu."},
  {"id": "cj140", "lvl": 3, "tense": "Conditionnel passé", "verb": "venir", "before": "Si tu m'avais prévenu, je ", "after": " te chercher à l'aéroport.", "ans": ["serais venu", "serais venue"], "rule": "Conditionnel passé = auxiliaire (être/avoir) au conditionnel présent + participe passé : je serais venu(e). Exprime un regret ou un irréel du passé."},
  {"id": "cj141", "lvl": 3, "tense": "Conditionnel passé", "verb": "pouvoir", "before": "Avec un peu plus de préparation, nous ", "after": " gagner ce match.", "ans": ["aurions pu"], "rule": "Conditionnel passé de « pouvoir » : « nous aurions » + participe passé invariable « pu » → nous aurions pu."},
  {"id": "cj142", "lvl": 3, "tense": "Conditionnel passé", "verb": "devoir", "before": "Tu ", "after": " me dire que tu avais changé de numéro !", "ans": ["aurais dû"], "rule": "Conditionnel passé de « devoir » : « tu aurais » + participe passé « dû » (avec accent circonflexe au masculin singulier pour le distinguer de l'article « du »)."},
  {"id": "cj143", "lvl": 3, "tense": "Conditionnel passé", "verb": "faire", "before": "À leur place, qu'est-ce que vous ", "after": " dans cette situation ?", "ans": ["auriez fait"], "rule": "Conditionnel passé de « faire » : auxiliaire « avoir » au conditionnel présent (vous auriez) + participe passé « fait » → vous auriez fait."},
  {"id": "cj144", "lvl": 3, "tense": "Conditionnel passé", "verb": "savoir", "before": "Si j'", "after": " que le musée était fermé le mardi, j'y serais allé lundi.", "ans": ["avais su"], "rule": "Attention au piège : après « si », on n'emploie jamais le conditionnel, mais le plus-que-parfait → si j'avais su."},
  {"id": "cj145", "lvl": 3, "tense": "Conditionnel passé", "verb": "partir", "before": "Sans cet imprévu, elles ", "after": " dès l'aube.", "ans": ["seraient parties"], "rule": "Conditionnel passé avec « être » : accord au féminin pluriel (-ies) avec « elles » → seraient parties."},
  {"id": "cj146", "lvl": 3, "tense": "Futur antérieur", "verb": "finir", "before": "Dès que tu ", "after": " de lire ce livre, prête-le-moi !", "ans": ["auras fini"], "rule": "Futur antérieur (antériorité dans le futur, après « dès que / quand ») = auxiliaire au futur simple + participe passé → tu auras fini."},
  {"id": "cj147", "lvl": 3, "tense": "Futur antérieur", "verb": "arriver", "before": "Appelle-moi aussitôt que vous ", "after": " à l'hôtel.", "ans": ["serez arrivés", "serez arrivées"], "rule": "Futur antérieur avec « être » : « vous serez » + participe passé accordé « arrivés » (ou « arrivées »)."},
  {"id": "cj148", "lvl": 3, "tense": "Futur antérieur", "verb": "partir", "before": "Quand il arrivera, ses collègues ", "after": " déjà depuis longtemps.", "ans": ["seront partis"], "rule": "Futur antérieur avec « être » : accord masculin pluriel avec « ses collègues » → seront partis."},
  {"id": "cj149", "lvl": 3, "tense": "Futur antérieur", "verb": "prendre", "before": "Nous déciderons quoi faire une fois que nous ", "after": " connaissance du dossier.", "ans": ["aurons pris"], "rule": "Futur antérieur après « une fois que » : « nous aurons » + participe passé « pris »."},
  {"id": "cj150", "lvl": 3, "tense": "Futur antérieur", "verb": "comprendre", "before": "Avec le temps, il ", "after": " que cette décision était la meilleure.", "ans": ["aura compris"], "rule": "Futur antérieur de bilan/supposition : « il aura » + participe passé « compris »."},
  {"id": "cj151", "lvl": 3, "tense": "Subjonctif passé", "verb": "faire", "before": "Je suis désolé que tu ", "after": " tout ce trajet pour rien.", "ans": ["aies fait"], "rule": "Subjonctif passé (action antérieure au verbe principal) = auxiliaire au subjonctif présent + participe passé → que tu aies fait."},
  {"id": "cj152", "lvl": 3, "tense": "Subjonctif passé", "verb": "partir", "before": "Je doute qu'ils ", "after": " sans nous dire au revoir.", "ans": ["soient partis"], "rule": "Subjonctif passé avec « être » : « qu'ils soient » + participe passé accordé « partis »."},
  {"id": "cj153", "lvl": 3, "tense": "Subjonctif passé", "verb": "recevoir", "before": "Bien qu'elle ", "after": " notre invitation, elle n'a pas encore répondu.", "ans": ["ait reçu"], "rule": "Subjonctif passé de « recevoir » : « qu'elle ait » + participe passé « reçu » (avec cédille)."},
  {"id": "cj154", "lvl": 3, "tense": "Subjonctif passé", "verb": "se tromper", "before": "Il est possible que nous ", "after": " d'adresse.", "ans": ["nous soyons trompés", "nous soyons trompées"], "rule": "Subjonctif passé d'un verbe pronominal : « que nous nous soyons trompés » (ou « trompées »)."},
  {"id": "cj155", "lvl": 3, "tense": "Subjonctif passé", "verb": "pouvoir", "before": "Je suis heureux que vous ", "after": " vous libérer pour venir.", "ans": ["ayez pu"], "rule": "Subjonctif passé de « pouvoir » : « que vous ayez » + participe passé « pu »."},
  {"id": "cj156", "lvl": 3, "tense": "Subjonctif présent", "verb": "valoir", "before": "Il faudrait que ce projet ", "after": " vraiment l'investissement.", "ans": ["vaille"], "rule": "Subjonctif irrégulier de « valoir » : que je vaille, que tu vailles, qu'il vaille, que nous valions, que vous valiez, qu'ils vaillent."},
  {"id": "cj157", "lvl": 3, "tense": "Subjonctif présent", "verb": "vouloir", "before": "Je doute qu'il ", "after": " accepter ce compromis.", "ans": ["veuille"], "rule": "Subjonctif irrégulier de « vouloir » : radical « veuill- » au singulier/3e plur. → qu'il veuille (et « voul- » à nous/vous : que nous voulions)."},
  {"id": "cj158", "lvl": 3, "tense": "Subjonctif présent", "verb": "pleuvoir", "before": "J'ai peur qu'il ", "after": " pendant toute la cérémonie.", "ans": ["pleuve"], "rule": "Subjonctif du verbe impersonnel « pleuvoir » : radical « pleuv- » + -e → qu'il pleuve."},
  {"id": "cj159", "lvl": 3, "tense": "Subjonctif présent", "verb": "falloir", "before": "Je ne crois pas qu'il ", "after": " réserver trois mois à l'avance.", "ans": ["faille"], "rule": "Subjonctif irrégulier de « falloir » : qu'il faille."},
  {"id": "cj160", "lvl": 3, "tense": "Subjonctif présent", "verb": "craindre", "before": "Avant que vous ne ", "after": " le pire, laissez-moi vous expliquer.", "ans": ["craigniez"], "rule": "Subjonctif de « craindre » : radical « craign- » + -iez → que vous craigniez."},
  {"id": "cj161", "lvl": 3, "tense": "Subjonctif présent", "verb": "mourir", "before": "Arrose ces fleurs avant qu'elles ne ", "after": " de soif.", "ans": ["meurent"], "rule": "Subjonctif de « mourir » : radical de « ils meur-ent » + -ent → qu'elles meurent (et « mour- » à nous/vous : que nous mourions)."},
  {"id": "cj162", "lvl": 3, "tense": "Subjonctif présent", "verb": "acquérir", "before": "Il est indispensable que tu ", "after": " de l'expérience sur le terrain.", "ans": ["acquières"], "rule": "Subjonctif de « acquérir » : radical « acquièr- » devant terminaison muette → que tu acquières."},
  {"id": "cj163", "lvl": 3, "tense": "Subjonctif présent", "verb": "fuir", "before": "Il faut éviter que les talents ", "after": " vers l'étranger.", "ans": ["fuient"], "rule": "Subjonctif de « fuir » : radical « fui- » + -ent → qu'ils fuient."},
  {"id": "cj164", "lvl": 3, "tense": "Subjonctif présent", "verb": "plaire", "before": "Je cherche un cadeau qui lui ", "after": " vraiment.", "ans": ["plaise"], "rule": "Subjonctif de « plaire » (et « taire ») : radical « plais- » + -e → qu'il plaise (sans accent circonflexe, contrairement à « il plaît » à l'indicatif)."},
  {"id": "cj165", "lvl": 3, "tense": "Subjonctif présent", "verb": "résoudre", "before": "Il est urgent que nous ", "after": " ce problème technique.", "ans": ["résolvions"], "rule": "Subjonctif de « résoudre » : radical « résolv- » + -ions → que nous résolvions."},
  {"id": "cj166", "lvl": 3, "tense": "Subjonctif présent", "verb": "convaincre", "before": "J'ai du mal à croire qu'il ", "after": " tout le jury.", "ans": ["convainque"], "rule": "Subjonctif de « convaincre » (et « vaincre ») : le « c » final du radical devient « qu » devant une voyelle → qu'il convainque."},
  {"id": "cj167", "lvl": 3, "tense": "Présent", "verb": "acquérir", "before": "En pratiquant chaque jour, vous ", "after": " de solides réflexes.", "ans": ["acquérez"], "rule": "Verbe « acquérir » au présent : j'acquiers, tu acquiers, il acquiert, nous acquérons, vous acquérez, ils acquièrent."},
  {"id": "cj168", "lvl": 3, "tense": "Présent", "verb": "vaincre", "before": "Avec de la persévérance, on ", "after": " tous les obstacles.", "ans": ["vainc"], "rule": "Verbe « vaincre » (et « convaincre ») au présent : je vaincs, tu vaincs, il/on vainc (pas de -t après le c à la 3e pers. du singulier !)."},
  {"id": "cj169", "lvl": 3, "tense": "Présent", "verb": "haïr", "before": "Je ", "after": " les retards sans prévenir.", "ans": ["hais"], "rule": "Verbe « haïr » au présent : le tréma disparaît aux trois personnes du singulier (je hais, tu hais, il hait), puis revient au pluriel (nous haïssons)."},
  {"id": "cj170", "lvl": 3, "tense": "Présent", "verb": "cueillir", "before": "En automne, nous ", "after": " des champignons dans les bois.", "ans": ["cueillons"], "rule": "Le verbe « cueillir » (comme ouvrir, offrir, souffrir) se conjugue comme un verbe du 1er groupe au présent : je cueille, tu cueilles, nous cueillons."},
  {"id": "cj171", "lvl": 3, "tense": "Futur simple", "verb": "cueillir", "before": "Demain matin, elles ", "after": " des fraises dans le jardin.", "ans": ["cueilleront"], "rule": "Particularité de « cueillir » au futur simple : il prend un « e » comme les verbes en -er (radical « cueiller- ») → elles cueilleront."},
  {"id": "cj172", "lvl": 3, "tense": "Passé composé", "verb": "dissoudre", "before": "Le parlement ", "after": " l'assemblée la semaine dernière.", "ans": ["a dissous"], "rule": "Participe passé irrégulier de « dissoudre » (et « absoudre ») : « dissous » au masculin (et « dissoute » au féminin) → a dissous."},
  {"id": "cj173", "lvl": 3, "tense": "Passé composé", "verb": "suffire", "before": "Deux heures ", "after": " pour terminer l'installation.", "ans": ["ont suffi"], "rule": "Verbe « suffire » : participe passé en -i sans -t final (« suffi ») → ont suffi."},
  {"id": "cj174", "lvl": 3, "tense": "Passé composé", "verb": "nuire", "before": "Ces rumeurs ", "after": " à la réputation de l'entreprise.", "ans": ["ont nui"], "rule": "Attention : contrairement à « conduire » (conduit), « nuire » et « luire » ont un participe passé invariable sans -t (« nui », « lui ») → ont nui."},
  {"id": "cj175", "lvl": 3, "tense": "Passé composé", "verb": "croître", "before": "La population de cette ville ", "after": " rapidement ces dernières années.", "ans": ["a crû"], "rule": "Participe passé de « croître » : « crû » avec accent circonflexe au masculin singulier pour le distinguer de « cru » (verbe croire) → a crû."},
  {"id": "cj176", "lvl": 3, "tense": "Passé composé", "verb": "émouvoir", "before": "Son discours ", "after": " toute l'assemblée aux larmes.", "ans": ["a ému"], "rule": "Participe passé de « émouvoir » (et « mouvoir ») : « ému » (sans accent circonflexe, contrairement à « mû ») → a ému."},
  {"id": "cj177", "lvl": 3, "tense": "Passé composé", "verb": "plaire", "before": "Ce spectacle leur ", "after": " énormément.", "ans": ["a plu"], "rule": "Le participe passé de « plaire » est « plu » et reste toujours invariable avec « leur » (COI) → leur a plu."},
  {"id": "cj178", "lvl": 3, "tense": "Passé composé", "verb": "se taire", "before": "Dès que le rideau s'est levé, les spectateurs ", "after": ".", "ans": ["se sont tus"], "rule": "Verbe pronominal « se taire » au passé composé : participe passé « tu » accordé avec le sujet masculin pluriel → se sont tus."},
  {"id": "cj179", "lvl": 3, "tense": "Passé composé", "verb": "se rendre compte", "before": "Elles ", "after": " de leur erreur un peu tard.", "ans": ["se sont rendu compte"], "rule": "Locution « se rendre compte » : « compte » est COD placé après le verbe, donc « rendu » reste toujours invariable → elles se sont rendu compte."},
  {"id": "cj180", "lvl": 3, "tense": "Passé composé", "verb": "se parler", "before": "Pendant des années, ils ne ", "after": " plus.", "ans": ["se sont parlé"], "rule": "Verbe réciproque « se parler » (parler à quelqu'un = COI) : « se » est COI, donc le participe passé reste invariable → ils se sont parlé."},
  {"id": "cj181", "lvl": 3, "tense": "Passé composé", "verb": "se téléphoner", "before": "Hier soir, Marie et Sophie ", "after": " pendant une heure.", "ans": ["se sont téléphoné"], "rule": "« Téléphoner à quelqu'un » : le pronom « se » est COI, donc « téléphoné » ne s'accorde pas → se sont téléphoné."},
  {"id": "cj182", "lvl": 3, "tense": "Passé simple", "verb": "être", "before": "Ce jour-là, il ", "after": " le premier à franchir la ligne d'arrivée.", "ans": ["fut"], "rule": "Passé simple de « être » : je fus, tu fus, il/elle fut (sans accent circonflexe, contrairement à l'imparfait du subjonctif « qu'il fût »)."},
  {"id": "cj183", "lvl": 3, "tense": "Passé simple", "verb": "avoir", "before": "Lorsqu'elle apprit la nouvelle, elle ", "after": " un sourire radieux.", "ans": ["eut"], "rule": "Passé simple de « avoir » : j'eus, tu eus, il/elle eut, nous eûmes, vous eûtes, ils/elles eurent."},
  {"id": "cj184", "lvl": 3, "tense": "Passé simple", "verb": "faire", "before": "Les explorateurs ", "after": " une découverte extraordinaire dans la grotte.", "ans": ["firent"], "rule": "Passé simple de « faire » : je fis, tu fis, il fit, nous fîmes, vous fîtes, ils firent."},
  {"id": "cj185", "lvl": 3, "tense": "Passé simple", "verb": "venir", "before": "Un beau matin, un étranger ", "after": " frapper à la porte du château.", "ans": ["vint"], "rule": "Passé simple de « venir » (et « tenir ») : je vins, tu vins, il vint, nous vînmes, vous vîntes, ils vinrent."},
  {"id": "cj186", "lvl": 3, "tense": "Passé simple", "verb": "prendre", "before": "Sans hésiter, il ", "after": " son manteau et sortit dans la nuit.", "ans": ["prit"], "rule": "Passé simple de « prendre » : je pris, tu pris, il prit, nous prîmes, vous prîtes, ils prirent."},
  {"id": "cj187", "lvl": 3, "tense": "Passé simple", "verb": "pouvoir", "before": "Malgré tous leurs efforts, ils ne ", "after": " ouvrir la porte.", "ans": ["purent"], "rule": "Passé simple de « pouvoir » : je pus, tu pus, il put, nous pûmes, vous pûtes, ils purent."},
  {"id": "cj188", "lvl": 3, "tense": "Passé simple", "verb": "voir", "before": "En levant les yeux, nous ", "after": " un aigle planer au-dessus des sommets.", "ans": ["vîmes"], "rule": "Passé simple de « voir » : je vis, tu vis, il vit, nous vîmes (avec accent circonflexe), vous vîtes, ils virent."},
  {"id": "cj189", "lvl": 3, "tense": "Passé simple", "verb": "savoir", "before": "Dès son premier regard, elle ", "after": " qu'elle pouvait lui faire confiance.", "ans": ["sut"], "rule": "Passé simple de « savoir » : je sus, tu sus, il/elle sut, nous sûmes, vous sûtes, ils surent."},
  {"id": "cj190", "lvl": 3, "tense": "Passé simple", "verb": "aller", "before": "Ils ", "after": " jusqu'au bout du chemin sans jamais se retourner.", "ans": ["allèrent"], "rule": "Passé simple des verbes en -er : -ai, -as, -a, -âmes, -âtes, -èrent → ils allèrent."},
  {"id": "cj191", "lvl": 3, "tense": "Passé simple", "verb": "naître", "before": "Victor Hugo ", "after": " à Besançon en 1802.", "ans": ["naquit"], "rule": "Passé simple irrégulier de « naître » : je naquis, tu naquis, il/elle naquit, nous naquîmes, vous naquîtes, ils naquirent."},
  {"id": "cj192", "lvl": 3, "tense": "Gérondif", "verb": "faire", "before": "C'est en ", "after": " des erreurs que l'on apprend le mieux.", "ans": ["faisant"], "rule": "Gérondif = « en » + participe présent (radical de « nous fais-ons » + -ant) → en faisant (prononcé /fəzɑ̃/)."},
  {"id": "cj193", "lvl": 3, "tense": "Gérondif", "verb": "savoir", "before": "Il est parti en ", "after": " pertinemment qu'il allait être en retard.", "ans": ["sachant"], "rule": "Participe présent irrégulier de « savoir » : « sachant » (et non *savant, qui est un adjectif/nom) → en sachant."},
  {"id": "cj194", "lvl": 3, "tense": "Participe présent", "verb": "avoir", "before": "N'", "after": " plus de nouvelles d'elle, je lui ai envoyé un message.", "ans": ["ayant"], "rule": "Participe présent irrégulier de « avoir » : « ayant » (sans -e- après le y)."},
  {"id": "cj195", "lvl": 3, "tense": "Participe présent", "verb": "être", "before": "Les conditions météo ", "after": " favorables, le bateau a pris la mer.", "ans": ["étant"], "rule": "Participe présent irrégulier de « être » : « étant » (toujours invariable lorsqu'il est forme verbale)."},
  {"id": "cj196", "lvl": 3, "tense": "Futur simple", "verb": "valoir", "before": "Avec cette rénovation, la maison ", "after": " beaucoup plus cher.", "ans": ["vaudra"], "rule": "Futur simple irrégulier de « valoir » : radical « vaudr- » + -a → elle vaudra."},
  {"id": "cj197", "lvl": 3, "tense": "Conditionnel présent", "verb": "falloir", "before": "Il ", "after": " que nous fassions le point avant la fin du mois.", "ans": ["faudrait"], "rule": "Conditionnel présent de « falloir » : radical « faudr- » + -ait → il faudrait (suivi du subjonctif)."},
  {"id": "cj198", "lvl": 3, "tense": "Conditionnel présent", "verb": "courir", "before": "À sa place, je ", "after": " immédiatement rattraper le train !", "ans": ["courrais"], "rule": "Conditionnel présent de « courir » : radical du futur (« courr- ») + -ais → je courrais (avec deux « r »)."},
  {"id": "cj199", "lvl": 3, "tense": "Conditionnel passé", "verb": "mourir", "before": "Sans l'intervention rapide des secours, le randonneur ", "after": " de froid.", "ans": ["serait mort"], "rule": "Conditionnel passé de « mourir » (auxiliaire « être », participe passé irrégulier « mort ») → serait mort."},
  {"id": "cj200", "lvl": 3, "tense": "Plus-que-parfait", "verb": "s'apercevoir", "before": "Personne ne ", "after": " que le tableau avait été déplacé.", "ans": ["s'était aperçu"], "rule": "« S'apercevoir de quelque chose » : le pronom « s' » est COD (construction pronominale lexicalisée), accord avec le sujet « personne » (masc. sing.) → s'était aperçu."},
  {"id": "cj201", "lvl": 3, "tense": "Subjonctif présent", "verb": "prendre", "before": "Bien qu'ils ", "after": " le train tous les jours, ils lisent rarement.", "ans": ["prennent"], "rule": "Subjonctif de « prendre » à la 3e pers. du pluriel : radical « prenn- » (deux n) + -ent → qu'ils prennent."},
  {"id": "cj202", "lvl": 3, "tense": "Subjonctif présent", "verb": "envoyer", "before": "Il est préférable que vous ", "after": " le dossier dès ce matin.", "ans": ["envoyiez"], "rule": "Subjonctif de « envoyer » avec « vous » : radical « envoy- » + -iez → que vous envoyiez (avec -yi-)."},
  {"id": "cj203", "lvl": 3, "tense": "Impératif présent", "verb": "s'asseoir", "before": "Entrez donc et ", "after": "-vous confortablement !", "ans": ["asseyez", "assoyez"], "rule": "Impératif présent de « s'asseoir » : « asseyez-vous » (forme courante) ou « assoyez-vous »."},
  {"id": "cj204", "lvl": 3, "tense": "Impératif présent", "verb": "vouloir", "before": "", "after": " agréer, Madame, l'expression de mes salutations distinguées.", "ans": ["Veuillez"], "rule": "Impératif de politesse de « vouloir » : « veuillez » (utilisé dans les formules de politesse et les consignes)."},
  {"id": "cj205", "lvl": 3, "tense": "Futur antérieur", "verb": "se souvenir", "before": "Dans dix ans, nous ", "after": " encore de ce voyage incroyable.", "ans": ["nous serons souvenus", "nous serons souvenues"], "rule": "Futur antérieur d'un verbe pronominal : auxiliaire « être » au futur + participe passé accordé → nous nous serons souvenus(es)."},
  {"id": "cj206", "lvl": 3, "tense": "Conditionnel passé", "verb": "falloir", "before": "Il ", "after": " partir une heure plus tôt pour éviter les bouchons.", "ans": ["aurait fallu"], "rule": "Conditionnel passé de « falloir » : « il aurait » + participe passé « fallu » → il aurait fallu."},
  {"id": "cj207", "lvl": 3, "tense": "Subjonctif passé", "verb": "aller", "before": "Je suis étonné qu'elle ", "after": " là-bas toute seule.", "ans": ["soit allée"], "rule": "Subjonctif passé de « aller » : auxiliaire « être » au subjonctif (« soit ») + participe passé accordé au féminin (« allée ») → qu'elle soit allée."},
  {"id": "cj208", "lvl": 3, "tense": "Passé simple", "verb": "écrire", "before": "C'est dans cette maison qu'il ", "after": " ses plus célèbres poèmes.", "ans": ["écrivit"], "rule": "Passé simple de « écrire » : j'écrivis, tu écrivis, il écrivit, nous écrivîmes, vous écrivîtes, ils écrivirent."},
  {"id": "cj209", "lvl": 3, "tense": "Présent", "verb": "moudre", "before": "Chaque matin, ce café ", "after": " ses propres grains sur place.", "ans": ["moud"], "rule": "Verbe « moudre » au présent : je mouds, tu mouds, il/elle moud (le -d du radical suffit, pas de -t final), nous moulons, vous moulez, ils moulent."},
  {"id": "cj210", "lvl": 2, "tense": "Conditionnel présent", "verb": "prendre", "before": "À votre place, je ", "after": " le premier train du matin pour éviter la foule.", "ans": ["prendrais"], "rule": "Conditionnel présent de « prendre » : radical du futur (« prendr- ») + terminaisons de l'imparfait (-ais) → je prendrais."},
  {"id": "cj211", "lvl": 1, "tense": "Présent", "verb": "travailler", "before": "Mon frère ", "after": " dans une banque à Lyon.", "ans": ["travaille"], "rule": "Présent du 1er groupe (-er) : avec « il/elle » (mon frère), on ajoute -e au radical « travaill- »."},
  {"id": "cj212", "lvl": 1, "tense": "Présent", "verb": "aimer", "before": "Nous ", "after": " beaucoup nous promener au bord du lac.", "ans": ["aimons"], "rule": "Présent du 1er groupe (-er) : radical « aim- » + -ons avec « nous »."},
  {"id": "cj213", "lvl": 1, "tense": "Présent", "verb": "écouter", "before": "Tu ", "after": " toujours de la musique en cuisinant.", "ans": ["écoutes"], "rule": "Présent du 1er groupe (-er) : radical « écout- » + -es avec « tu »."},
  {"id": "cj214", "lvl": 1, "tense": "Présent", "verb": "regarder", "before": "Les enfants ", "after": " les dessins animés le mercredi matin.", "ans": ["regardent"], "rule": "Présent du 1er groupe (-er) : radical « regard- » + -ent avec « ils/elles »."},
  {"id": "cj215", "lvl": 1, "tense": "Présent", "verb": "chercher", "before": "Je ", "after": " mes lunettes partout dans le salon.", "ans": ["cherche"], "rule": "Présent du 1er groupe (-er) : radical « cherch- » + -e avec « je »."},
  {"id": "cj216", "lvl": 1, "tense": "Présent", "verb": "donner", "before": "Vous ", "after": " souvent de très bons conseils.", "ans": ["donnez"], "rule": "Présent du 1er groupe (-er) : radical « donn- » + -ez avec « vous »."},
  {"id": "cj217", "lvl": 1, "tense": "Présent", "verb": "arriver", "before": "L'avion ", "after": " à Taipei à dix-neuf heures.", "ans": ["arrive"], "rule": "Présent du 1er groupe (-er) : radical « arriv- » + -e avec « il/elle »."},
  {"id": "cj218", "lvl": 1, "tense": "Présent", "verb": "rester", "before": "Ce soir, nous ", "after": " à la maison pour lire.", "ans": ["restons"], "rule": "Présent du 1er groupe (-er) : radical « rest- » + -ons avec « nous »."},
  {"id": "cj219", "lvl": 1, "tense": "Présent", "verb": "trouver", "before": "Est-ce que tu ", "after": " cet exercice facile ?", "ans": ["trouves"], "rule": "Présent du 1er groupe (-er) : radical « trouv- » + -es avec « tu »."},
  {"id": "cj220", "lvl": 1, "tense": "Présent", "verb": "porter", "before": "Elle ", "after": " une jolie écharpe rouge aujourd'hui.", "ans": ["porte"], "rule": "Présent du 1er groupe (-er) : radical « port- » + -e avec « elle »."},
  {"id": "cj221", "lvl": 1, "tense": "Présent", "verb": "réussir", "before": "Tu ", "after": " toujours tes gâteaux au chocolat !", "ans": ["réussis"], "rule": "Présent du 2e groupe (-ir) : radical « réuss- » + -is avec « tu »."},
  {"id": "cj222", "lvl": 1, "tense": "Présent", "verb": "remplir", "before": "Nous ", "after": " la carafe d'eau fraîche avant le repas.", "ans": ["remplissons"], "rule": "Présent du 2e groupe (-ir) : radical allongé « rempliss- » + -ons avec « nous »."},
  {"id": "cj223", "lvl": 1, "tense": "Présent", "verb": "grandir", "before": "Comme ton petit neveu ", "after": " vite !", "ans": ["grandit"], "rule": "Présent du 2e groupe (-ir) : radical « grand- » + -it avec « il/elle »."},
  {"id": "cj224", "lvl": 1, "tense": "Présent", "verb": "rougir", "before": "Dès qu'on lui fait un compliment, elle ", "after": ".", "ans": ["rougit"], "rule": "Présent du 2e groupe (-ir) : radical « roug- » + -it avec « elle »."},
  {"id": "cj225", "lvl": 1, "tense": "Présent", "verb": "obéir", "before": "Les chiens ", "after": " immédiatement à leur maître.", "ans": ["obéissent"], "rule": "Présent du 2e groupe (-ir) : radical allongé « obéiss- » + -ent avec « ils »."},
  {"id": "cj226", "lvl": 1, "tense": "Présent", "verb": "attendre", "before": "J'", "after": " le bus depuis dix minutes.", "ans": ["attends"], "rule": "Présent des verbes en -dre (attendre, entendre, vendre, répondre) : je -ds, tu -ds, il -d (sans -t) → j'attends."},
  {"id": "cj227", "lvl": 1, "tense": "Présent", "verb": "répondre", "before": "Pourquoi est-ce qu'il ne ", "after": " pas au téléphone ?", "ans": ["répond"], "rule": "Présent des verbes en -dre : à la 3e pers. du singulier, le -d final suffit (pas de -t) → il répond."},
  {"id": "cj228", "lvl": 1, "tense": "Présent", "verb": "vendre", "before": "Ce boulanger ", "after": " les meilleures baguettes du quartier.", "ans": ["vend"], "rule": "Présent de « vendre » : je vends, tu vends, il/elle vend (sans -t final)."},
  {"id": "cj229", "lvl": 1, "tense": "Présent", "verb": "entendre", "before": "Est-ce que vous ", "after": " les oiseaux chanter dehors ?", "ans": ["entendez"], "rule": "Présent de « entendre » : radical « entend- » + -ez → vous entendez."},
  {"id": "cj230", "lvl": 1, "tense": "Présent", "verb": "perdre", "before": "Nous ", "after": " souvent nos clés dans ce grand sac.", "ans": ["perdons"], "rule": "Présent de « perdre » : radical « perd- » + -ons → nous perdons."},
  {"id": "cj231", "lvl": 1, "tense": "Présent", "verb": "mettre", "before": "En hiver, je ", "after": " toujours un gros manteau.", "ans": ["mets"], "rule": "Présent de « mettre » : je mets, tu mets, il met (un seul t au singulier), nous mettons, vous mettez, ils mettent."},
  {"id": "cj232", "lvl": 1, "tense": "Présent", "verb": "sortir", "before": "Le vendredi soir, mes amis ", "after": " au cinéma.", "ans": ["sortent"], "rule": "Présent de « sortir » (3e groupe) : je sors, tu sors, il sort, nous sortons, vous sortez, ils sortent."},
  {"id": "cj233", "lvl": 1, "tense": "Présent", "verb": "servir", "before": "Ce restaurant ", "after": " des plats traditionnels faits maison.", "ans": ["sert"], "rule": "Présent de « servir » : je sers, tu sers, il/elle sert, nous servons, vous servez, ils servent."},
  {"id": "cj234", "lvl": 1, "tense": "Présent", "verb": "ouvrir", "before": "La bibliothèque ", "after": " ses portes à neuf heures.", "ans": ["ouvre"], "rule": "Présent de « ouvrir » (comme offrir, couvrir, souffrir) : terminaisons du 1er groupe (-e, -es, -e, -ons, -ez, -ent) → elle ouvre."},
  {"id": "cj235", "lvl": 1, "tense": "Présent", "verb": "offrir", "before": "Nous ", "after": " des fleurs à notre mère pour sa fête.", "ans": ["offrons"], "rule": "Présent de « offrir » : se conjugue comme un verbe en -er → nous offrons."},
  {"id": "cj236", "lvl": 1, "tense": "Présent", "verb": "connaître", "before": "Est-ce que tu ", "after": " un bon restaurant japonais ici ?", "ans": ["connais"], "rule": "Présent de « connaître » : je connais, tu connais, il connaît (avec accent circonflexe devant t), nous connaissons, vous connaissez, ils connaissent."},
  {"id": "cj237", "lvl": 1, "tense": "Présent", "verb": "croire", "before": "Je ", "after": " que le train va avoir un peu de retard.", "ans": ["crois"], "rule": "Présent de « croire » : je crois, tu crois, il croit, nous croyons, vous croyez, ils croient."},
  {"id": "cj238", "lvl": 1, "tense": "Présent", "verb": "venir", "before": "D'où ", "after": "-vous exactement ?", "ans": ["venez"], "rule": "Présent de « venir » : je viens, tu viens, il vient, nous venons, vous venez, ils viennent."},
  {"id": "cj239", "lvl": 1, "tense": "Présent", "verb": "tenir", "before": "Elle ", "after": " un bouquet de tulipes à la main.", "ans": ["tient"], "rule": "Présent de « tenir » (comme venir) : je tiens, tu tiens, il/elle tient, nous tenons, vous tenez, ils tiennent."},
  {"id": "cj240", "lvl": 1, "tense": "Présent", "verb": "pouvoir", "before": "Les visiteurs ", "after": " prendre des photos sans flash.", "ans": ["peuvent"], "rule": "Présent de « pouvoir » : je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent."},
  {"id": "cj241", "lvl": 1, "tense": "Passé composé", "verb": "acheter", "before": "Hier, nous ", "after": " des fruits frais au marché.", "ans": ["avons acheté"], "rule": "Passé composé avec « avoir » : nous avons + participe passé « acheté » (pas d'accord avec le sujet)."},
  {"id": "cj242", "lvl": 1, "tense": "Passé composé", "verb": "parler", "before": "J'", "after": " avec le directeur pendant vingt minutes.", "ans": ["ai parlé"], "rule": "Passé composé avec « avoir » : j'ai + participe passé « parlé »."},
  {"id": "cj243", "lvl": 1, "tense": "Passé composé", "verb": "visiter", "before": "L'été dernier, ils ", "after": " trois musées à Paris.", "ans": ["ont visité"], "rule": "Passé composé avec « avoir » : ils ont + participe passé « visité »."},
  {"id": "cj244", "lvl": 1, "tense": "Passé composé", "verb": "travailler", "before": "Tu ", "after": " très tard au bureau hier soir.", "ans": ["as travaillé"], "rule": "Passé composé avec « avoir » : tu as + participe passé « travaillé »."},
  {"id": "cj245", "lvl": 1, "tense": "Passé composé", "verb": "oublier", "before": "Oh non, j'", "after": " mon parapluie dans le métro !", "ans": ["ai oublié"], "rule": "Passé composé avec « avoir » : j'ai + participe passé « oublié »."},
  {"id": "cj246", "lvl": 1, "tense": "Passé composé", "verb": "choisir", "before": "Vous ", "after": " un très beau cadeau pour son mariage.", "ans": ["avez choisi"], "rule": "Passé composé du 2e groupe (-ir) : vous avez + participe passé en -i (« choisi »)."},
  {"id": "cj247", "lvl": 1, "tense": "Passé composé", "verb": "réussir", "before": "Félicitations, tu ", "after": " ton examen de conduite !", "ans": ["as réussi"], "rule": "Passé composé de « réussir » : tu as + participe passé « réussi »."},
  {"id": "cj248", "lvl": 1, "tense": "Passé composé", "verb": "dire", "before": "Qu'est-ce qu'elle ", "after": " quand tu lui as annoncé la nouvelle ?", "ans": ["a dit"], "rule": "Verbe irrégulier « dire » : participe passé « dit » → elle a dit."},
  {"id": "cj249", "lvl": 1, "tense": "Passé composé", "verb": "mettre", "before": "J'", "after": " la bouteille d'eau au réfrigérateur.", "ans": ["ai mis"], "rule": "Verbe irrégulier « mettre » : participe passé « mis » → j'ai mis."},
  {"id": "cj250", "lvl": 1, "tense": "Passé composé", "verb": "attendre", "before": "Nous ", "after": " nos amis devant la gare pendant un quart d'heure.", "ans": ["avons attendu"], "rule": "Verbes en -dre : participe passé en -u (« attendu ») → nous avons attendu."},
  {"id": "cj251", "lvl": 1, "tense": "Passé composé", "verb": "répondre", "before": "Il ", "after": " immédiatement à mon message.", "ans": ["a répondu"], "rule": "Verbe « répondre » : participe passé en -u (« répondu ») → il a répondu."},
  {"id": "cj252", "lvl": 1, "tense": "Passé composé", "verb": "perdre", "before": "Est-ce que vous ", "after": " votre billet de train ?", "ans": ["avez perdu"], "rule": "Verbe « perdre » : participe passé en -u (« perdu ») → vous avez perdu."},
  {"id": "cj253", "lvl": 1, "tense": "Passé composé", "verb": "pouvoir", "before": "Heureusement, nous ", "after": " trouver un taxi sous la pluie.", "ans": ["avons pu"], "rule": "Verbe irrégulier « pouvoir » : participe passé « pu » → nous avons pu."},
  {"id": "cj254", "lvl": 1, "tense": "Passé composé", "verb": "vouloir", "before": "Il ", "after": " essayer ce nouveau restaurant.", "ans": ["a voulu"], "rule": "Verbe irrégulier « vouloir » : participe passé « voulu » → il a voulu."},
  {"id": "cj255", "lvl": 1, "tense": "Passé composé", "verb": "devoir", "before": "Hier, j'", "after": " annuler mon rendez-vous chez le dentiste.", "ans": ["ai dû"], "rule": "Verbe « devoir » : participe passé « dû » (avec accent circonflexe au masculin singulier) → j'ai dû."},
  {"id": "cj256", "lvl": 1, "tense": "Passé composé", "verb": "recevoir", "before": "Est-ce que tu ", "after": " mon colis ce matin ?", "ans": ["as reçu"], "rule": "Verbe « recevoir » : participe passé « reçu » (avec cédille) → tu as reçu."},
  {"id": "cj257", "lvl": 1, "tense": "Passé composé", "verb": "entrer", "before": "Le professeur ", "after": " dans la salle de classe à huit heures.", "ans": ["est entré"], "rule": "Verbe de mouvement « entrer » : se conjugue avec l'auxiliaire « être » → il est entré."},
  {"id": "cj258", "lvl": 1, "tense": "Passé composé", "verb": "sortir", "before": "Hier soir, mes sœurs ", "after": " dîner en ville.", "ans": ["sont sorties"], "rule": "Verbe « sortir » (sans COD) : auxiliaire « être » + accord féminin pluriel (-ies) avec « mes sœurs » → sont sorties."},
  {"id": "cj259", "lvl": 1, "tense": "Passé composé", "verb": "monter", "before": "Elle ", "after": " au troisième étage par l'escalier.", "ans": ["est montée"], "rule": "Verbe « monter » (sans COD) : auxiliaire « être » + accord féminin singulier (-ée) → est montée."},
  {"id": "cj260", "lvl": 1, "tense": "Passé composé", "verb": "descendre", "before": "Les voyageurs ", "after": " du train sur le quai numéro 2.", "ans": ["sont descendus"], "rule": "Verbe « descendre » (sans COD) : auxiliaire « être » + accord masculin pluriel (-us) → sont descendus."},
  {"id": "cj261", "lvl": 1, "tense": "Passé composé", "verb": "rentrer", "before": "Nous ", "after": " de vacances dimanche soir.", "ans": ["sommes rentrés", "sommes rentrées"], "rule": "Verbe « rentrer » : auxiliaire « être » + accord pluriel avec « nous » → nous sommes rentrés (ou rentrées)."},
  {"id": "cj262", "lvl": 1, "tense": "Passé composé", "verb": "tomber", "before": "Attention, la petite fille ", "after": " dans le jardin !", "ans": ["est tombée"], "rule": "Verbe « tomber » : auxiliaire « être » + accord féminin singulier (-ée) → est tombée."},
  {"id": "cj263", "lvl": 1, "tense": "Passé composé", "verb": "venir", "before": "Ma tante ", "after": " passer quelques jours chez nous.", "ans": ["est venue"], "rule": "Verbe « venir » : auxiliaire « être » + accord féminin singulier (-ue) → est venue."},
  {"id": "cj264", "lvl": 1, "tense": "Passé composé", "verb": "partir", "before": "Mon collègue ", "after": " en congé pour deux semaines.", "ans": ["est parti"], "rule": "Verbe « partir » : auxiliaire « être » + accord masculin singulier → est parti."},
  {"id": "cj265", "lvl": 1, "tense": "Passé composé", "verb": "passer", "before": "L'année dernière, je ", "after": " par Madrid avant d'aller à Lisbonne.", "ans": ["suis passé", "suis passée"], "rule": "Verbe « passer » (indiquant un déplacement, sans COD) : auxiliaire « être » → je suis passé(e)."},
  {"id": "cj266", "lvl": 1, "tense": "Imparfait", "verb": "aimer", "before": "Quand j'étais petit, j'", "after": " beaucoup les histoires d'aventure.", "ans": ["aimais"], "rule": "Imparfait du 1er groupe : radical « aim- » + -ais avec « je »."},
  {"id": "cj267", "lvl": 1, "tense": "Imparfait", "verb": "regarder", "before": "Tous les soirs, mes grands-parents ", "after": " les informations à 20 heures.", "ans": ["regardaient"], "rule": "Imparfait du 1er groupe : radical « regard- » + -aient avec « ils/elles »."},
  {"id": "cj268", "lvl": 1, "tense": "Imparfait", "verb": "jouer", "before": "En été, nous ", "after": " au ballon sur la plage jusqu'au coucher du soleil.", "ans": ["jouions"], "rule": "Imparfait du 1er groupe : radical « jou- » + -ions avec « nous »."},
  {"id": "cj269", "lvl": 1, "tense": "Imparfait", "verb": "travailler", "before": "À cette époque, tu ", "after": " dans le centre-ville.", "ans": ["travaillais"], "rule": "Imparfait du 1er groupe : radical « travaill- » + -ais avec « tu »."},
  {"id": "cj270", "lvl": 1, "tense": "Imparfait", "verb": "choisir", "before": "Autrefois, vous ", "after": " toujours des livres d'histoire.", "ans": ["choisissiez"], "rule": "Imparfait du 2e groupe : radical de « nous choisiss-ons » + -iez → vous choisissiez."},
  {"id": "cj271", "lvl": 1, "tense": "Imparfait", "verb": "dire", "before": "Ma grand-mère ", "after": " toujours qu'il fallait être patient.", "ans": ["disait"], "rule": "Imparfait de « dire » : radical de « nous dis-ons » + -ait → elle disait."},
  {"id": "cj272", "lvl": 1, "tense": "Imparfait", "verb": "lire", "before": "Le soir, mon père ", "after": " le journal dans son fauteuil.", "ans": ["lisait"], "rule": "Imparfait de « lire » : radical de « nous lis-ons » + -ait → il lisait."},
  {"id": "cj273", "lvl": 1, "tense": "Imparfait", "verb": "écrire", "before": "Avant Internet, les gens ", "after": " beaucoup plus de lettres.", "ans": ["écrivaient"], "rule": "Imparfait de « écrire » : radical de « nous écriv-ons » + -aient → ils écrivaient."},
  {"id": "cj274", "lvl": 1, "tense": "Imparfait", "verb": "boire", "before": "Quand il était enfant, il ne ", "after": " jamais de café.", "ans": ["buvait"], "rule": "Imparfait de « boire » : radical de « nous buv-ons » + -ait → il buvait."},
  {"id": "cj275", "lvl": 1, "tense": "Imparfait", "verb": "dormir", "before": "Le chat ", "after": " toute la journée sur le canapé.", "ans": ["dormait"], "rule": "Imparfait de « dormir » : radical « dorm- » + -ait → il dormait."},
  {"id": "cj276", "lvl": 1, "tense": "Imparfait", "verb": "partir", "before": "Chaque été, nous ", "after": " en camping au bord de la mer.", "ans": ["partions"], "rule": "Imparfait de « partir » : radical « part- » + -ions → nous partions."},
  {"id": "cj277", "lvl": 1, "tense": "Imparfait", "verb": "venir", "before": "Nos voisins ", "after": " souvent prendre le café chez nous.", "ans": ["venaient"], "rule": "Imparfait de « venir » : radical de « nous ven-ons » (un seul n) + -aient → ils venaient."},
  {"id": "cj278", "lvl": 1, "tense": "Imparfait", "verb": "savoir", "before": "Je ne ", "after": " pas que tu parlais aussi espagnol !", "ans": ["savais"], "rule": "Imparfait de « savoir » : radical de « nous sav-ons » + -ais → je savais."},
  {"id": "cj279", "lvl": 1, "tense": "Imparfait", "verb": "devoir", "before": "À l'école primaire, nous ", "after": " apprendre une poésie par semaine.", "ans": ["devions"], "rule": "Imparfait de « devoir » : radical de « nous dev-ons » + -ions → nous devions."},
  {"id": "cj280", "lvl": 1, "tense": "Imparfait", "verb": "mettre", "before": "En hiver, elle ", "after": " toujours des gants en laine.", "ans": ["mettait"], "rule": "Imparfait de « mettre » : radical de « nous mett-ons » (deux t) + -ait → elle mettait."},
  {"id": "cj281", "lvl": 1, "tense": "Imparfait", "verb": "attendre", "before": "Nous ", "after": " l'arrivée du printemps avec impatience.", "ans": ["attendions"], "rule": "Imparfait de « attendre » : radical « attend- » + -ions → nous attendions."},
  {"id": "cj282", "lvl": 1, "tense": "Imparfait", "verb": "connaître", "before": "Tu ", "after": " déjà cette chanson avant aujourd'hui ?", "ans": ["connaissais"], "rule": "Imparfait de « connaître » : radical de « nous connaiss-ons » + -ais → tu connaissais."},
  {"id": "cj283", "lvl": 1, "tense": "Imparfait", "verb": "croire", "before": "Petit, je ", "after": " que la lune me suivait en voiture.", "ans": ["croyais"], "rule": "Imparfait de « croire » : radical de « nous croy-ons » + -ais → je croyais."},
  {"id": "cj284", "lvl": 1, "tense": "Imparfait", "verb": "pleuvoir", "before": "Ce matin-là, il ", "after": " à verse quand je suis sorti.", "ans": ["pleuvait"], "rule": "Imparfait de « pleuvoir » : radical « pleuv- » + -ait → il pleuvait."},
  {"id": "cj285", "lvl": 1, "tense": "Imparfait", "verb": "falloir", "before": "Pour entrer dans ce musée, il ", "after": " réserver un billet en ligne.", "ans": ["fallait"], "rule": "Imparfait de « falloir » : radical « fall- » + -ait → il fallait."},
  {"id": "cj286", "lvl": 1, "tense": "Futur proche", "verb": "commencer", "before": "Installez-vous, le film ", "after": " dans quelques secondes.", "ans": ["va commencer"], "rule": "Futur proche = « aller » au présent + infinitif : le film va commencer."},
  {"id": "cj287", "lvl": 1, "tense": "Futur proche", "verb": "acheter", "before": "Demain, je ", "after": " un nouveau vélo.", "ans": ["vais acheter"], "rule": "Futur proche : « je vais » + infinitif « acheter »."},
  {"id": "cj288", "lvl": 1, "tense": "Futur proche", "verb": "dîner", "before": "Ce soir, tu ", "after": " chez tes parents ?", "ans": ["vas dîner"], "rule": "Futur proche : « tu vas » + infinitif « dîner »."},
  {"id": "cj289", "lvl": 1, "tense": "Futur proche", "verb": "changer", "before": "Nous ", "after": " d'appartement le mois prochain.", "ans": ["allons changer"], "rule": "Futur proche : « nous allons » + infinitif « changer »."},
  {"id": "cj290", "lvl": 1, "tense": "Futur proche", "verb": "avoir", "before": "Faites attention, vous ", "after": " froid sans veste !", "ans": ["allez avoir"], "rule": "Futur proche : « vous allez » + infinitif « avoir »."},
  {"id": "cj291", "lvl": 1, "tense": "Futur proche", "verb": "arriver", "before": "Prépare la table, les invités ", "after": " d'un moment à l'autre.", "ans": ["vont arriver"], "rule": "Futur proche : « ils vont » + infinitif « arriver »."},
  {"id": "cj292", "lvl": 1, "tense": "Futur proche", "verb": "apprendre", "before": "Cette année, j'", "after": " à faire du pain maison.", "ans": ["vais apprendre"], "rule": "Futur proche : « je vais » + infinitif « apprendre »."},
  {"id": "cj293", "lvl": 1, "tense": "Futur proche", "verb": "ouvrir", "before": "Un nouveau café ", "after": " au coin de la rue lundi prochain.", "ans": ["va ouvrir"], "rule": "Futur proche : « il va » + infinitif « ouvrir »."},
  {"id": "cj294", "lvl": 1, "tense": "Futur proche", "verb": "voir", "before": "Ce week-end, nous ", "after": " une pièce de théâtre.", "ans": ["allons voir"], "rule": "Futur proche : « nous allons » + infinitif « voir »."},
  {"id": "cj295", "lvl": 1, "tense": "Futur proche", "verb": "finir", "before": "Ne t'inquiète pas, tu ", "after": " à temps.", "ans": ["vas finir"], "rule": "Futur proche : « tu vas » + infinitif « finir »."},
  {"id": "cj296", "lvl": 1, "tense": "Futur simple", "verb": "voyager", "before": "L'année prochaine, nous ", "after": " en train à travers l'Europe.", "ans": ["voyagerons"], "rule": "Futur simple du 1er groupe : infinitif « voyager » + -ons → nous voyagerons."},
  {"id": "cj297", "lvl": 1, "tense": "Futur simple", "verb": "téléphoner", "before": "Je te ", "after": " dès que j'arriverai à la gare.", "ans": ["téléphonerai"], "rule": "Futur simple du 1er groupe : infinitif « téléphoner » + -ai → je téléphonerai."},
  {"id": "cj298", "lvl": 1, "tense": "Futur simple", "verb": "visiter", "before": "Vous ", "after": " la vieille ville avec un guide.", "ans": ["visiterez"], "rule": "Futur simple du 1er groupe : infinitif « visiter » + -ez → vous visiterez."},
  {"id": "cj299", "lvl": 1, "tense": "Futur simple", "verb": "choisir", "before": "Elle ", "after": " sa robe demain matin.", "ans": ["choisira"], "rule": "Futur simple du 2e groupe : infinitif « choisir » + -a → elle choisira."},
  {"id": "cj300", "lvl": 1, "tense": "Futur simple", "verb": "réussir", "before": "Avec ton travail sérieux, tu ", "after": " sans aucun doute !", "ans": ["réussiras"], "rule": "Futur simple du 2e groupe : infinitif « réussir » + -as → tu réussiras."},
  {"id": "cj301", "lvl": 1, "tense": "Futur simple", "verb": "être", "before": "Nos amis ", "after": " très contents de vous revoir.", "ans": ["seront"], "rule": "Radical irrégulier de « être » au futur simple : « ser- » + -ont → ils seront."},
  {"id": "cj302", "lvl": 1, "tense": "Futur simple", "verb": "avoir", "before": "Tu ", "after": " vingt-cinq ans le mois prochain.", "ans": ["auras"], "rule": "Radical irrégulier de « avoir » au futur simple : « aur- » + -as → tu auras."},
  {"id": "cj303", "lvl": 1, "tense": "Futur simple", "verb": "aller", "before": "J'", "after": " chercher le pain avant le petit-déjeuner.", "ans": ["irai"], "rule": "Radical irrégulier de « aller » au futur simple : « ir- » + -ai → j'irai."},
  {"id": "cj304", "lvl": 1, "tense": "Futur simple", "verb": "faire", "before": "Nous ", "after": " une pause après ce chapitre.", "ans": ["ferons"], "rule": "Radical irrégulier de « faire » au futur simple : « fer- » + -ons → nous ferons."},
  {"id": "cj305", "lvl": 1, "tense": "Futur simple", "verb": "vouloir", "before": "Est-ce que tu ", "after": " bien m'accompagner à la poste ?", "ans": ["voudras"], "rule": "Radical irrégulier de « vouloir » au futur simple : « voudr- » + -as → tu voudras."},
  {"id": "cj306", "lvl": 1, "tense": "Futur simple", "verb": "pouvoir", "before": "Vous ", "after": " récupérer vos billets à l'accueil.", "ans": ["pourrez"], "rule": "Radical irrégulier de « pouvoir » au futur simple : « pourr- » (deux r) + -ez → vous pourrez."},
  {"id": "cj307", "lvl": 1, "tense": "Futur simple", "verb": "dire", "before": "Je lui ", "after": " bonjour de ta part.", "ans": ["dirai"], "rule": "Futur simple des verbes en -re : on enlève le -e final (« dir- ») + -ai → je dirai."},
  {"id": "cj308", "lvl": 1, "tense": "Futur simple", "verb": "lire", "before": "Nous ", "after": " ce roman pendant les vacances.", "ans": ["lirons"], "rule": "Futur simple des verbes en -re : on supprime le -e final (« lir- ») + -ons → nous lirons."},
  {"id": "cj309", "lvl": 1, "tense": "Futur simple", "verb": "mettre", "before": "Il ", "after": " environ trente minutes pour venir en métro.", "ans": ["mettra"], "rule": "Futur simple de « mettre » : on enlève le -e final (« mettr- ») + -a → il mettra."},
  {"id": "cj310", "lvl": 1, "tense": "Futur simple", "verb": "partir", "before": "Ils ", "after": " en vacances dès la fin des examens.", "ans": ["partiront"], "rule": "Futur simple de « partir » : infinitif « partir » + -ont → ils partiront."},
  {"id": "cj311", "lvl": 2, "tense": "Présent", "verb": "se réveiller", "before": "En vacances, nous ", "after": " généralement vers neuf heures.", "ans": ["nous réveillons"], "rule": "Verbe pronominal « se réveiller » : pronom réfléchi « nous » + radical « réveill- » + -ons → nous nous réveillons."},
  {"id": "cj312", "lvl": 2, "tense": "Présent", "verb": "s'appeler", "before": "Mes deux chats ", "after": " Félix et Oscar.", "ans": ["s'appellent"], "rule": "Verbe pronominal « s'appeler » : devant un « e » muet, on double le « l » → ils s'appellent."},
  {"id": "cj313", "lvl": 2, "tense": "Présent", "verb": "se promener", "before": "Chaque soir, tu ", "after": " le long du canal avec ton chien.", "ans": ["te promènes"], "rule": "Verbe pronominal à « e » muet (« se promener ») : le « e » du radical prend un accent grave devant une syllabe muette → tu te promènes."},
  {"id": "cj314", "lvl": 2, "tense": "Passé composé", "verb": "se réveiller", "before": "Ce matin, je ", "after": " juste avant que le réveil sonne.", "ans": ["me suis réveillé", "me suis réveillée"], "rule": "Verbe pronominal au passé composé : auxiliaire « être » + accord avec le sujet → je me suis réveillé(e)."},
  {"id": "cj315", "lvl": 2, "tense": "Passé composé", "verb": "s'installer", "before": "Nos nouveaux voisins ", "after": " dans l'immeuble la semaine dernière.", "ans": ["se sont installés"], "rule": "Verbe pronominal avec « être » : accord masculin pluriel (-és) avec « nos nouveaux voisins » → se sont installés."},
  {"id": "cj316", "lvl": 2, "tense": "Passé composé", "verb": "se tromper", "before": "Excusez-moi, je crois que je ", "after": " de numéro.", "ans": ["me suis trompé", "me suis trompée"], "rule": "Verbe pronominal « se tromper » : auxiliaire « être » + accord avec le sujet → je me suis trompé(e)."},
  {"id": "cj317", "lvl": 2, "tense": "Passé composé", "verb": "se perdre", "before": "Pendant la randonnée, elles ", "after": " dans la forêt.", "ans": ["se sont perdues"], "rule": "Verbe pronominal « se perdre » : auxiliaire « être » + accord féminin pluriel (-ues) avec « elles » → se sont perdues."},
  {"id": "cj318", "lvl": 2, "tense": "Passé composé", "verb": "se souvenir", "before": "Heureusement, tu ", "after": " du code d'entrée de l'immeuble !", "ans": ["t'es souvenu", "t'es souvenue"], "rule": "Verbe pronominal « se souvenir » : auxiliaire « être » + participe passé « souvenu(e) » → tu t'es souvenu(e)."},
  {"id": "cj319", "lvl": 2, "tense": "Imparfait", "verb": "s'ennuyer", "before": "Quand il pleuvait tout le week-end, nous ", "after": " un peu.", "ans": ["nous ennuyions"], "rule": "Imparfait de « s'ennuyer » : radical « ennuy- » + terminaison -ions → nous nous ennuyions (avec -yi-)."},
  {"id": "cj320", "lvl": 2, "tense": "Futur simple", "verb": "se souvenir", "before": "Je ", "after": " toujours de notre premier voyage ensemble.", "ans": ["me souviendrai"], "rule": "Futur simple de « se souvenir » (comme venir) : radical « souviendr- » + -ai → je me souviendrai."},
  {"id": "cj321", "lvl": 2, "tense": "Futur simple", "verb": "se reposer", "before": "Ce week-end, vous ", "after": " enfin après cette semaine chargée.", "ans": ["vous reposerez"], "rule": "Futur simple de « se reposer » : pronom « vous » + infinitif « reposer » + -ez → vous vous reposerez."},
  {"id": "cj322", "lvl": 2, "tense": "Conditionnel présent", "verb": "se sentir", "before": "Avec un peu plus de sommeil, tu ", "after": " beaucoup mieux.", "ans": ["te sentirais"], "rule": "Conditionnel présent de « se sentir » : radical du futur (« sentir- ») + -ais → tu te sentirais."},
  {"id": "cj323", "lvl": 2, "tense": "Impératif présent", "verb": "se calmer", "before": "Ne panique pas, ", "after": "-toi et respire profondément.", "ans": ["calme"], "rule": "Impératif affirmatif d'un verbe pronominal du 1er groupe : « calme » (sans -s) + « -toi » → calme-toi."},
  {"id": "cj324", "lvl": 2, "tense": "Impératif présent", "verb": "se lever", "before": "Il est déjà huit heures, ", "after": "-vous vite !", "ans": ["levez"], "rule": "Impératif affirmatif avec « vous » : « levez » + « -vous » → levez-vous."},
  {"id": "cj325", "lvl": 2, "tense": "Subjonctif présent", "verb": "se dépêcher", "before": "Il faut que nous ", "after": " si nous voulons attraper le dernier métro.", "ans": ["nous dépêchions"], "rule": "Subjonctif présent d'un verbe pronominal : « que nous nous dépêchions »."},
  {"id": "cj326", "lvl": 2, "tense": "Imparfait", "verb": "manger", "before": "Quand nous étions étudiants, je ", "after": " souvent à la cantine universitaire.", "ans": ["mangeais"], "rule": "Verbe en -ger à l'imparfait : on garde un « e » après le « g » devant -ais, -ait, -aient (mais pas devant -ions/-iez) → je mangeais."},
  {"id": "cj327", "lvl": 2, "tense": "Présent", "verb": "voyager", "before": "Nous ", "after": " toujours léger quand nous prenons l'avion.", "ans": ["voyageons"], "rule": "Verbe en -ger au présent : on ajoute un « e » devant -ons pour conserver le son /ʒ/ → nous voyageons."},
  {"id": "cj328", "lvl": 2, "tense": "Présent", "verb": "commencer", "before": "Nous ", "after": " les cours de français à neuf heures précises.", "ans": ["commençons"], "rule": "Verbe en -cer au présent : cédille sous le « c » (ç) devant -ons pour garder le son /s/ → nous commençons."},
  {"id": "cj329", "lvl": 2, "tense": "Imparfait", "verb": "lancer", "before": "Les enfants ", "after": " des cailloux dans l'étang.", "ans": ["lançaient"], "rule": "Verbe en -cer à l'imparfait : cédille (ç) devant -aient → ils lançaient."},
  {"id": "cj330", "lvl": 2, "tense": "Présent", "verb": "répéter", "before": "Le professeur ", "after": " la phrase lentement pour toute la classe.", "ans": ["répète"], "rule": "Verbe en -é + consonne + -er (« répéter ») : le deuxième « é » devient « è » devant une syllabe muette → il répète."},
  {"id": "cj331", "lvl": 2, "tense": "Présent", "verb": "espérer", "before": "J'", "after": " que vous passerez un excellent séjour.", "ans": ["espère"], "rule": "Verbe « espérer » : le « é » du radical devient « è » devant la terminaison muette -e → j'espère."},
  {"id": "cj332", "lvl": 2, "tense": "Futur simple", "verb": "espérer", "before": "Nous ", "after": " toujours vous revoir très bientôt.", "ans": ["espérerons"], "rule": "Particularité des verbes en -érer au futur simple : ils gardent leur « é » fermé (et non *espèrerons) → nous espérerons."},
  {"id": "cj333", "lvl": 2, "tense": "Présent", "verb": "lever", "before": "Le soleil ", "after": " très tôt en été.", "ans": ["lève"], "rule": "Verbe à « e » muet (« lever ») : le « e » prend un accent grave devant une syllabe muette → il lève."},
  {"id": "cj334", "lvl": 2, "tense": "Futur simple", "verb": "acheter", "before": "Nous ", "after": " les billets d'avion dès que les dates seront fixées.", "ans": ["achèterons"], "rule": "Verbe « acheter » au futur simple : accent grave « è » sur tout le futur → nous achèterons."},
  {"id": "cj335", "lvl": 2, "tense": "Présent", "verb": "essayer", "before": "J'", "after": " de lire un article en français chaque matin.", "ans": ["essaie", "essaye"], "rule": "Verbe en -ayer (« essayer ») : devant un « e » muet, on peut écrire « j'essaie » ou « j'essaye »."},
  {"id": "cj336", "lvl": 2, "tense": "Présent", "verb": "envoyer", "before": "Chaque semaine, elle ", "after": " des photos à sa famille.", "ans": ["envoie"], "rule": "Verbe en -oyer (« envoyer ») : le « y » se transforme obligatoirement en « i » devant un « e » muet → elle envoie."},
  {"id": "cj337", "lvl": 2, "tense": "Présent", "verb": "appuyer", "before": "Pour ouvrir la porte, tu ", "after": " sur le bouton vert.", "ans": ["appuies"], "rule": "Verbe en -uyer (« appuyer ») : le « y » devient obligatoirement « i » devant -es → tu appuies."},
  {"id": "cj338", "lvl": 2, "tense": "Présent", "verb": "jeter", "before": "On ne ", "after": " jamais les piles usagées à la poubelle ordinaire.", "ans": ["jette"], "rule": "Verbe « jeter » : double « t » devant une syllabe muette → on jette."},
  {"id": "cj339", "lvl": 2, "tense": "Présent", "verb": "appeler", "before": "Tu ", "after": " souvent tes parents le dimanche ?", "ans": ["appelles"], "rule": "Verbe « appeler » : double « l » devant une syllabe muette → tu appelles."},
  {"id": "cj340", "lvl": 2, "tense": "Imparfait", "verb": "partager", "before": "À l'université, mes amis et moi ", "after": " le même appartement.", "ans": ["partagions"], "rule": "Attention au piège : avec « nous » à l'imparfait, la terminaison commence par « i » (-ions), donc pas besoin de « e » après le g → nous partagions."},
  {"id": "cj341", "lvl": 2, "tense": "Présent", "verb": "peindre", "before": "Mon oncle ", "after": " des paysages à l'aquarelle.", "ans": ["peint"], "rule": "Verbes en -indre : au singulier du présent, le « d » disparaît (-s, -s, -t) → il peint."},
  {"id": "cj342", "lvl": 2, "tense": "Présent", "verb": "rejoindre", "before": "Nous vous ", "after": " devant l'entrée du musée à 14 heures.", "ans": ["rejoignons"], "rule": "Verbes en -indre : au pluriel du présent, « nd » devient « gn » → nous rejoignons."},
  {"id": "cj343", "lvl": 2, "tense": "Présent", "verb": "éteindre", "before": "N'oublie pas que tu ", "after": " toujours la lumière en sortant.", "ans": ["éteins"], "rule": "Verbe « éteindre » au présent : j'éteins, tu éteins, il éteint, nous éteignons, vous éteignez, ils éteignent."},
  {"id": "cj344", "lvl": 2, "tense": "Présent", "verb": "traduire", "before": "Ce logiciel ", "after": " automatiquement des textes en plusieurs langues.", "ans": ["traduit"], "rule": "Verbes en -uire : je traduis, tu traduis, il/elle traduit → il traduit."},
  {"id": "cj345", "lvl": 2, "tense": "Présent", "verb": "produire", "before": "Cette région ", "after": " un excellent fromage de chèvre.", "ans": ["produit"], "rule": "Verbe « produire » au présent : radical « produis- » + -t à la 3e pers. du singulier → elle produit."},
  {"id": "cj346", "lvl": 2, "tense": "Passé composé", "verb": "conduire", "before": "Hier, c'est moi qui ", "after": " pendant tout le trajet.", "ans": ["ai conduit"], "rule": "Verbe « conduire » au passé composé : participe passé en -t (« conduit ») → j'ai conduit."},
  {"id": "cj347", "lvl": 2, "tense": "Passé composé", "verb": "traduire", "before": "Elle ", "after": " ce roman japonais en français.", "ans": ["a traduit"], "rule": "Verbe « traduire » au passé composé : participe passé en -t (« traduit ») → elle a traduit."},
  {"id": "cj348", "lvl": 2, "tense": "Passé composé", "verb": "éteindre", "before": "Est-ce que tu ", "after": " le four avant de partir ?", "ans": ["as éteint"], "rule": "Verbe « éteindre » au passé composé : participe passé en -t (« éteint ») → tu as éteint."},
  {"id": "cj349", "lvl": 2, "tense": "Imparfait", "verb": "conduire", "before": "Autrefois, mon grand-père ", "after": " une vieille voiture bleue.", "ans": ["conduisait"], "rule": "Imparfait de « conduire » : radical de « nous conduis-ons » + -ait → il conduisait."},
  {"id": "cj350", "lvl": 2, "tense": "Imparfait", "verb": "craindre", "before": "Les habitants ", "after": " que la rivière ne déborde après l'orage.", "ans": ["craignaient"], "rule": "Imparfait de « craindre » : radical de « nous craign-ons » + -aient → ils craignaient."},
  {"id": "cj351", "lvl": 2, "tense": "Conditionnel présent", "verb": "prendre", "before": "Pour le dessert, je ", "after": " volontiers une tarte au citron.", "ans": ["prendrais"], "rule": "Conditionnel de politesse de « prendre » : radical du futur (« prendr- ») + -ais → je prendrais."},
  {"id": "cj352", "lvl": 2, "tense": "Conditionnel présent", "verb": "venir", "before": "Est-ce que tu ", "after": " avec nous si on louait une maison au bord de la mer ?", "ans": ["viendrais"], "rule": "Concordance « si + imparfait » → conditionnel présent de « venir » : radical « viendr- » + -ais → tu viendrais."},
  {"id": "cj353", "lvl": 2, "tense": "Conditionnel présent", "verb": "voir", "before": "Si nous montions tout en haut de la tour, nous ", "after": " toute la ville.", "ans": ["verrions"], "rule": "Conditionnel présent de « voir » : radical du futur (« verr- », deux r) + -ions → nous verrions."},
  {"id": "cj354", "lvl": 2, "tense": "Conditionnel présent", "verb": "envoyer", "before": "À ta place, je lui ", "after": " un petit message de remerciement.", "ans": ["enverrais"], "rule": "Conditionnel présent de « envoyer » : radical du futur (« enverr- », deux r) + -ais → j'enverrais."},
  {"id": "cj355", "lvl": 2, "tense": "Conditionnel présent", "verb": "recevoir", "before": "Si vous commandiez aujourd'hui, vous ", "after": " le paquet jeudi.", "ans": ["recevriez"], "rule": "Conditionnel présent de « recevoir » : radical « recevr- » + -iez → vous recevriez."},
  {"id": "cj356", "lvl": 2, "tense": "Conditionnel présent", "verb": "dire", "before": "Qu'est-ce que vos parents ", "after": " s'ils apprenaient cela ?", "ans": ["diraient"], "rule": "Conditionnel présent de « dire » : radical « dir- » + -aient → ils diraient."},
  {"id": "cj357", "lvl": 2, "tense": "Conditionnel présent", "verb": "mettre", "before": "Combien de temps ", "after": "-vous pour venir à pied ?", "ans": ["mettriez"], "rule": "Conditionnel présent de « mettre » : radical « mettr- » + -iez → vous mettriez."},
  {"id": "cj358", "lvl": 2, "tense": "Conditionnel présent", "verb": "boire", "before": "J'ai très soif, je ", "after": " bien un grand verre d'eau fraîche.", "ans": ["boirais"], "rule": "Conditionnel présent de « boire » : radical « boir- » + -ais → je boirais."},
  {"id": "cj359", "lvl": 2, "tense": "Conditionnel présent", "verb": "lire", "before": "S'il avait plus de temps libre, il ", "after": " beaucoup plus de romans.", "ans": ["lirait"], "rule": "Conditionnel présent de « lire » : radical « lir- » + -ait → il lirait."},
  {"id": "cj360", "lvl": 2, "tense": "Conditionnel présent", "verb": "partir", "before": "Sans ce rendez-vous important, nous ", "after": " dès vendredi soir.", "ans": ["partirions"], "rule": "Conditionnel présent de « partir » : infinitif « partir » + -ions → nous partirions."},
  {"id": "cj361", "lvl": 2, "tense": "Conditionnel présent", "verb": "choisir", "before": "Entre ces deux destinations, laquelle ", "after": "-tu ?", "ans": ["choisirais"], "rule": "Conditionnel présent de « choisir » : infinitif « choisir » + -ais → tu choisirais."},
  {"id": "cj362", "lvl": 2, "tense": "Conditionnel présent", "verb": "préférer", "before": "Nous ", "after": " une chambre calme donnant sur le jardin.", "ans": ["préférerions"], "rule": "Conditionnel présent de politesse de « préférer » : radical du futur (« préférer- ») + -ions → nous préférerions."},
  {"id": "cj363", "lvl": 2, "tense": "Conditionnel présent", "verb": "devoir", "before": "Vous ", "after": " goûter cette spécialité locale, c'est délicieux !", "ans": ["devriez"], "rule": "Conditionnel présent de conseil (« devoir ») : radical « devr- » + -iez → vous devriez."},
  {"id": "cj364", "lvl": 2, "tense": "Conditionnel présent", "verb": "pouvoir", "before": "On ", "after": " organiser un pique-nique dimanche s'il fait beau.", "ans": ["pourrait"], "rule": "Conditionnel présent de suggestion (« pouvoir ») : radical « pourr- » + -ait → on pourrait."},
  {"id": "cj365", "lvl": 2, "tense": "Conditionnel présent", "verb": "être", "before": "D'après le journal, il ", "after": " possible que le musée ouvre dimanche.", "ans": ["serait"], "rule": "Conditionnel journalistique (information non confirmée) de « être » → il serait."},
  {"id": "cj366", "lvl": 2, "tense": "Plus-que-parfait", "verb": "manger", "before": "Je n'avais plus faim parce que j'", "after": " un goûter à seize heures.", "ans": ["avais mangé"], "rule": "Plus-que-parfait avec « avoir » : auxiliaire à l'imparfait (j'avais) + participe passé (mangé)."},
  {"id": "cj367", "lvl": 2, "tense": "Plus-que-parfait", "verb": "arriver", "before": "Quand le spectacle a commencé, tous les spectateurs ", "after": " dans la salle.", "ans": ["étaient arrivés"], "rule": "Plus-que-parfait avec « être » : accord masculin pluriel (-és) avec « tous les spectateurs » → étaient arrivés."},
  {"id": "cj368", "lvl": 2, "tense": "Plus-que-parfait", "verb": "fermer", "before": "Nous sommes arrivés trop tard : la boulangerie ", "after": " ses portes.", "ans": ["avait fermé"], "rule": "Plus-que-parfait : « elle avait » + participe passé « fermé »."},
  {"id": "cj369", "lvl": 2, "tense": "Plus-que-parfait", "verb": "voir", "before": "Elle m'a recommandé un film que je n'", "after": " jamais.", "ans": ["avais vu"], "rule": "Plus-que-parfait de « voir » : « je n'avais » + participe passé « vu »."},
  {"id": "cj370", "lvl": 2, "tense": "Plus-que-parfait", "verb": "lire", "before": "Tu ", "after": " déjà ce livre avant de voir son adaptation au cinéma ?", "ans": ["avais lu"], "rule": "Plus-que-parfait de « lire » : « tu avais » + participe passé « lu »."},
  {"id": "cj371", "lvl": 2, "tense": "Plus-que-parfait", "verb": "aller", "before": "Avant ce voyage, mes parents n'", "after": " jamais en Asie.", "ans": ["étaient allés"], "rule": "Plus-que-parfait avec « être » : accord masculin pluriel (-és) avec « mes parents » → étaient allés."},
  {"id": "cj372", "lvl": 2, "tense": "Plus-que-parfait", "verb": "recevoir", "before": "Ils étaient ravis parce qu'ils ", "after": " de bonnes nouvelles.", "ans": ["avaient reçu"], "rule": "Plus-que-parfait de « recevoir » : « ils avaient » + participe passé « reçu »."},
  {"id": "cj373", "lvl": 2, "tense": "Plus-que-parfait", "verb": "descendre", "before": "Quand je suis revenu, elle ", "after": " déjà au rez-de-chaussée.", "ans": ["était descendue"], "rule": "Plus-que-parfait avec « être » : accord féminin singulier (-ue) avec « elle » → était descendue."},
  {"id": "cj374", "lvl": 2, "tense": "Plus-que-parfait", "verb": "mettre", "before": "Il a cherché son écharpe, mais il l'", "after": " dans son sac.", "ans": ["avait mise"], "rule": "Plus-que-parfait avec COD « l' » (remplaçant « son écharpe », fém. sing.) placé avant l'auxiliaire « avoir » → il l'avait mise."},
  {"id": "cj375", "lvl": 2, "tense": "Plus-que-parfait", "verb": "dire", "before": "Si vous m'", "after": " la vérité plus tôt, j'aurais compris.", "ans": ["aviez dit"], "rule": "Hypothèse dans le passé : « si + plus-que-parfait » → si vous m'aviez dit."},
  {"id": "cj376", "lvl": 2, "tense": "Impératif présent", "verb": "regarder", "before": "", "after": " comme ce coucher de soleil est magnifique !", "ans": ["Regarde", "Regardez"], "rule": "Impératif présent du 1er groupe : « regarde » (sans -s avec tu) ou « regardez » (avec vous)."},
  {"id": "cj377", "lvl": 2, "tense": "Impératif présent", "verb": "finir", "before": "Dépêche-toi, ", "after": " ton assiette avant qu'on parte !", "ans": ["finis"], "rule": "Impératif présent du 2e groupe avec « tu » : garde le -s final → finis."},
  {"id": "cj378", "lvl": 2, "tense": "Impératif présent", "verb": "attendre", "before": "Ne raccroche pas, ", "after": " une petite seconde !", "ans": ["attends"], "rule": "Impératif présent des verbes en -dre avec « tu » : garde le -ds final → attends."},
  {"id": "cj379", "lvl": 2, "tense": "Impératif présent", "verb": "faire", "before": "", "after": " attention en traversant la rue, il y a beaucoup de circulation.", "ans": ["Faites", "Fais"], "rule": "Impératif présent de « faire » : fais (tu), faisons (nous), faites (vous)."},
  {"id": "cj380", "lvl": 2, "tense": "Impératif présent", "verb": "venir", "before": "Si vous êtes libres dimanche, ", "after": " déjeuner à la maison !", "ans": ["venez"], "rule": "Impératif présent de « venir » avec « vous » → venez."},
  {"id": "cj381", "lvl": 2, "tense": "Impératif présent", "verb": "dire", "before": "", "after": "-moi la vérité, je ne me fâcherai pas.", "ans": ["Dis", "Dites"], "rule": "Impératif présent de « dire » : dis-moi (tu) ou dites-moi (vous)."},
  {"id": "cj382", "lvl": 2, "tense": "Impératif présent", "verb": "ouvrir", "before": "Il fait chaud ici, ", "after": " un peu la fenêtre s'il te plaît.", "ans": ["ouvre"], "rule": "Impératif présent de « ouvrir » (comme le 1er groupe) : pas de -s avec « tu » → ouvre."},
  {"id": "cj383", "lvl": 2, "tense": "Impératif présent", "verb": "partir", "before": "Ne ", "after": " pas sans votre parapluie, le ciel menace !", "ans": ["partez", "pars"], "rule": "Impératif présent de « partir » : pars (tu), partons (nous), partez (vous)."},
  {"id": "cj384", "lvl": 2, "tense": "Impératif présent", "verb": "choisir", "before": "Voici la carte des desserts : ", "after": " ce qui vous fait plaisir.", "ans": ["choisissez"], "rule": "Impératif présent du 2e groupe avec « vous » : radical « choisiss- » + -ez → choisissez."},
  {"id": "cj385", "lvl": 2, "tense": "Impératif présent", "verb": "aller", "before": "Pour visiter Paris, ", "after": " au musée d'Orsay dès l'ouverture.", "ans": ["allez"], "rule": "Impératif présent de « aller » avec « vous » → allez."},
  {"id": "cj386", "lvl": 2, "tense": "Subjonctif présent", "verb": "venir", "before": "Il faut absolument que vous ", "after": " voir notre nouvel appartement.", "ans": ["veniez"], "rule": "Subjonctif de « venir » avec « vous » : radical de « nous ven-ons » (un seul n) + -iez → que vous veniez."},
  {"id": "cj387", "lvl": 2, "tense": "Subjonctif présent", "verb": "prendre", "before": "Le médecin souhaite que je ", "after": " ce traitement pendant une semaine.", "ans": ["prenne"], "rule": "Subjonctif de « prendre » : radical de « ils prenn-ent » (deux n) + -e → que je prenne."},
  {"id": "cj388", "lvl": 2, "tense": "Subjonctif présent", "verb": "être", "before": "J'aimerais que tu ", "after": " là pour mon concert vendredi.", "ans": ["sois"], "rule": "Subjonctif irrégulier de « être » avec « tu » : que tu sois (avec -s)."},
  {"id": "cj389", "lvl": 2, "tense": "Subjonctif présent", "verb": "avoir", "before": "Il est important que nous ", "after": " toutes les informations avant la réunion.", "ans": ["ayons"], "rule": "Subjonctif irrégulier de « avoir » avec « nous » : que nous ayons (pas de -i- après le y)."},
  {"id": "cj390", "lvl": 2, "tense": "Subjonctif présent", "verb": "aller", "before": "Avant que tu ", "after": " te coucher, n'oublie pas de fermer la porte à clé.", "ans": ["ailles"], "rule": "Après « avant que » + subjonctif irrégulier de « aller » : que tu ailles."},
  {"id": "cj391", "lvl": 2, "tense": "Subjonctif présent", "verb": "faire", "before": "Quoi que nous ", "after": ", il trouve toujours quelque chose à redire.", "ans": ["fassions"], "rule": "Après « quoi que » + subjonctif irrégulier de « faire » : radical « fass- » + -ions → que nous fassions."},
  {"id": "cj392", "lvl": 2, "tense": "Subjonctif présent", "verb": "savoir", "before": "Il vaut mieux qu'ils ", "after": " la vérité dès maintenant.", "ans": ["sachent"], "rule": "Subjonctif irrégulier de « savoir » : radical « sach- » + -ent → qu'ils sachent."},
  {"id": "cj393", "lvl": 2, "tense": "Subjonctif présent", "verb": "pouvoir", "before": "Je doute que tu ", "after": " terminer tout ce travail en une heure.", "ans": ["puisses"], "rule": "Après « douter que » + subjonctif de « pouvoir » : radical « puiss- » + -es → que tu puisses."},
  {"id": "cj394", "lvl": 2, "tense": "Subjonctif présent", "verb": "lire", "before": "Mon professeur conseille que je ", "after": " la presse française tous les jours.", "ans": ["lise"], "rule": "Subjonctif de « lire » : radical de « ils lis-ent » + -e → que je lise."},
  {"id": "cj395", "lvl": 2, "tense": "Subjonctif présent", "verb": "écrire", "before": "Il est nécessaire que vous ", "after": " votre nom en majuscules.", "ans": ["écriviez"], "rule": "Subjonctif de « écrire » : radical de « ils écriv-ent » + -iez → que vous écriviez."},
  {"id": "cj396", "lvl": 2, "tense": "Subjonctif présent", "verb": "dormir", "before": "Pour être en forme demain, il faut que tu ", "after": " au moins huit heures.", "ans": ["dormes"], "rule": "Subjonctif de « dormir » : radical de « ils dorm-ent » + -es → que tu dormes."},
  {"id": "cj397", "lvl": 2, "tense": "Subjonctif présent", "verb": "choisir", "before": "Il est temps que nous ", "after": " la date de nos vacances.", "ans": ["choisissions"], "rule": "Subjonctif du 2e groupe : radical de « ils choisiss-ent » + -ions → que nous choisissions."},
  {"id": "cj398", "lvl": 2, "tense": "Subjonctif présent", "verb": "attendre", "before": "Je préfère qu'on ", "after": " que la pluie s'arrête avant de sortir.", "ans": ["attende"], "rule": "Subjonctif de « attendre » : radical de « ils attend-ent » + -e → qu'on attende."},
  {"id": "cj399", "lvl": 2, "tense": "Subjonctif présent", "verb": "mettre", "before": "Il faut que tu ", "after": " un pull, il fait frais ce soir.", "ans": ["mettes"], "rule": "Subjonctif de « mettre » : radical de « ils mett-ent » + -es → que tu mettes."},
  {"id": "cj400", "lvl": 2, "tense": "Subjonctif présent", "verb": "voir", "before": "Bien qu'elle ", "after": " ses amis chaque semaine, ils lui manquent toujours.", "ans": ["voie"], "rule": "Subjonctif de « voir » : radical « voi- » + -e → qu'elle voie."},
  {"id": "cj401", "lvl": 2, "tense": "Passé composé", "verb": "prendre", "before": "Voici les photos que nous ", "after": " pendant notre séjour à Kyoto.", "ans": ["avons prises"], "rule": "Accord du participe passé avec « avoir » : le COD « les photos » (fém. plur., repris par « que ») est placé avant le verbe → nous avons prises."},
  {"id": "cj402", "lvl": 2, "tense": "Passé composé", "verb": "faire", "before": "Les progrès que tu ", "after": " en français sont impressionnants !", "ans": ["as faits"], "rule": "Accord avec le COD antéposé « les progrès » (masc. plur., repris par « que ») → tu as faits."},
  {"id": "cj403", "lvl": 2, "tense": "Passé composé", "verb": "mettre", "before": "Où sont les clés ? Je les ", "after": " sur la table de l'entrée.", "ans": ["ai mises"], "rule": "Le pronom COD « les » (remplaçant « les clés », fém. plur.) est placé avant « avoir » → je les ai mises."},
  {"id": "cj404", "lvl": 2, "tense": "Passé composé", "verb": "ouvrir", "before": "La fenêtre que j'", "after": " ce matin donne sur le jardin.", "ans": ["ai ouverte"], "rule": "Accord avec le COD « la fenêtre » (fém. sing.) placé avant le verbe → j'ai ouverte."},
  {"id": "cj405", "lvl": 2, "tense": "Passé composé", "verb": "envoyer", "before": "Avez-vous reçu les documents que je vous ", "after": " hier ?", "ans": ["ai envoyés"], "rule": "Accord avec le COD « les documents » (masc. plur., repris par « que ») placé avant le verbe → j'ai envoyés."},
  {"id": "cj406", "lvl": 2, "tense": "Passé composé", "verb": "dire", "before": "Je n'ai pas compris les mots qu'il ", "after": ".", "ans": ["a dits"], "rule": "Accord avec le COD antéposé « les mots » (masc. plur.) → il a dits."},
  {"id": "cj407", "lvl": 2, "tense": "Passé composé", "verb": "choisir", "before": "La couleur que vous ", "after": " pour le salon est très lumineuse.", "ans": ["avez choisie"], "rule": "Accord avec le COD « la couleur » (fém. sing.) placé avant le verbe → vous avez choisie."},
  {"id": "cj408", "lvl": 2, "tense": "Passé composé", "verb": "perdre", "before": "Elle a retrouvé la bague qu'elle ", "after": " la semaine dernière.", "ans": ["avait perdue"], "rule": "Plus-que-parfait avec COD « la bague » (fém. sing.) placé avant « avoir » → elle avait perdue."},
  {"id": "cj409", "lvl": 2, "tense": "Passé composé", "verb": "comprendre", "before": "Cette règle de grammaire, je l'", "after": " grâce à cet exemple.", "ans": ["ai comprise"], "rule": "Le pronom COD « l' » remplace « cette règle » (fém. sing.) et précède l'auxiliaire « avoir » → je l'ai comprise."},
  {"id": "cj410", "lvl": 2, "tense": "Passé composé", "verb": "inviter", "before": "Tous les amis que nous ", "after": " ont confirmé leur venue.", "ans": ["avons invités"], "rule": "Accord avec le COD antéposé « tous les amis » (masc. plur.) → nous avons invités."},
  {"id": "cj411", "lvl": 3, "tense": "Conditionnel passé", "verb": "prendre", "before": "Si j'avais su qu'il pleuvrait, j'", "after": " mon imperméable.", "ans": ["aurais pris"], "rule": "Conditionnel passé de « prendre » : « j'aurais » + participe passé « pris »."},
  {"id": "cj412", "lvl": 3, "tense": "Conditionnel passé", "verb": "dire", "before": "À sa place, je ne lui ", "after": " jamais une chose pareille.", "ans": ["aurais dit"], "rule": "Conditionnel passé de « dire » : « je n'aurais » + participe passé « dit »."},
  {"id": "cj413", "lvl": 3, "tense": "Conditionnel passé", "verb": "aller", "before": "Si nous avions eu plus de vacances, nous ", "after": " jusqu'en Écosse.", "ans": ["serions allés", "serions allées"], "rule": "Conditionnel passé avec « être » : « nous serions » + accord pluriel « allés » (ou « allées »)."},
  {"id": "cj414", "lvl": 3, "tense": "Conditionnel passé", "verb": "vouloir", "before": "Ils ", "after": " venir à ton mariage, mais ils étaient à l'étranger.", "ans": ["auraient voulu"], "rule": "Conditionnel passé de « vouloir » : « ils auraient » + participe passé « voulu »."},
  {"id": "cj415", "lvl": 3, "tense": "Conditionnel passé", "verb": "voir", "before": "Tu ", "after": " sa tête quand il a ouvert le cadeau, c'était hilarant !", "ans": ["aurais vu"], "rule": "Conditionnel passé de « voir » : « tu aurais » + participe passé « vu »."},
  {"id": "cj416", "lvl": 3, "tense": "Conditionnel passé", "verb": "naître", "before": "Sans ce déménagement familial, je ", "after": " dans une tout autre ville.", "ans": ["serais né", "serais née"], "rule": "Conditionnel passé de « naître » (auxiliaire « être », participe passé « né ») → je serais né(e)."},
  {"id": "cj417", "lvl": 3, "tense": "Conditionnel passé", "verb": "se souvenir", "before": "Même sans agenda, elle ", "after": " de cette date importante.", "ans": ["se serait souvenue"], "rule": "Conditionnel passé d'un verbe pronominal : « elle se serait » + accord féminin singulier « souvenue »."},
  {"id": "cj418", "lvl": 3, "tense": "Conditionnel passé", "verb": "recevoir", "before": "D'après le transporteur, le client ", "after": " le colis hier après-midi.", "ans": ["aurait reçu"], "rule": "Conditionnel passé de présomption (fait passé non vérifié) : « il aurait reçu »."},
  {"id": "cj419", "lvl": 3, "tense": "Conditionnel passé", "verb": "écrire", "before": "Si j'avais eu son adresse, je lui ", "after": " une lettre dès mon arrivée.", "ans": ["aurais écrit"], "rule": "Conditionnel passé de « écrire » : « j'aurais » + participe passé « écrit »."},
  {"id": "cj420", "lvl": 3, "tense": "Conditionnel passé", "verb": "comprendre", "before": "Avec des explications plus claires, tout le monde ", "after": " du premier coup.", "ans": ["aurait compris"], "rule": "Conditionnel passé de « comprendre » : « tout le monde aurait » + participe passé « compris »."},
  {"id": "cj421", "lvl": 3, "tense": "Conditionnel passé", "verb": "ouvrir", "before": "S'il avait fait moins froid, nous ", "after": " toutes les fenêtres.", "ans": ["aurions ouvert"], "rule": "Conditionnel passé de « ouvrir » : « nous aurions » + participe passé « ouvert »."},
  {"id": "cj422", "lvl": 3, "tense": "Conditionnel passé", "verb": "être", "before": "Ce ", "after": " tellement dommage de rater une telle occasion !", "ans": ["aurait été"], "rule": "Conditionnel passé de « être » : « ce » + « aurait » + participe passé invariable « été » → ce aurait été (ou ç'aurait été)."},
  {"id": "cj423", "lvl": 3, "tense": "Conditionnel passé", "verb": "avoir", "before": "Avec un peu de chance, vous ", "after": " le temps de visiter le château.", "ans": ["auriez eu"], "rule": "Conditionnel passé de « avoir » : « vous auriez » + participe passé « eu »."},
  {"id": "cj424", "lvl": 3, "tense": "Conditionnel passé", "verb": "se dépêcher", "before": "Si elles ", "after": " un peu plus, elles n'auraient pas manqué leur correspondance.", "ans": ["s'étaient dépêchées"], "rule": "Piège classique : après « si », on emploie le plus-que-parfait (et non le conditionnel) → si elles s'étaient dépêchées."},
  {"id": "cj425", "lvl": 3, "tense": "Futur antérieur", "verb": "terminer", "before": "Nous pourrons sortir dîner quand vous ", "after": " votre présentation.", "ans": ["aurez terminé"], "rule": "Futur antérieur après « quand » (antériorité par rapport à « pourrons ») : « vous aurez » + participe passé « terminé »."},
  {"id": "cj426", "lvl": 3, "tense": "Futur antérieur", "verb": "lire", "before": "Tu me diras ce que tu en penses dès que tu ", "after": " cet article.", "ans": ["auras lu"], "rule": "Futur antérieur après « dès que » : « tu auras » + participe passé « lu »."},
  {"id": "cj427", "lvl": 3, "tense": "Futur antérieur", "verb": "rentrer", "before": "Envoie-moi un message aussitôt que tu ", "after": " chez toi.", "ans": ["seras rentré", "seras rentrée"], "rule": "Futur antérieur avec « être » après « aussitôt que » : « tu seras rentré(e) »."},
  {"id": "cj428", "lvl": 3, "tense": "Futur antérieur", "verb": "faire", "before": "Lorsque j'", "after": " toutes mes courses, je passerai te voir.", "ans": ["aurai fait"], "rule": "Futur antérieur après « lorsque » : « j'aurai » + participe passé « fait »."},
  {"id": "cj429", "lvl": 3, "tense": "Futur antérieur", "verb": "se reposer", "before": "Après une bonne nuit de sommeil, elles ", "after": " et retrouveront toute leur énergie.", "ans": ["se seront reposées"], "rule": "Futur antérieur d'un verbe pronominal : « elles se seront » + accord féminin pluriel « reposées »."},
  {"id": "cj430", "lvl": 3, "tense": "Futur antérieur", "verb": "apprendre", "before": "D'ici la fin de l'année, nous ", "after": " plus de mille nouveaux mots.", "ans": ["aurons appris"], "rule": "Futur antérieur de bilan : « nous aurons » + participe passé « appris »."},
  {"id": "cj431", "lvl": 3, "tense": "Futur antérieur", "verb": "descendre", "before": "Attends que tous les passagers ", "after": " avant de monter dans le wagon.", "ans": ["soient descendus"], "rule": "Attention : après « attendre que », on utilise le subjonctif (et non le futur antérieur) → que tous les passagers soient descendus."},
  {"id": "cj432", "lvl": 3, "tense": "Futur antérieur", "verb": "recevoir", "before": "Nous vous contacterons dès que nous ", "after": " votre dossier complet.", "ans": ["aurons reçu"], "rule": "Futur antérieur de « recevoir » : « nous aurons » + participe passé « reçu »."},
  {"id": "cj433", "lvl": 3, "tense": "Futur antérieur", "verb": "venir", "before": "Personne n'est encore là : ils ", "after": " probablement un peu plus tard ou ils ont oublié.", "ans": ["viendront"], "rule": "Ici, l'action est simplement future (pas antérieure à une autre action future) : futur simple → ils viendront."},
  {"id": "cj434", "lvl": 3, "tense": "Futur antérieur", "verb": "partir", "before": "Ne t'inquiète pas si le bureau est vide à 19 h : tout le monde ", "after": " déjà.", "ans": ["sera parti"], "rule": "Futur antérieur de supposition/constat dans le futur : « tout le monde sera parti »."},
  {"id": "cj435", "lvl": 3, "tense": "Futur antérieur", "verb": "écrire", "before": "Une fois qu'elle ", "after": " son discours, elle le répétera à voix haute.", "ans": ["aura écrit"], "rule": "Futur antérieur après « une fois que » : « elle aura » + participe passé « écrit »."},
  {"id": "cj436", "lvl": 3, "tense": "Futur antérieur", "verb": "voir", "before": "Quand tu ", "after": " ce paysage de tes propres yeux, tu comprendras pourquoi j'aime tant cette région.", "ans": ["auras vu"], "rule": "Futur antérieur après « quand » : « tu auras » + participe passé « vu »."},
  {"id": "cj437", "lvl": 3, "tense": "Subjonctif passé", "verb": "comprendre", "before": "Je suis content que vous ", "after": " l'importance de ce projet.", "ans": ["ayez compris"], "rule": "Subjonctif passé (action accomplie avant le sentiment présent) : « que vous ayez » + participe passé « compris »."},
  {"id": "cj438", "lvl": 3, "tense": "Subjonctif passé", "verb": "venir", "before": "C'est dommage que ta sœur ne ", "after": " pas avec toi hier soir.", "ans": ["soit venue"], "rule": "Subjonctif passé avec « être » : « qu'elle soit » + accord féminin singulier « venue »."},
  {"id": "cj439", "lvl": 3, "tense": "Subjonctif passé", "verb": "prendre", "before": "Bien qu'ils ", "after": " beaucoup de risques, leur entreprise a réussi.", "ans": ["aient pris"], "rule": "Subjonctif passé après « bien que » : « qu'ils aient » + participe passé « pris »."},
  {"id": "cj440", "lvl": 3, "tense": "Subjonctif passé", "verb": "oublier", "before": "Il est surprenant qu'elle ", "after": " un rendez-vous aussi important.", "ans": ["ait oublié"], "rule": "Subjonctif passé après « il est surprenant que » : « qu'elle ait » + participe passé « oublié »."},
  {"id": "cj441", "lvl": 3, "tense": "Subjonctif passé", "verb": "se perdre", "before": "Je crains que nos invités ", "after": " en cherchant la maison.", "ans": ["se soient perdus"], "rule": "Subjonctif passé d'un verbe pronominal : « qu'ils se soient » + accord masculin pluriel « perdus »."},
  {"id": "cj442", "lvl": 3, "tense": "Subjonctif passé", "verb": "dire", "before": "Je ne pense pas qu'il ", "after": " cela pour te blesser.", "ans": ["ait dit"], "rule": "Subjonctif passé après « je ne pense pas que » : « qu'il ait » + participe passé « dit »."},
  {"id": "cj443", "lvl": 3, "tense": "Subjonctif passé", "verb": "finir", "before": "Tu ne pourras pas sortir avant que tu ", "after": " tous tes devoirs.", "ans": ["aies fini"], "rule": "Subjonctif passé après « avant que » : « que tu aies » + participe passé « fini »."},
  {"id": "cj444", "lvl": 3, "tense": "Subjonctif passé", "verb": "naître", "before": "Bien qu'il ", "after": " à l'étranger, il parle français sans aucun accent.", "ans": ["soit né"], "rule": "Subjonctif passé de « naître » (auxiliaire « être ») : « qu'il soit né »."},
  {"id": "cj445", "lvl": 3, "tense": "Subjonctif passé", "verb": "s'apercevoir", "before": "Il semble que personne ne ", "after": " de la disparition du dossier.", "ans": ["se soit aperçu"], "rule": "Subjonctif passé de « s'apercevoir » : « que personne ne se soit aperçu »."},
  {"id": "cj446", "lvl": 3, "tense": "Subjonctif passé", "verb": "devoir", "before": "Je regrette que nous ", "after": " écourter notre séjour.", "ans": ["ayons dû"], "rule": "Subjonctif passé de « devoir » : « que nous ayons » + participe passé « dû »."},
  {"id": "cj447", "lvl": 3, "tense": "Subjonctif passé", "verb": "lire", "before": "C'est le meilleur livre que j'", "after": " cette année !", "ans": ["aie lu"], "rule": "Après un superlatif (« le meilleur... que »), on emploie le subjonctif : subjonctif passé → que j'aie lu."},
  {"id": "cj448", "lvl": 3, "tense": "Subjonctif passé", "verb": "voir", "before": "C'est la plus belle exposition que nous ", "after": " depuis longtemps.", "ans": ["ayons vue"], "rule": "Superlatif + subjonctif passé + accord avec le COD antéposé « la plus belle exposition » (fém. sing.) → que nous ayons vue."},
  {"id": "cj449", "lvl": 3, "tense": "Subjonctif présent", "verb": "vouloir", "before": "Il est rare qu'elle ", "after": " changer d'avis une fois sa décision prise.", "ans": ["veuille"], "rule": "Subjonctif irrégulier de « vouloir » : que je veuille, que tu veuilles, qu'il/elle veuille."},
  {"id": "cj450", "lvl": 3, "tense": "Subjonctif présent", "verb": "vouloir", "before": "J'espère que vous ne m'en ", "after": " pas de vous déranger si tard.", "ans": ["voudrez"], "rule": "Attention : « espérer que » à la forme affirmative est suivi de l'indicatif (futur simple ici), et non du subjonctif → vous m'en voudrez."},
  {"id": "cj451", "lvl": 3, "tense": "Subjonctif présent", "verb": "valoir", "before": "Quoi qu'il ", "after": ", cet objet a une grande valeur sentimentale pour moi.", "ans": ["vaille"], "rule": "Subjonctif irrégulier de « valoir » : radical « vaill- » au singulier → qu'il vaille."},
  {"id": "cj452", "lvl": 3, "tense": "Subjonctif présent", "verb": "boire", "before": "Il est recommandé que nous ", "after": " régulièrement pendant l'effort.", "ans": ["buvions"], "rule": "Subjonctif de « boire » : radical « boiv- » au singulier/3e plur., mais « buv- » avec nous/vous → que nous buvions."},
  {"id": "cj453", "lvl": 3, "tense": "Subjonctif présent", "verb": "croire", "before": "Bien que tu ne le ", "after": " pas, cette histoire est pourtant vraie !", "ans": ["croies"], "rule": "Subjonctif de « croire » : radical « croi- » au singulier (-e, -es, -e) et « croy- » à nous/vous (-ions, -iez) → que tu croies."},
  {"id": "cj454", "lvl": 3, "tense": "Subjonctif présent", "verb": "croire", "before": "Il est peu probable que nous ", "after": " à une telle coïncidence.", "ans": ["croyions"], "rule": "Subjonctif de « croire » avec « nous » : radical « croy- » + -ions → que nous croyions (avec -yi-)."},
  {"id": "cj455", "lvl": 3, "tense": "Subjonctif présent", "verb": "recevoir", "before": "Pourvu qu'ils ", "after": " notre lettre avant leur départ !", "ans": ["reçoivent"], "rule": "Subjonctif de « recevoir » : radical de « ils reçoiv-ent » (avec cédille) → qu'ils reçoivent."},
  {"id": "cj456", "lvl": 3, "tense": "Subjonctif présent", "verb": "recevoir", "before": "Il faut que nous ", "after": " ces candidats dès lundi matin.", "ans": ["recevions"], "rule": "Subjonctif de « recevoir » avec « nous » : radical « recev- » + -ions → que nous recevions."},
  {"id": "cj457", "lvl": 3, "tense": "Subjonctif présent", "verb": "s'asseoir", "before": "Attendez que tout le monde ", "after": " avant de commencer le discours.", "ans": ["s'asseye", "s'assoie"], "rule": "Subjonctif de « s'asseoir » : « qu'il s'asseye » (ou « qu'il s'assoie »)."},
  {"id": "cj458", "lvl": 3, "tense": "Subjonctif présent", "verb": "connaître", "before": "Je cherche quelqu'un qui ", "after": " bien le quartier.", "ans": ["connaisse"], "rule": "Subjonctif dans une relative exprimant un souhait/recherche : radical de « ils connaiss-ent » + -e → qui connaisse."},
  {"id": "cj459", "lvl": 3, "tense": "Subjonctif présent", "verb": "atteindre", "before": "Il faudrait que nous ", "after": " le refuge avant la tombée de la nuit.", "ans": ["atteignions"], "rule": "Subjonctif de « atteindre » : radical « atteign- » + -ions → que nous atteignions."},
  {"id": "cj460", "lvl": 3, "tense": "Subjonctif présent", "verb": "construire", "before": "La mairie souhaite qu'on ", "after": " une nouvelle piste cyclable.", "ans": ["construise"], "rule": "Subjonctif de « construire » : radical « construis- » + -e → qu'on construise."},
  {"id": "cj461", "lvl": 3, "tense": "Subjonctif présent", "verb": "souffrir", "before": "Je ne veux pas que tu ", "after": " inutilement.", "ans": ["souffres"], "rule": "Subjonctif de « souffrir » (comme le 1er groupe) : radical « souffr- » + -es → que tu souffres."},
  {"id": "cj462", "lvl": 3, "tense": "Subjonctif présent", "verb": "rire", "before": "J'aime que nous ", "after": " ensemble comme au premier jour.", "ans": ["riions"], "rule": "Subjonctif de « rire » avec « nous » : radical « ri- » + -ions → que nous riions (deux i consécutifs)."},
  {"id": "cj463", "lvl": 3, "tense": "Présent", "verb": "coudre", "before": "Ma grand-mère ", "after": " elle-même tous les boutons de nos chemises.", "ans": ["coud"], "rule": "Verbe « coudre » au présent : je couds, tu couds, il/elle coud (pas de -t), nous cousons, vous cousez, ils cousent."},
  {"id": "cj464", "lvl": 3, "tense": "Présent", "verb": "résoudre", "before": "Cette méthode ", "after": " efficacement le problème.", "ans": ["résout"], "rule": "Verbe « résoudre » au présent : je résous, tu résous, il/elle résout (avec -t), nous résolvons, vous résolvez, ils résolvent."},
  {"id": "cj465", "lvl": 3, "tense": "Présent", "verb": "bouillir", "before": "Retire la casserole du feu dès que l'eau ", "after": ".", "ans": ["bout"], "rule": "Verbe « bouillir » au présent : je bous, tu bous, il/elle bout, nous bouillons, vous bouillez, ils bouillent."},
  {"id": "cj466", "lvl": 3, "tense": "Présent", "verb": "fuir", "before": "À l'approche de l'orage, les oiseaux ", "after": " vers les arbres.", "ans": ["fuient"], "rule": "Verbe « fuir » au présent : je fuis, tu fuis, il fuit, nous fuyons, vous fuyez, ils fuient."},
  {"id": "cj467", "lvl": 3, "tense": "Présent", "verb": "valoir", "before": "Cette montre ancienne ", "after": " une petite fortune.", "ans": ["vaut"], "rule": "Verbe « valoir » au présent : je vaux, tu vaux, il/elle vaut (avec -x au singulier 1re/2e pers.), nous valons, vous valez, ils valent."},
  {"id": "cj468", "lvl": 3, "tense": "Présent", "verb": "s'asseoir", "before": "En général, je ", "after": " près de la fenêtre dans le train.", "ans": ["m'assieds", "m'assois"], "rule": "Verbe « s'asseoir » au présent : deux conjugaisons admises → je m'assieds (plus soutenu) ou je m'assois."},
  {"id": "cj469", "lvl": 3, "tense": "Présent", "verb": "interrompre", "before": "Excusez-moi si je vous ", "after": " en pleine réunion.", "ans": ["interromps"], "rule": "Verbe « interrompre » (et « rompre ») au présent : j'interromps, tu interromps, il interrompt (avec un -t à la 3e pers. du singulier)."},
  {"id": "cj470", "lvl": 3, "tense": "Présent", "verb": "distraire", "before": "La musique classique me ", "after": " quand je fais le ménage.", "ans": ["distrait"], "rule": "Verbe « distraire » au présent : je distrais, tu distrais, il distrait, nous distrayons, vous distrayez, ils distraient."},
  {"id": "cj471", "lvl": 3, "tense": "Futur simple", "verb": "acquérir", "before": "Avec ce diplôme, vous ", "after": " de nouvelles compétences.", "ans": ["acquerrez"], "rule": "Futur simple irrégulier de « acquérir » : radical « acquerr- » (deux r) + -ez → vous acquerrez."},
  {"id": "cj472", "lvl": 3, "tense": "Futur simple", "verb": "résoudre", "before": "Les ingénieurs ", "after": " cette panne d'ici demain matin.", "ans": ["résoudront"], "rule": "Futur simple de « résoudre » : radical « résoudr- » + -ont → ils résoudront."},
  {"id": "cj473", "lvl": 3, "tense": "Futur simple", "verb": "coudre", "before": "Demain, je ", "after": " l'ourlet de ce pantalon.", "ans": ["coudrai"], "rule": "Futur simple de « coudre » : radical « coudr- » + -ai → je coudrai."},
  {"id": "cj474", "lvl": 3, "tense": "Passé composé", "verb": "coudre", "before": "Elle ", "after": " une jolie poche sur son tablier.", "ans": ["a cousu"], "rule": "Verbe « coudre » au passé composé : participe passé « cousu » → elle a cousu."},
  {"id": "cj475", "lvl": 3, "tense": "Passé composé", "verb": "moudre", "before": "J'", "after": " des grains de café frais pour le petit-déjeuner.", "ans": ["ai moulu"], "rule": "Verbe « moudre » au passé composé : participe passé « moulu » → j'ai moulu."},
  {"id": "cj476", "lvl": 3, "tense": "Passé composé", "verb": "résoudre", "before": "Enfin, nous ", "after": " cette énigme difficile !", "ans": ["avons résolu"], "rule": "Verbe « résoudre » au passé composé : participe passé « résolu » → nous avons résolu."},
  {"id": "cj477", "lvl": 3, "tense": "Passé composé", "verb": "acquérir", "before": "Au fil des années, il ", "after": " une solide réputation.", "ans": ["a acquis"], "rule": "Verbe « acquérir » au passé composé : participe passé en -is (« acquis ») → il a acquis."},
  {"id": "cj478", "lvl": 3, "tense": "Passé composé", "verb": "convaincre", "before": "Ses arguments ", "after": " tous les membres du comité.", "ans": ["ont convaincu"], "rule": "Verbe « convaincre » au passé composé : participe passé « convaincu » → ils ont convaincu."},
  {"id": "cj479", "lvl": 3, "tense": "Passé composé", "verb": "se sourire", "before": "En se croisant dans la rue, les deux amies ", "after": ".", "ans": ["se sont souri"], "rule": "Attention : « sourire à quelqu'un » (COI). Le pronom « se » est COI, donc « souri » reste toujours invariable → elles se sont souri."},
  {"id": "cj480", "lvl": 3, "tense": "Passé composé", "verb": "se plaire", "before": "Dès leur arrivée à Taipei, ils ", "after": " dans cette ville.", "ans": ["se sont plu"], "rule": "Le participe passé « plu » (verbe plaire) est toujours invariable dans « se plaire » → ils se sont plu."},
  {"id": "cj481", "lvl": 3, "tense": "Passé composé", "verb": "se succéder", "before": "Plusieurs orateurs ", "after": " à la tribune ce matin.", "ans": ["se sont succédé"], "rule": "« Succéder à quelqu'un » : le pronom « se » est COI, donc « succédé » reste toujours invariable → ils se sont succédé."},
  {"id": "cj482", "lvl": 3, "tense": "Passé composé", "verb": "se laver", "before": "Avant de passer à table, les enfants ", "after": " les mains.", "ans": ["se sont lavé"], "rule": "Piège d'accord pronominal : « les mains » est le COD placé après le verbe (« se » est COI : laver les mains à soi-même), donc « lavé » reste invariable → se sont lavé les mains."},
  {"id": "cj483", "lvl": 3, "tense": "Passé composé", "verb": "se couper", "before": "En préparant les légumes, elle ", "after": " le doigt.", "ans": ["s'est coupé"], "rule": "« Le doigt » est le COD placé après le verbe (« s' » est COI), donc « coupé » ne s'accorde pas → elle s'est coupé le doigt."},
  {"id": "cj484", "lvl": 3, "tense": "Passé composé", "verb": "se réunir", "before": "Les membres de l'association ", "after": " hier soir pour voter le budget.", "ans": ["se sont réunis"], "rule": "Verbe pronominal « se réunir » : « se » est COD (réunir eux-mêmes), accord masculin pluriel → ils se sont réunis."},
  {"id": "cj485", "lvl": 3, "tense": "Passé simple", "verb": "dire", "before": "Alors, le sage ", "after": " quelques mots qui apaisèrent la foule.", "ans": ["dit"], "rule": "Passé simple de « dire » : je dis, tu dis, il/elle dit (identique au présent à l'écrit), nous dîmes, vous dîtes, ils dirent."},
  {"id": "cj486", "lvl": 3, "tense": "Passé simple", "verb": "mettre", "before": "Il ", "after": " la lettre dans son enveloppe et la cacheta.", "ans": ["mit"], "rule": "Passé simple de « mettre » : je mis, tu mis, il/elle mit, nous mîmes, vous mîtes, ils mirent."},
  {"id": "cj487", "lvl": 3, "tense": "Passé simple", "verb": "lire", "before": "Elle ", "after": " le message deux fois avant de répondre.", "ans": ["lut"], "rule": "Passé simple de « lire » : je lus, tu lus, il/elle lut, nous lûmes, vous lûtes, ils lurent."},
  {"id": "cj488", "lvl": 3, "tense": "Passé simple", "verb": "boire", "before": "Les voyageurs ", "after": " l'eau fraîche de la source.", "ans": ["burent"], "rule": "Passé simple de « boire » : je bus, tu bus, il but, nous bûmes, vous bûtes, ils burent."},
  {"id": "cj489", "lvl": 3, "tense": "Passé simple", "verb": "devoir", "before": "Face à la tempête, le navire ", "after": " faire demi-tour.", "ans": ["dut"], "rule": "Passé simple de « devoir » : je dus, tu dus, il dut (sans accent circonflexe, contrairement au participe passé « dû »)."},
  {"id": "cj490", "lvl": 3, "tense": "Passé simple", "verb": "vouloir", "before": "Il ", "after": " ouvrir la porte, mais elle était verrouillée.", "ans": ["voulut"], "rule": "Passé simple de « vouloir » : je voulus, tu voulus, il voulut, nous voulûmes, vous voulûtes, ils voulurent."},
  {"id": "cj491", "lvl": 3, "tense": "Passé simple", "verb": "recevoir", "before": "Ce jour-là, l'écrivain ", "after": " une lettre inattendue.", "ans": ["reçut"], "rule": "Passé simple de « recevoir » : je reçus, tu reçus, il reçut (avec cédille), nous reçûmes, vous reçûtes, ils reçurent."},
  {"id": "cj492", "lvl": 3, "tense": "Passé simple", "verb": "vivre", "before": "Ils ", "after": " heureux pendant de longues années.", "ans": ["vécurent"], "rule": "Passé simple irrégulier de « vivre » : je vécus, tu vécus, il vécut, nous vécûmes, vous vécûtes, ils vécurent."},
  {"id": "cj493", "lvl": 3, "tense": "Passé simple", "verb": "mourir", "before": "Le célèbre compositeur ", "after": " à Vienne en 1791.", "ans": ["mourut"], "rule": "Passé simple irrégulier de « mourir » : je mourus, tu mourus, il mourut, nous mourûmes, vous mourûtes, ils moururent."},
  {"id": "cj494", "lvl": 3, "tense": "Passé simple", "verb": "courir", "before": "Dès qu'elle entendit l'appel, elle ", "after": " vers la sortie.", "ans": ["courut"], "rule": "Passé simple de « courir » : je courus, tu courus, il/elle courut, nous courûmes, vous courûtes, ils coururent."},
  {"id": "cj495", "lvl": 3, "tense": "Passé simple", "verb": "partir", "before": "Nous ", "after": " dès l'aube avant le réveil du village.", "ans": ["partîmes"], "rule": "Passé simple de « partir » : je partis, tu partis, il partit, nous partîmes (avec accent circonflexe), vous partîtes, ils partirent."},
  {"id": "cj496", "lvl": 3, "tense": "Passé simple", "verb": "commencer", "before": "Le concert ", "after": " par une œuvre de Debussy.", "ans": ["commença"], "rule": "Passé simple du 1er groupe en -cer : cédille devant -a → il commença."},
  {"id": "cj497", "lvl": 3, "tense": "Gérondif", "verb": "prendre", "before": "En ", "after": " ce raccourci, vous gagnerez au moins dix minutes.", "ans": ["prenant"], "rule": "Gérondif = « en » + participe présent (radical de « nous pren-ons » + -ant) → en prenant."},
  {"id": "cj498", "lvl": 3, "tense": "Gérondif", "verb": "courir", "before": "Il s'est tordu la cheville en ", "after": " dans les escaliers.", "ans": ["courant"], "rule": "Gérondif de « courir » : « en » + radical « cour- » + -ant → en courant."},
  {"id": "cj499", "lvl": 3, "tense": "Participe présent", "verb": "pouvoir", "before": "Ne ", "after": " pas assister à la réunion, elle a envoyé son adjoint.", "ans": ["pouvant"], "rule": "Participe présent de « pouvoir » : radical de « nous pouv-ons » + -ant → pouvant."},
  {"id": "cj500", "lvl": 3, "tense": "Participe présent", "verb": "convaincre", "before": "Ses arguments, ", "after": " même les plus sceptiques, ont emporté l'adhésion.", "ans": ["convainquant"], "rule": "Participe présent de « convaincre » : le « c » devient « qu » devant -ant → convainquant (à distinguer de l'adjectif verbal « convaincant »)."}
];

const CJ_LEVELS = [
  {
    lvl: 1,
    name: 'Débutant',
    sub: 'Présent, passé composé, imparfait, futur proche & futur simple',
    badge: 'gA'
  },
  {
    lvl: 2,
    name: 'Intermédiaire',
    sub: 'Pronominaux, orthographe, conditionnel, plus-que-parfait, impératif & subjonctif courant',
    badge: 'gC'
  },
  {
    lvl: 3,
    name: 'Avancé',
    sub: 'Conditionnel passé, futur antérieur, subjonctif passé, concordance, irréguliers & passé simple',
    badge: 'gE'
  }
];

const CJ_ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'î', 'ï', 'ô', 'û', 'ù', 'ç', "'"];

let CJ = null;

function cjQuit() {
  CJ = null;
  render();
}

function cjNorm(s) {
  return String(s ?? '')
    .trim()
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s*'-\s*|\s*-\s*/g, '-')
    .replace(/\s*'\s*/g, "'");
}

function cjMatch(userVal, item) {
  const u = cjNorm(userVal);
  if (!u) return false;
  if (item.ans.some(a => cjNorm(a) === u)) return true;
  // Tolère si l'utilisateur répète le pronom élidé déjà écrit juste avant le trou (ex. "j'ai eu" pour "j'______ (avoir)")
  const m = item.before.match(/(?:^|\s)(j'|t'|s'|qu'|n'|m'|l')$/i);
  if (m) {
    const p = m[1].toLowerCase();
    if (item.ans.some(a => cjNorm(p + a) === u)) return true;
  }
  return false;
}

function cjMixTenses(list) {
  // Évite d'enchaîner deux fois le même temps d'affilée dans les 10 phrases
  const mixed = [];
  const rem = list.slice();
  while (rem.length) {
    const prevT = mixed.length ? mixed[mixed.length - 1].tense : '';
    let idx = rem.findIndex(x => x.tense !== prevT);
    if (idx < 0) idx = 0;
    mixed.push(rem.splice(idx, 1)[0]);
  }
  return mixed;
}

function cjPick10(lvl) {
  const pool = CJ_BANK.filter(x => x.lvl === lvl);
  const seen = new Set(S.cjSeen || []);
  let unseen = pool.filter(x => !seen.has(x.id));
  let chosen;
  if (unseen.length >= 10) {
    chosen = shuf(unseen.slice()).slice(0, 10);
  } else {
    const rest = shuf(pool.filter(x => seen.has(x.id))).slice(0, 10 - unseen.length);
    chosen = shuf([...unseen, ...rest]);
    // Réinitialise le cycle des phrases vues pour ce niveau
    const lvlIds = new Set(pool.map(x => x.id));
    S.cjSeen = (S.cjSeen || []).filter(id => !lvlIds.has(id));
  }
  return cjMixTenses(chosen);
}

function startCJ(reviewErrors) {
  let items = [];
  let lvl = S.cjLvl || 1;
  if (reviewErrors) {
    const missedSet = new Set(S.cjMissed || []);
    const pool = CJ_BANK.filter(x => missedSet.has(x.id));
    if (!pool.length) return;
    items = cjMixTenses(shuf(pool.slice()).slice(0, 10));
  } else {
    items = cjPick10(lvl);
  }
  if (!items.length) return;
  dd = '';
  CJ = {
    lvl,
    isErrReview: !!reviewErrors,
    items,
    i: 0,
    val: '',
    checked: false,
    ok: false,
    score: 0,
    res: []
  };
  render();
  setTimeout(() => {
    const inp = $('#cj-in');
    if (inp) inp.focus();
  }, 40);
}

function cjInsert(ch) {
  const inp = $('#cj-in');
  if (!inp || (CJ && CJ.checked)) return;
  const start = inp.selectionStart ?? inp.value.length;
  const end = inp.selectionEnd ?? inp.value.length;
  const v = inp.value;
  inp.value = v.slice(0, start) + ch + v.slice(end);
  if (CJ) CJ.val = inp.value;
  inp.focus();
  const pos = start + ch.length;
  inp.setSelectionRange(pos, pos);
}

function cjKey(ev) {
  if (ev.key === 'Enter') {
    ev.preventDefault();
    if (!CJ) return;
    if (!CJ.checked) cjCheck();
    else cjNext();
  }
}

function cjCheck() {
  if (!CJ || CJ.checked) return;
  const inp = $('#cj-in');
  const raw = inp ? inp.value : CJ.val;
  if (!String(raw || '').trim()) {
    if (inp) inp.focus();
    return;
  }
  CJ.val = raw;
  const item = CJ.items[CJ.i];
  const isOk = cjMatch(raw, item);
  CJ.checked = true;
  CJ.ok = isOk;
  if (isOk) CJ.score++;
  CJ.res.push({ item, user: raw.trim(), ok: isOk });

  // 1. Mémorise la phrase vue pour renouveler les prochains tests
  const seen = new Set(S.cjSeen || []);
  seen.add(item.id);
  S.cjSeen = [...seen];

  // 2. Met à jour la file d'erreurs à revoir et les phrases maîtrisées
  const missed = new Set(S.cjMissed || []);
  const mastered = new Set(S.cjMastered || []);
  if (isOk) {
    missed.delete(item.id);
    mastered.add(item.id);
  } else {
    missed.add(item.id);
  }
  S.cjMissed = [...missed];
  S.cjMastered = [...mastered];

  // 3. Statistiques par temps grammatical
  const byT = S.cjByTense || (S.cjByTense = {});
  const tRow = byT[item.tense] || (byT[item.tense] = { ok: 0, total: 0 });
  tRow.total++;
  if (isOk) tRow.ok++;

  // 4. Activité quotidienne (pour l'onglet Historique)
  const dayKey = dk(Date.now());
  const daily = S.cjDaily || (S.cjDaily = {});
  const dRow = daily[dayKey] || (daily[dayKey] = { n: 0, ok: 0 });
  dRow.n++;
  if (isOk) dRow.ok++;

  save();
  conjTestV();
  if (S.auto) speakText(item.before + item.ans[0] + item.after);
}

function cjNext() {
  if (!CJ) return;
  if (CJ.i + 1 >= CJ.items.length) {
    const st = S.cjStats || { tests: 0, total: 0, ok: 0, byLvl: {} };
    st.tests++;
    st.total += CJ.items.length;
    st.ok += CJ.score;
    if (!CJ.isErrReview) {
      const lk = String(CJ.lvl);
      const bl = st.byLvl[lk] || { tests: 0, total: 0, ok: 0 };
      bl.tests++;
      bl.total += CJ.items.length;
      bl.ok += CJ.score;
      st.byLvl[lk] = bl;
    }
    S.cjStats = st;
    save();
    CJ.i++;
    conjTestV();
    return;
  }
  CJ.i++;
  CJ.val = '';
  CJ.checked = false;
  CJ.ok = false;
  conjTestV();
  setTimeout(() => {
    const inp = $('#cj-in');
    if (inp) inp.focus();
  }, 40);
}

function cjSpeakCur() {
  if (!CJ || CJ.i >= CJ.items.length) return;
  const item = CJ.items[CJ.i];
  speakText(item.before + item.ans[0] + item.after);
}

function cjSpeakRes(idx) {
  if (!CJ || !CJ.res[idx]) return;
  const item = CJ.res[idx].item;
  speakText(item.before + item.ans[0] + item.after);
}

function cjRateColor(pct) {
  if (pct >= 80) return 'var(--gA)';
  if (pct >= 55) return 'var(--gC)';
  if (pct >= 35) return 'var(--gD)';
  return 'var(--gF)';
}

function conjV() {
  if (CJ) return conjTestV();
  setLock(false);
  const lvl = S.cjLvl || 1;
  const curInfo = CJ_LEVELS.find(x => x.lvl === lvl) || CJ_LEVELS[0];
  const st = S.cjStats || { tests: 0, total: 0, ok: 0, byLvl: {} };
  const pct = st.total ? Math.round((st.ok / st.total) * 100) : null;
  const masteredSet = new Set(S.cjMastered || []);
  const missedList = (S.cjMissed || []).filter(id => CJ_BANK.some(x => x.id === id));
  const byT = S.cjByTense || {};
  const tenseKeys = Object.keys(byT)
    .filter(k => byT[k] && byT[k].total > 0)
    .sort((a, b) => (byT[a].ok / byT[a].total) - (byT[b].ok / byT[b].total));

  $('#view').innerHTML = `<h1>Conjugaison</h1>
  <p class=mu>Conjugue le verbe à l'infinitif au temps demandé (${CJ_BANK.length} phrases disponibles hors ligne · règle expliquée à chaque vérification).</p>
  <h3>Niveau de difficulté</h3>
  <div class=cj-lvls>
    ${CJ_LEVELS.map(x => {
      const lvPool = CJ_BANK.filter(it => it.lvl === x.lvl);
      const lvMast = lvPool.filter(it => masteredSet.has(it.id)).length;
      const lvStat = (st.byLvl || {})[String(x.lvl)];
      const lvRate = lvStat && lvStat.total ? Math.round((lvStat.ok / lvStat.total) * 100) + ' % réussite' : '';
      return `
      <button class="cj-lvl${lvl === x.lvl ? ' on' : ''}" onclick="S.cjLvl=${x.lvl};save();conjV()">
        <div class=cj-lvl-hd>
          <span class="badge ${x.badge}">Niveau ${x.lvl}</span>
          <b>${esc(x.name)}</b>
          <span class=cj-lvl-cnt>${lvMast}/${lvPool.length}${lvRate ? ' · ' + lvRate : ''}</span>
        </div>
        <small>${esc(x.sub)}</small>
      </button>`;
    }).join('')}
  </div>
  <button class=go onclick="startCJ(false)">Commencer le test (10 phrases · ${esc(curInfo.name)})</button>
  ${missedList.length ? `
    <button class="btn cj-err-btn" onclick="startCJ(true)">
      <span>🔁 Revoir mes erreurs</span>
      <span class="badge gF">${pl(missedList.length, 'phrase')}</span>
    </button>
  ` : ''}
  ${st.total || Object.keys(byT).length ? `
    <h3>Progression en conjugaison</h3>
    <div class=grid2>
      <div class=st><span>Tests terminés</span><b>${st.tests}</b><small>${pl(st.total, 'phrase')}</small></div>
      <div class=st><span>Taux de réussite</span><b>${pct != null ? pct + ' %' : '–'}</b><small>${st.ok}/${st.total} bonnes réponses</small></div>
      <div class="st w"><span>Phrases maîtrisées</span><b>${masteredSet.size} / ${CJ_BANK.length}</b><small>${Math.round((masteredSet.size / CJ_BANK.length) * 100)} % de la banque de phrases</small></div>
    </div>
  ` : ''}
  ${tenseKeys.length ? `
    <div class=pn>
      <div class=hd><span>Réussite par temps</span><span class=mu style="font-weight:500">du plus fragile au mieux maîtrisé</span></div>
      <div class=cj-tlist>
        ${tenseKeys.map(t => {
          const r = byT[t];
          const tp = Math.round((r.ok / r.total) * 100);
          return `<div class=cj-trow>
            <div class=cj-trow-hd>
              <b>${esc(t)}</b>
              <span>${r.ok}/${r.total} · <b style="color:${cjRateColor(tp)}">${tp} %</b></span>
            </div>
            <div class=cj-tbar><i style="width:${tp}%;background:${cjRateColor(tp)}"></i></div>
          </div>`;
        }).join('')}
      </div>
    </div>
  ` : ''}`;
}

function conjTestV() {
  if (CJ.i >= CJ.items.length) return conjEndV();
  setLock(true);
  const item = CJ.items[CJ.i];
  const n = CJ.items.length;
  const p = ((CJ.i + (CJ.checked ? 1 : 0)) / n) * 100;
  const lvlObj = CJ_LEVELS.find(x => x.lvl === item.lvl) || CJ_LEVELS[0];

  const blankHtml = CJ.checked
    ? `<span class="cj-ans ${CJ.ok ? 'ok' : 'ko'}">${esc(item.ans[0])}</span>`
    : `<span class=cj-blank>______</span>`;

  const sentenceHtml = `<div class=cj-sent>${esc(item.before)}${blankHtml}${esc(item.after)}</div>`;

  const accentsHtml = !CJ.checked
    ? `<div class=cj-acc>${CJ_ACCENTS.map(ch => `<button type=button onclick="cjInsert(${ch === "'" ? `"'"` : `'${ch}'`})">${ch}</button>`).join('')}</div>`
    : '';

  const feedbackHtml = CJ.checked
    ? `<div class="cj-fb ${CJ.ok ? 'ok' : 'ko'}">
        <div class=cj-fb-hd>
          <b>${CJ.ok ? '✓ Bonne réponse !' : '✗ Réponse attendue : ' + esc(item.ans.join(' / '))}</b>
          <button class=ex-mini onclick="cjSpeakCur()" title="Écouter la phrase">🔊</button>
        </div>
        ${!CJ.ok ? `<div class=cj-your>Ta réponse : <span>${esc(CJ.val)}</span></div>` : ''}
        ${CJ.ok && item.ans.length > 1 ? `<div class=cj-alt>Variante acceptée : ${esc(item.ans.filter(a => cjNorm(a) !== cjNorm(CJ.val)).join(' / '))}</div>` : ''}
      </div>
      <div class=cj-rule>
        <div class=cj-rule-hd>📘 Règle de conjugaison · ${esc(item.tense)}</div>
        <div class=cj-rule-txt>${esc(item.rule)}</div>
      </div>`
    : '';

  const actionHtml = !CJ.checked
    ? `<button class=go style="margin-top:6px" onclick="cjCheck()">Vérifier</button>`
    : `<button class=go style="margin-top:6px" onclick="cjNext()">${CJ.i + 1 < n ? 'Phrase suivante →' : 'Voir le résultat'}</button>`;

  $('#view').innerHTML = `<div class=rv>
    <div class=top>
      <button class=x onclick="cjQuit()">✕</button>
      <div class=bar><i style="width:${p}%"></i></div>
      <span>${CJ.i + (CJ.checked ? 1 : 0)}/${n} · ${CJ.score} ✓</span>
    </div>
    <div class=cj-scroll>
      <div class=cj-card>
        <div class=cj-badges>
          ${CJ.isErrReview ? `<span class="badge gF">Rattrapage</span>` : ''}
          <span class="badge ${lvlObj.badge}">Niveau ${item.lvl}</span>
          <span class=cj-tense>${esc(item.tense)}</span>
        </div>
        <div class=cj-verb>Verbe : <b>${esc(item.verb)}</b></div>
        ${sentenceHtml}
        ${!CJ.checked ? `
          <input type=text id=cj-in class=cj-in placeholder="Écris le verbe conjugué…" value="${esc(CJ.val)}"
            autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
            oninput="if(CJ)CJ.val=this.value" onkeydown="cjKey(event)">
          ${accentsHtml}
        ` : ''}
      </div>
      ${feedbackHtml}
    </div>
    ${actionHtml}
  </div>`;
}

function conjEndV() {
  setLock(false);
  const n = CJ.items.length;
  const pct = Math.round((CJ.score / n) * 100);
  const bad = CJ.res.map((r, idx) => ({ ...r, idx })).filter(r => !r.ok);
  const okList = CJ.res.map((r, idx) => ({ ...r, idx })).filter(r => r.ok);
  const remMissed = (S.cjMissed || []).filter(id => CJ_BANK.some(x => x.id === id)).length;

  const renderItem = r => `
    <div class=cj-res-it>
      <div class=cj-res-top>
        <span class=cj-tense>${esc(r.item.tense)} · ${esc(r.item.verb)}</span>
        <button class=ex-mini onclick="cjSpeakRes(${r.idx})" title="Écouter">🔊</button>
      </div>
      <div class=cj-res-sent>${esc(r.item.before)}<b>${esc(r.item.ans[0])}</b>${esc(r.item.after)}</div>
      ${!r.ok ? `<div class=cj-your>Ta réponse : <span>${esc(r.user)}</span> · Attendu : <b>${esc(r.item.ans.join(' / '))}</b></div>` : ''}
      <div class=cj-res-rule>📘 ${esc(r.item.rule)}</div>
    </div>`;

  $('#view').innerHTML = `<div style="text-align:center">
    <h1 style="margin-top:18px">${CJ.score}/${n}</h1>
    <p class=mu>${pct} % de bonnes réponses · ${CJ.isErrReview ? 'Rattrapage des erreurs' : 'Niveau ' + CJ.lvl}</p>
  </div>
  ${bad.length ? `<h3>À revoir (${bad.length})</h3>${bad.map(renderItem).join('')}` : '<p class=mu style="text-align:center">Sans faute, bravo ! 🎉</p>'}
  ${okList.length ? `<h3>Réussies (${okList.length})</h3>${okList.map(renderItem).join('')}` : ''}
  ${remMissed ? `<button class="btn cj-err-btn" style="margin-top:14px" onclick="startCJ(true)"><span>🔁 Revoir mes erreurs restantes</span><span class="badge gF">${pl(remMissed, 'phrase')}</span></button>` : ''}
  <div class=wbtn style="margin-top:12px">
    <button onclick="cjQuit()">Retour</button>
    <button style="background:var(--ac);color:#fff" onclick="startCJ(false)">Nouveau test (10 phrases)</button>
  </div>`;
}
