(function () {
  var T = function (r) {
    return (
      '<table class=t>' +
      r
        .map(function (x) {
          return (
            '<tr>' +
            x
              .map(function (c) {
                return '<td>' + c + '</td>';
              })
              .join('') +
            '</tr>'
          );
        })
        .join('') +
      '</table>'
    );
  };
  var E = function (x) {
    return '<p class=ex>' + x + '</p>';
  };

  window.__dmGrammarI18n = {
    ui: {
      fr: {
        explainIn: 'Explications en :',
        exercises: 'Exercices',
        right: 'Exact !',
        retry: 'Réessayez.',
        sbSummary: 'Explication',
      },
      en: {
        explainIn: 'Explanations in:',
        exercises: 'Exercises',
        right: 'Correct!',
        retry: 'Try again.',
        sbSummary: 'Explanation',
      },
      de: {
        explainIn: 'Erklärungen auf:',
        exercises: 'Übungen',
        right: 'Richtig!',
        retry: 'Noch einmal versuchen.',
        sbSummary: 'Erklärung',
      },
    },
    g: {
      fr: {
        A1: [
          [
            'Sein et haben (être, avoir)',
            '<p><b>Comment ça fonctionne.</b> <b>Sein</b> (être) et <b>haben</b> (avoir) sont les deux verbes les plus importants en allemand. <b>Sein</b> indique qui ou comment est quelqu’un (nom, métier, origine, état). <b>Haben</b> indique ce que l’on possède (objets, famille, faim, temps). Les deux sont irréguliers et doivent être mémorisés. Ils serviront aussi plus tard pour former le passé (Perfekt).</p>' +
              T([
                ['ich bin', 'du bist', 'er/sie/es ist'],
                ['wir sind', 'ihr seid', 'sie/Sie sind'],
                ['ich habe', 'du hast', 'er/sie/es hat'],
                ['wir haben', 'ihr habt', 'sie/Sie haben'],
              ]) +
              E('Ich bin Anna. Ich habe einen Bruder.'),
          ],
          [
            'Le présent (Präsens)',
            '<p><b>Comment ça fonctionne.</b> En allemand, la terminaison du verbe indique qui fait l’action. Prenez l’infinitif (lernen), retirez <b>-en</b> pour obtenir le radical (lern-), puis ajoutez la terminaison correspondant au sujet. Une seule forme traduit à la fois « j’apprends » et « je suis en train d’apprendre ». Si le radical se termine par -t ou -d, on intercale un -e- : arbeiten → du arbeit<b>e</b>st, er arbeit<b>e</b>t.</p><p>Radical + terminaison : <b>-e, -st, -t, -en, -t, -en</b>. Certains verbes changent de voyelle avec <b>du</b> et <b>er/sie/es</b> : fahren → <b>fährst</b>, sprechen → <b>sprichst</b>, lesen → <b>liest</b>.</p>' +
              E('Ich lerne Deutsch. Er spricht gut Englisch.'),
          ],
          [
            'Noms, articles et pluriel',
            '<p><b>Comment ça fonctionne.</b> Chaque nom allemand a un genre : masculin, féminin ou neutre. Le genre ne suit pas toujours le sens logique (<i>das Mädchen</i>, la fille, est neutre) : il faut donc toujours apprendre chaque nom avec son article et l’écrire avec une majuscule.</p><p>Trois genres : <b>der</b> (m), <b>die</b> (f), <b>das</b> (n). Au pluriel, l’article défini est toujours <b>die</b>. Indéfini : ein / eine / ein. Négatif : kein / keine.</p><p>Terminaisons du pluriel : -e (Tag → Tage), -er (Kind → Kinder), -(e)n (Frau → Frauen), -s (Auto → Autos) ou tréma/Umlaut (Apfel → Äpfel).</p>',
          ],
          [
            'Ordre des mots et questions',
            '<p><b>Comment ça fonctionne.</b> L’ordre des mots en allemand est souple, mais une règle est absolue : le verbe conjugué occupe toujours la <b>2e position</b>. Le premier élément peut être le sujet, un moment ou un lieu. Si autre chose que le sujet ouvre la phrase, le sujet passe juste après le verbe : <i>Heute lerne ich</i> (jamais « Heute ich lerne »). Dans une question fermée (oui/non), le verbe est en position 1 ; dans une question en W, il suit immédiatement le mot interrogatif.</p><p>Affirmation : verbe en <b>position 2</b>. Questions oui/non : verbe en tête. Mots en W : wer, was, wo, woher, wohin, wann, wie, warum.</p>' +
              E('Heute lerne ich Deutsch. · Lernst du Deutsch? · Wo wohnst du?'),
          ],
          [
            'Nominatif et accusatif',
            '<p><b>Comment ça fonctionne.</b> Les cas indiquent la fonction du nom dans la phrase. Le <b>nominatif</b> répond à « Wer? / Was? » (le sujet qui fait l’action). L’<b>accusatif</b> répond à « Wen? / Was? » (le complément d’objet direct qui subit l’action). Exemple : <i>Wen kauft der Mann? → einen Apfel</i>. Au féminin, au neutre et au pluriel, les articles ne changent pas à l’accusatif ; seul le masculin singulier change.</p><p>Sujet = nominatif, COD = accusatif. Seul le masculin change : <b>der → den</b>, <b>ein → einen</b>, <b>mein → meinen</b>.</p>' +
              E('Der Mann kauft einen Apfel. Ich habe keinen Hund.'),
          ],
          [
            'La négation : nicht et kein',
            '<p><b>Comment ça fonctionne.</b> L’allemand utilise deux mots pour nier. On emploie <b>kein</b> devant un nom qui prendrait ein/eine ou aucun article : <i>Ich habe Zeit → Ich habe <b>keine</b> Zeit</i>. On emploie <b>nicht</b> pour tout le reste (verbes, adjectifs, noms avec der/mein). <b>Nicht</b> se place généralement en fin de phrase ou juste devant l’élément qu’il nie. <b>Kein</b> prend les mêmes terminaisons que ein : kein, keine, keinen.</p>' +
              E('Ich habe kein Auto. · Ich komme nicht. · Das ist nicht gut.'),
          ],
          [
            'Les verbes de modalité',
            '<p><b>Comment ça fonctionne.</b> Les verbes de modalité précisent l’attitude face à l’action : capacité (können), obligation (müssen), souhait ou intention (wollen, möchten). Le verbe modal conjugué reste en position 2 et le verbe principal va tout à la fin à l’infinitif (structure en cadre). Attention : les formes <i>ich</i> et <i>er/sie/es</i> sont identiques (ich kann, er kann).</p>' +
              T([
                ['können', 'ich kann', 'du kannst'],
                ['müssen', 'ich muss', 'du musst'],
                ['wollen', 'ich will', 'du willst'],
                ['möchten', 'ich möchte', 'du möchtest'],
              ]) +
              '<p>Verbe modal en position 2, infinitif en fin de phrase.</p>' +
              E('Ich kann gut schwimmen. Wir müssen jetzt gehen.'),
          ],
          [
            'Verbes séparables et prépositions de base',
            '<p><b>Comment ça fonctionne.</b> Beaucoup de verbes allemands ont une particule qui se détache au présent (auf-stehen, an-rufen, ein-kaufen, mit-kommen). La base verbale reste en position 2 et le préfixe passe à la fin de la phrase. À l’infinitif ou après un verbe modal, le verbe reste soudé. Les prépositions expriment le temps et le lieu.</p><p>Préfixe rejeté à la fin : <i>aufstehen → Ich stehe um 7 Uhr <b>auf</b></i>. Avec un modal : <i>Ich muss früh <b>aufstehen</b></i>.</p><p>Temps : <b>um</b> 8 Uhr, <b>am</b> Montag, <b>im</b> Juli. Lieu et direction : in, aus, nach (villes/pays), zu.</p>',
          ],
          [
            'Les articles possessifs (mein, dein …)',
            '<p><b>Comment ça fonctionne.</b> L’article possessif indique à qui appartient quelque chose. Le <b>possesseur</b> détermine la racine (mein, dein, sein…), et le <b>nom possédé</b> détermine la terminaison. « Ma sœur » se dit <i>meine Schwester</i> car <i>Schwester</i> est féminin. Attention : <b>sein</b> = son/sa (à lui), <b>ihr</b> = son/sa (à elle).</p>' +
              T([
                ['ich', 'mein'],
                ['du', 'dein'],
                ['er / es', 'sein'],
                ['sie', 'ihr'],
                ['wir', 'unser'],
                ['ihr', 'euer'],
                ['sie / Sie', 'ihr / Ihr'],
              ]) +
              '<p>Mêmes terminaisons que <b>ein/kein</b> : mein Vater, mein<b>e</b> Mutter, mein Kind, mein<b>e</b> Eltern. Masculin accusatif : mein<b>en</b> Vater.</p>' +
              E('Das ist meine Schwester. Ich liebe meinen Bruder.'),
          ],
          [
            'Pronoms personnels : nominatif et accusatif',
            '<p><b>Comment ça fonctionne.</b> Les pronoms remplacent un nom déjà connu. Utilisez le nominatif pour le sujet et l’accusatif pour le COD. Choisissez selon le genre grammatical du nom : <i>der Mann → er / ihn</i>, <i>die Frau → sie</i>, <i>das Kind → es</i>. À la 3e personne, seul <b>er → ihn</b> change à l’accusatif.</p>' +
              T([
                ['Nom.', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie / Sie'],
                ['Akk.', 'mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie / Sie'],
              ]) +
              E('Ich sehe ihn. Kennst du mich? Wir besuchen euch.'),
          ],
          [
            'L’impératif (donner des consignes)',
            '<p><b>Comment ça fonctionne.</b> L’impératif sert pour les ordres, demandes, conseils et consignes. Ajoutez <b>bitte</b> pour rester poli. Il existe une forme pour <b>du</b> (1 ami), <b>ihr</b> (plusieurs amis) et <b>Sie</b> (vouvoiement). Avec <b>Sie</b>, le verbe passe en 1re position suivi de Sie : <i>Kommen Sie!</i> Avec <b>du</b>, on garde seulement le radical.</p><p><b>du</b> : radical → Komm! Mach! · <b>ihr</b> : Kommt! Macht! · <b>Sie</b> : Kommen Sie! Machen Sie!</p><p>Formes irrégulières avec du : <b>Lies! Sprich! Nimm! Sei!</b> (sein : Sei, Seid, Seien Sie).</p>' +
              E('Sprich bitte langsam! Nehmen Sie Platz!'),
          ],
        ],
        A2: [
          [
            'Le Perfekt (passé oral)',
            '<p><b>haben/sein</b> en position 2 + <b>Partizip II</b> tout à la fin. Régulier : ge-…-t (gemacht). Irrégulier : ge-…-en (gegangen). On emploie <b>sein</b> pour un déplacement d’un point A à B ou un changement d’état (gehen, fahren, aufwachen), ainsi que pour sein et bleiben.</p>' +
              E('Ich habe Pizza gegessen. Wir sind nach Berlin gefahren.'),
          ],
          [
            'Le datif (Dativ)',
            T([['der → dem', 'das → dem', 'die → der', 'die (pl.) → den + n']]) +
              '<p>Prépositions toujours suivies du datif : <b>aus, bei, mit, nach, seit, von, zu</b>. Verbes au datif : helfen, gefallen, gehören, danken.</p>' +
              E('Ich fahre mit dem Bus. Das Buch gehört meiner Schwester.'),
          ],
          [
            'Les prépositions mixtes (Wechselpräpositionen)',
            '<p><b>an, auf, in, über, unter, vor, hinter, neben, zwischen</b>. Question <b>Wo?</b> (position fixe) → datif. Question <b>Wohin?</b> (déplacement/direction) → accusatif.</p>' +
              E('Das Buch liegt auf dem Tisch. · Ich lege das Buch auf den Tisch.'),
          ],
          [
            'Präteritum de sein, haben et des modaux',
            T([
              ['sein', 'war', 'hatte (haben)'],
              ['können', 'konnte', 'musste (müssen)'],
              ['wollen', 'wollte', 'durfte (dürfen)'],
            ]) + E('Gestern war ich krank. Ich konnte nicht kommen.'),
          ],
          [
            'Conjonctions et propositions subordonnées',
            '<p><b>und, oder, aber, denn</b> ne modifient pas l’ordre des mots. <b>weil, dass, wenn, ob</b> rejettent le verbe conjugué tout à la <b>fin</b> de la subordonnée.</p>' +
              E('Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.'),
          ],
          [
            'Verbes pronominaux et impératif',
            '<p>Pronominaux : ich wasche <b>mich</b>, du freust <b>dich</b>, er interessiert <b>sich</b>.</p><p>Impératif : <b>du</b> → Komm! · <b>ihr</b> → Kommt! · <b>Sie</b> → Kommen Sie!</p>',
          ],
          [
            'Le comparatif et le superlatif',
            '<p>Comparatif : -er (schneller). Superlatif : <b>am</b> …-sten (am schnellsten). Irréguliers : gut – besser – am besten ; viel – mehr – am meisten ; gern – lieber – am liebsten. Utilisez <b>als</b> pour la supériorité/différence et <b>(so) … wie</b> pour l’égalité.</p>',
          ],
          [
            'Déclinaison de l’adjectif (introduction)',
            '<p>Après <b>ein</b> au nominatif : ein gut<b>er</b> Mann, eine gut<b>e</b> Frau, ein gut<b>es</b> Kind. Après <b>der/die/das</b> : souvent -e (der gute Mann). Masculin accusatif : einen gut<b>en</b> Mann.</p>',
          ],
          [
            'Dire l’heure (die Uhrzeit)',
            '<p><b>Comment ça fonctionne.</b> L’allemand distingue deux usages. La forme <b>officielle</b> (trains, rendez-vous, radio, bureaux) utilise les 24 heures : heure puis minutes. La forme <b>courante</b> utilise les 12 heures avec <b>Viertel, halb, vor</b> et <b>nach</b>. Question : <b>Wie spät ist es?</b> ou <b>Wie viel Uhr ist es?</b> Pour l’heure d’un événement : <b>Um wie viel Uhr …?</b> → <b>um</b> 8 Uhr.</p>' +
              T([
                ['', '<b>Officiel</b>', '<b>Courant</b>'],
                ['8.00', 'acht Uhr', 'acht Uhr'],
                ['8.10', 'acht Uhr zehn', 'zehn nach acht'],
                ['8.15', 'acht Uhr fünfzehn', 'Viertel nach acht'],
                ['8.30', 'acht Uhr dreißig', 'halb neun'],
                ['8.45', 'acht Uhr fünfundvierzig', 'Viertel vor neun'],
                ['8.50', 'acht Uhr fünfzig', 'zehn vor neun'],
                ['15.40', 'fünfzehn Uhr vierzig', 'zwanzig vor vier'],
              ]) +
              '<p><b>Attention :</b> <b>halb neun</b> signifie 8 h 30 (une demi-heure <i>avant</i> neuf heures), jamais 9 h 30 !</p><p>Prépositions : <b>um</b> 8 Uhr (à), <b>von</b> 9 <b>bis</b> 17 Uhr (de … à), <b>ab</b> 10 Uhr (à partir de), <b>gegen</b> 12 Uhr (vers), <b>vor / nach</b> dem Essen (avant / après).</p>' +
              E('Der Zug fährt um 14.35 Uhr. · Wir treffen uns um halb acht. · Das Büro ist von 8 bis 16 Uhr geöffnet.'),
          ],
        ],
        B1: [
          [
            'Le Präteritum (passé écrit)',
            '<p>Régulier : radical + <b>-te</b> (machte, sagte). Irrégulier : changement de voyelle (ging, kam, sah). Employé dans les récits, la presse et les rapports ; à l’oral, le Perfekt reste la norme.</p>' +
              E('Er kam nach Hause und machte das Licht an.'),
          ],
          [
            'Le Plusquamperfekt (antériorité)',
            '<p><b>hatte/war</b> + Partizip II pour une action antérieure à un autre événement déjà situé dans le passé.</p>' +
              E('Nachdem ich gegessen hatte, ging ich spazieren.'),
          ],
          [
            'Autres subordonnées essentielles',
            '<p>Verbe conjugué à la fin après <b>als</b> (événement unique au passé), <b>wenn</b> (répété ou futur), <b>obwohl, damit, bevor, nachdem, während, falls, sobald, seit(dem)</b>.</p>' +
              E('Als ich klein war, wohnten wir in Köln. Ich spare, damit ich reisen kann.'),
          ],
          [
            'Les propositions relatives',
            T([
              ['m', 'f', 'n', 'pl'],
              ['der', 'die', 'das', 'die'],
              ['den', 'die', 'das', 'die'],
              ['dem', 'der', 'dem', 'denen'],
            ]) +
              E('Der Mann, <b>der</b> dort steht, ist mein Lehrer. Das ist die Frau, <b>der</b> ich geholfen habe.'),
          ],
          [
            'Déclinaison de l’adjectif (tous les cas)',
            T([
              ['', 'm', 'f', 'n', 'pl'],
              ['Nom.', '-e / -er', '-e', '-e / -es', '-en / -e'],
              ['Akk.', '-en', '-e', '-e / -es', '-en / -e'],
              ['Dat.', '-en', '-en', '-en', '-en'],
              ['Gen.', '-en', '-en', '-en', '-en'],
            ]) +
              '<p>À gauche du slash : après der/die/das. À droite : après ein/aucun article.</p>',
          ],
          [
            'Le génitif (Genitiv)',
            '<p>der Hund <b>des Mannes</b>, die Tasche <b>der Frau</b>. Les noms masculins et neutres prennent <b>-(e)s</b>. Prépositions courantes : <b>wegen, trotz, während, statt</b>.</p>',
          ],
          [
            'Konjunktiv II (souhaits, politesse)',
            '<p><b>würde</b> + infinitif, ou les formes directes hätte, wäre, könnte, müsste, dürfte.</p>' +
              E('Könnten Sie mir helfen? Wenn ich Zeit hätte, würde ich kommen.'),
          ],
          [
            'Passif, Futur I et infinitive avec zu',
            '<p>Passif présent : <b>wird</b> + Partizip II → Das Haus wird gebaut.</p><p>Futur I : <b>werden</b> + infinitif (projets, suppositions) → Er wird bald kommen.</p><p>Infinitive avec zu : Ich habe keine Lust, früh aufzustehen. But avec <b>um … zu</b> : Ich lerne, um … zu arbeiten.</p>',
          ],
          [
            'Verbes avec prépositions fixes',
            '<p>Apprenez toujours verbe + préposition + cas ensemble : warten <b>auf</b> + Akk., sich freuen <b>auf</b> + Akk., sich interessieren <b>für</b> + Akk., denken <b>an</b> + Akk., teilnehmen <b>an</b> + Dat. Question et reprise pronominale : <b>Worauf</b> wartest du? – Ich warte <b>darauf</b>.</p>',
          ],
        ],
        B2: [
          [
            'Le passif à tous les temps',
            T([
              ['Präsens', 'wird gemacht'],
              ['Präteritum', 'wurde gemacht'],
              ['Perfekt', 'ist gemacht worden'],
              ['avec modal', 'muss gemacht werden'],
              ['Zustandspassiv', 'ist gemacht (résultat)'],
            ]),
          ],
          [
            'Konjunktiv II du passé (regret / irréel)',
            '<p><b>hätte/wäre</b> + Partizip II pour exprimer une situation irréelle ou un regret dans le passé.</p>' +
              E('Wenn ich früher gekommen wäre, hätte ich ihn getroffen.'),
          ],
          [
            'Konjunktiv I (discours indirect)',
            '<p>Utilisé dans la presse et les rapports : er <b>sei</b>, er <b>habe</b>, er <b>komme</b>. Si la forme est identique à l’indicatif, on utilise le Konjunktiv II.</p>' +
              E('Der Minister sagte, er sei überzeugt und habe keine Zweifel.'),
          ],
          [
            'Participes employés comme adjectifs',
            '<p>Partizip I (-d, action en cours) : das lachen<b>de</b> Kind. Partizip II (action accomplie) : der gelesen<b>e</b> Brief. Les deux prennent les terminaisons normales d’adjectif.</p>',
          ],
          [
            'Les connecteurs logiques (Konnektoren)',
            '<p>Position 1 + verbe conjugué : <b>deshalb, deswegen, trotzdem, dennoch, außerdem, folglich, sonst</b>. Connecteurs doubles : <b>zwar … aber, einerseits … andererseits, entweder … oder, sowohl … als auch, weder … noch, nicht nur … sondern auch</b>.</p>' +
              E('Es regnete. Trotzdem gingen wir spazieren.'),
          ],
          [
            'Verbes de modalité subjectifs (probabilité)',
            '<p><b>Er muss krank sein</b> (certitude) · <b>Er dürfte krank sein</b> (probablement) · <b>Er kann krank sein</b> (peut-être) · <b>Er soll krank sein</b> (on dit que / rumeur).</p>',
          ],
          [
            'Style nominal et style verbal',
            '<p>Les verbes deviennent des noms à l’écrit soutenu : Wenn man <b>anmeldet</b> → <b>bei der Anmeldung</b> ; weil es <b>regnet</b> → <b>wegen des Regens</b>. Entraînez-vous à passer d’un style à l’autre.</p>',
          ],
        ],
        C1: [
          [
            'Participes étendus (Erweiterte Partizipialattribute)',
            '<p>Toute une proposition qualificative vient se placer entre l’article et le nom.</p>' +
              E('Die <b>vom Chef gestern unterschriebene</b> Rechnung ist bezahlt.'),
          ],
          [
            'Locutions verbo-nominales (Funktionsverbgefüge)',
            '<p>Expressions académiques et journalistiques figées : <b>in Betracht ziehen, zur Entscheidung kommen, Kritik üben, zur Verfügung stellen, in Kraft treten</b>.</p>',
          ],
          [
            'Formes alternatives au passif (Passiversatz)',
            '<p><b>man</b> macht · <b>sich lassen + inf.</b> (Das lässt sich machen) · <b>sein + zu + inf.</b> (Das ist zu machen) · suffixes <b>-bar / -lich</b> (machbar, verständlich).</p>',
          ],
          [
            'Les particules modales (Modalpartikeln)',
            '<p><b>doch, mal, ja, eben, halt, wohl, eigentlich, schon</b> nuancent le ton et l’attitude du locuteur, ex. : <i>Komm <b>doch</b> mal vorbei! · Das ist <b>ja</b> toll!</i></p>',
          ],
          [
            'Prépositions de registre soutenu',
            '<p>Avec le génitif : <b>aufgrund, angesichts, infolge, bezüglich, hinsichtlich, anstelle, innerhalb, außerhalb, mithilfe</b>.</p>' +
              E('Angesichts der Lage bleibt das Büro geschlossen.'),
          ],
          [
            'Conditionnelles et concessives sans wenn',
            '<p>Inversion en tête de phrase : <b>Hätte</b> ich Zeit, würde ich kommen. · <b>Sollte</b> er anrufen, sag ihm Bescheid. · <b>Je</b> mehr ich lerne, <b>desto</b> besser verstehe ich. · <b>als ob</b> + Konjunktiv II.</p>',
          ],
          [
            'Phrases complexes et mise en relief',
            '<p>Utilisez <b>sodass, indem, ohne dass, anstatt dass, insofern als</b>. Pour insister, placez un complément en 1re position : <b>Diesen Plan</b> habe ich nie gesehen. Ordre classique au milieu de phrase : Temps → Cause → Manière → Lieu (TeKaMoLo).</p>',
          ],
        ],
      },
      de: {
        A1: [
          [
            'sein und haben',
            '<p><b>So funktioniert es.</b> <b>Sein</b> und <b>haben</b> sind die wichtigsten deutschen Verben. <b>Sein</b> beschreibt Identität, Beruf, Herkunft oder Gefühle. <b>Haben</b> drückt Besitz, Familie, Hunger oder Zeit aus. Beide sind unregelmäßig und sollten sicher gelernt werden – später bilden sie auch das Perfekt.</p>' +
              T([
                ['ich bin', 'du bist', 'er/sie/es ist'],
                ['wir sind', 'ihr seid', 'sie/Sie sind'],
                ['ich habe', 'du hast', 'er/sie/es hat'],
                ['wir haben', 'ihr habt', 'sie/Sie haben'],
              ]) +
              E('Ich bin Anna. Ich habe einen Bruder.'),
          ],
          [
            'Präsens (Gegenwart)',
            '<p><b>So funktioniert es.</b> Die Verbendung zeigt, wer handelt. Nimm den Infinitiv (lernen), streiche <b>-en</b> für den Stamm (lern-) und hänge die Personalendung an. Endet der Stamm auf -t oder -d, kommt ein zusätzliches -e- dazu: arbeiten → du arbeit<b>e</b>st, er arbeit<b>e</b>t.</p><p>Stamm + Endung: <b>-e, -st, -t, -en, -t, -en</b>. Bei <b>du</b> und <b>er/sie/es</b> wechseln manche Verben den Vokal: fahren → <b>fährst</b>, sprechen → <b>sprichst</b>, lesen → <b>liest</b>.</p>' +
              E('Ich lerne Deutsch. Er spricht gut Englisch.'),
          ],
          [
            'Nomen, Artikel und Plural',
            '<p><b>So funktioniert es.</b> Jedes deutsche Nomen hat ein grammatisches Geschlecht (Genus): maskulin, feminin oder neutral. Das Geschlecht folgt nicht immer der Bedeutung (<i>das Mädchen</i> ist neutral). Lerne jedes Nomen immer zusammen mit seinem Artikel und schreibe Nomen groß.</p><p>Bestimmt: <b>der</b> (m), <b>die</b> (f), <b>das</b> (n), Plural immer <b>die</b>. Unbestimmt: ein / eine / ein. Negation: kein / keine.</p><p>Pluralendungen: -e (Tag → Tage), -er (Kind → Kinder), -(e)n (Frau → Frauen), -s (Auto → Autos) oder Umlaut (Apfel → Äpfel).</p>',
          ],
          [
            'Satzbau und Fragesätze',
            '<p><b>So funktioniert es.</b> Im deutschen Aussagesatz steht das konjugierte Verb immer auf <b>Position 2</b>. Auf Position 1 kann das Subjekt, eine Zeit oder ein Ort stehen. Steht dort kein Subjekt, rückt das Subjekt direkt hinter das Verb: <i>Heute lerne ich</i> (nicht „Heute ich lerne“). Bei Ja/Nein-Fragen steht das Verb auf Position 1, bei W-Fragen direkt nach dem Fragewort.</p><p>Aussage: Verb auf <b>Position 2</b>. Ja/Nein-Frage: Verb zuerst. W-Fragewörter: wer, was, wo, woher, wohin, wann, wie, warum.</p>' +
              E('Heute lerne ich Deutsch. · Lernst du Deutsch? · Wo wohnst du?'),
          ],
          [
            'Nominativ und Akkusativ',
            '<p><b>So funktioniert es.</b> Kasus zeigen die Rolle des Nomens im Satz. Der <b>Nominativ</b> fragt „Wer?“ oder „Was?“ (Subjekt). Der <b>Akkusativ</b> fragt „Wen?“ oder „Was?“ (direktes Objekt). Beispiel: <i>Wen kauft der Mann? → einen Apfel</i>. Feminin, Neutral und Plural bleiben im Akkusativ gleich; nur Maskulin Singular ändert sich.</p><p>Nur Maskulin ändert sich: <b>der → den</b>, <b>ein → einen</b>, <b>mein → meinen</b>.</p>' +
              E('Der Mann kauft einen Apfel. Ich habe keinen Hund.'),
          ],
          [
            'Verneinung: nicht und kein',
            '<p><b>So funktioniert es.</b> <b>kein</b> verneint Nomen mit ein/eine oder ohne Artikel: <i>Ich habe Zeit → Ich habe <b>keine</b> Zeit</i>. <b>nicht</b> verneint Verben, Adjektive, Ortsangaben oder Nomen mit der/mein. <b>nicht</b> steht meist am Satzende oder direkt vor dem verneinten Wort. <b>kein</b> dekliniert wie ein: kein, keine, keinen.</p>' +
              E('Ich habe kein Auto. · Ich komme nicht. · Das ist nicht gut.'),
          ],
          [
            'Modalverben',
            '<p><b>So funktioniert es.</b> Modalverben drücken Fähigkeit (können), Notwendigkeit (müssen) oder Wunsch/Absicht (wollen, möchten) aus. Das Modalverb steht konjugiert auf Position 2, der Infinitiv steht am Satzende (Satzklammer). Wichtig: <i>ich</i> und <i>er/sie/es</i> sind identisch (ich kann, er kann).</p>' +
              T([
                ['können', 'ich kann', 'du kannst'],
                ['müssen', 'ich muss', 'du musst'],
                ['wollen', 'ich will', 'du willst'],
                ['möchten', 'ich möchte', 'du möchtest'],
              ]) +
              '<p>Modalverb auf Position 2, Infinitiv am Satzende.</p>' +
              E('Ich kann gut schwimmen. Wir müssen jetzt gehen.'),
          ],
          [
            'Trennbare Verben und Basis-Präpositionen',
            '<p><b>So funktioniert es.</b> Viele deutsche Verben haben eine betonte Vorsilbe (auf-stehen, an-rufen, ein-kaufen, mit-kommen). Im Präsens bleibt das Verb auf Position 2, das Präfix wandert ans Satzende. Im Infinitiv oder mit Modalverb bleibt das Verb zusammen.</p><p>Präfix am Ende: <i>aufstehen → Ich stehe um 7 Uhr <b>auf</b></i>. Mit Modalverb: <i>Ich muss früh <b>aufstehen</b></i>.</p><p>Zeit: <b>um</b> 8 Uhr, <b>am</b> Montag, <b>im</b> Juli. Ort und Richtung: in, aus, nach (Städte, Länder), zu.</p>',
          ],
          [
            'Possessivartikel (mein, dein …)',
            '<p><b>So funktioniert es.</b> Possessivartikel zeigen Besitz. Der <b>Besitzer</b> bestimmt das Grundwort (mein, dein, sein…), das folgende <b>Nomen</b> bestimmt die Endung. „My sister“ heißt <i>meine Schwester</i>, weil Schwester feminin ist. Merkhilfe: <b>sein</b> (mask./neutr. Besitzer), <b>ihr</b> (fem. Besitzerin).</p>' +
              T([
                ['ich', 'mein'],
                ['du', 'dein'],
                ['er / es', 'sein'],
                ['sie', 'ihr'],
                ['wir', 'unser'],
                ['ihr', 'euer'],
                ['sie / Sie', 'ihr / Ihr'],
              ]) +
              '<p>Endungen wie <b>ein/kein</b>: mein Vater, mein<b>e</b> Mutter, mein Kind, mein<b>e</b> Eltern. Akkusativ maskulin: mein<b>en</b> Vater.</p>' +
              E('Das ist meine Schwester. Ich liebe meinen Bruder.'),
          ],
          [
            'Personalpronomen: Nominativ und Akkusativ',
            '<p><b>So funktioniert es.</b> Pronomen ersetzen bekannte Nomen. Nominativ nutzt man für das Subjekt, Akkusativ für das direkte Objekt. Das Pronomen richtet sich nach dem Genus des Nomens: <i>der Mann → er / ihn</i>, <i>die Frau → sie</i>, <i>das Kind → es</i>. In der 3. Person ändert sich nur <b>er → ihn</b>.</p>' +
              T([
                ['Nom.', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie / Sie'],
                ['Akk.', 'mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie / Sie'],
              ]) +
              E('Ich sehe ihn. Kennst du mich? Wir besuchen euch.'),
          ],
          [
            'Imperativ (Aufforderungen)',
            '<p><b>So funktioniert es.</b> Der Imperativ wird für Bitten, Ratschläge und Anweisungen genutzt. Mit <b>bitte</b> klingt er höflich. Es gibt Formen für <b>du</b> (eine vertraute Person), <b>ihr</b> (mehrere vertraute Personen) und <b>Sie</b> (höflich). Bei <b>Sie</b> steht das Verb auf Position 1 gefolgt von Sie: <i>Kommen Sie!</i> Bei <b>du</b> nutzt man den Verbstamm.</p><p><b>du</b>: Komm! Mach! · <b>ihr</b> : Kommt! Macht! · <b>Sie</b> : Kommen Sie! Machen Sie!</p><p>Unregelmäßige du-Formen: <b>Lies! Sprich! Nimm! Sei!</b> (sein: Sei, Seid, Seien Sie).</p>' +
              E('Sprich bitte langsam! Nehmen Sie Platz!'),
          ],
        ],
        A2: [
          [
            'Perfekt (gesprochene Vergangenheit)',
            '<p><b>haben/sein</b> auf Position 2 + <b>Partizip II</b> am Satzende. Regelmäßig: ge-…-t (gemacht). Unregelmäßig: ge-…-en (gegangen). Man verwendet <b>sein</b> bei Ortswechsel und Zustandswechsel (gehen, fahren, aufwachen) sowie bei sein und bleiben.</p>' +
              E('Ich habe Pizza gegessen. Wir sind nach Berlin gefahren.'),
          ],
          [
            'Dativ',
            T([['der → dem', 'das → dem', 'die → der', 'die (Pl.) → den + n']]) +
              '<p>Präpositionen immer mit Dativ: <b>aus, bei, mit, nach, seit, von, zu</b>. Typische Dativverben: helfen, gefallen, gehören, danken.</p>' +
              E('Ich fahre mit dem Bus. Das Buch gehört meiner Schwester.'),
          ],
          [
            'Wechselpräpositionen',
            '<p><b>an, auf, in, über, unter, vor, hinter, neben, zwischen</b>. Frage <b>Wo?</b> (Position/Ort) → Dativ. Frage <b>Wohin?</b> (Bewegung/Richtung) → Akkusativ.</p>' +
              E('Das Buch liegt auf dem Tisch. · Ich lege das Buch auf den Tisch.'),
          ],
          [
            'Präteritum von sein, haben und Modalverben',
            T([
              ['sein', 'war', 'hatte (haben)'],
              ['können', 'konnte', 'musste (müssen)'],
              ['wollen', 'wollte', 'durfte (dürfen)'],
            ]) + E('Gestern war ich krank. Ich konnte nicht kommen.'),
          ],
          [
            'Konjunktionen und Nebensätze',
            '<p><b>und, oder, aber, denn</b> ändern die Wortstellung nicht. <b>weil, dass, wenn, ob</b> schicken das konjugierte Verb ans <b>Satzende</b>.</p>' +
              E('Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.'),
          ],
          [
            'Reflexive Verben und Imperativ',
            '<p>Reflexiv: ich wasche <b>mich</b>, du freust <b>dich</b>, er interessiert <b>sich</b>.</p><p>Imperativ: <b>du</b> → Komm! · <b>ihr</b> → Kommt! · <b>Sie</b> → Kommen Sie!</p>',
          ],
          [
            'Steigerung (Komparativ & Superlativ)',
            '<p>Komparativ: -er (schneller). Superlativ: <b>am</b> -sten (am schnellsten). Unregelmäßig: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten. Vergleiche: <b>als</b> bei Unterschieden, <b>(so) … wie</b> bei Gleichheit.</p>',
          ],
          [
            'Adjektivdeklination (Einführung)',
            '<p>Nach <b>ein</b> im Nominativ: ein gut<b>er</b> Mann, eine gut<b>e</b> Frau, ein gut<b>es</b> Kind. Nach <b>der/die/das</b>: meist -e (der gute Mann). Akkusativ maskulin: einen gut<b>en</b> Mann.</p>',
          ],
          [
            'Die Uhrzeit angeben',
            '<p><b>So funktioniert es.</b> Im Deutschen gibt es zwei Systeme. Die <b>offizielle</b> Zeit (Züge, Termine, Radio, Behörden) nutzt 24 Stunden: erst Stunden, dann Minuten. Die <b>Alltagszeit</b> nutzt 12 Stunden mit <b>Viertel, halb, vor</b> und <b>nach</b>. Frage: <b>Wie spät ist es?</b> / <b>Wie viel Uhr ist es?</b> Für Termine: <b>Um wie viel Uhr …?</b> → <b>um</b> 8 Uhr.</p>' +
              T([
                ['', '<b>Offiziell</b>', '<b>Alltag</b>'],
                ['8.00', 'acht Uhr', 'acht Uhr'],
                ['8.10', 'acht Uhr zehn', 'zehn nach acht'],
                ['8.15', 'acht Uhr fünfzehn', 'Viertel nach acht'],
                ['8.30', 'acht Uhr dreißig', 'halb neun'],
                ['8.45', 'acht Uhr fünfundvierzig', 'Viertel vor neun'],
                ['8.50', 'acht Uhr fünfzig', 'zehn vor neun'],
                ['15.40', 'fünfzehn Uhr vierzig', 'zwanzig vor vier'],
              ]) +
              '<p><b>Achtung:</b> <b>halb neun</b> bedeutet 8.30 Uhr (eine halbe Stunde <i>vor</i> neun), nicht 9.30 Uhr!</p><p>Präpositionen: <b>um</b> 8 Uhr, <b>von</b> 9 <b>bis</b> 17 Uhr, <b>ab</b> 10 Uhr, <b>gegen</b> 12 Uhr, <b>vor / nach</b> dem Essen.</p>' +
              E('Der Zug fährt um 14.35 Uhr. · Wir treffen uns um halb acht. · Das Büro ist von 8 bis 16 Uhr geöffnet.'),
          ],
        ],
        B1: [
          [
            'Präteritum (schriftliche Vergangenheit)',
            '<p>Regelmäßig: Stamm + <b>-te</b> (machte, sagte). Unregelmäßig: Vokalwechsel (ging, kam, sah). Typisch für Geschichten, Nachrichten und Berichte; im Gespräch bleibt das Perfekt Standard.</p>' +
              E('Er kam nach Hause und machte das Licht an.'),
          ],
          [
            'Plusquamperfekt (Vorvergangenheit)',
            '<p><b>hatte/war</b> + Partizip II beschreibt eine Handlung, die vor einem anderen Ereignis in der Vergangenheit lag.</p>' +
              E('Nachdem ich gegessen hatte, ging ich spazieren.'),
          ],
          [
            'Weitere Nebensätze',
            '<p>Das konjugierte Verb steht am Ende nach <b>als</b> (einmalig in der Vergangenheit), <b>wenn</b> (wiederholt oder Zukunft), <b>obwohl, damit, bevor, nachdem, während, falls, sobald, seit(dem)</b>.</p>' +
              E('Als ich klein war, wohnten wir in Köln. Ich spare, damit ich reisen kann.'),
          ],
          [
            'Relativsätze',
            T([
              ['m', 'f', 'n', 'Pl.'],
              ['der', 'die', 'das', 'die'],
              ['den', 'die', 'das', 'die'],
              ['dem', 'der', 'dem', 'denen'],
            ]) +
              E('Der Mann, <b>der</b> dort steht, ist mein Lehrer. Das ist die Frau, <b>der</b> ich geholfen habe.'),
          ],
          [
            'Adjektivdeklination (alle Kasus)',
            T([
              ['', 'm', 'f', 'n', 'Pl.'],
              ['Nom.', '-e / -er', '-e', '-e / -es', '-en / -e'],
              ['Akk.', '-en', '-e', '-e / -es', '-en / -e'],
              ['Dat.', '-en', '-en', '-en', '-en'],
              ['Gen.', '-en', '-en', '-en', '-en'],
            ]) +
              '<p>Links vom Schrägstrich: nach der/die/das. Rechts: nach ein oder ohne Artikel.</p>',
          ],
          [
            'Genitiv',
            '<p>der Hund <b>des Mannes</b>, die Tasche <b>der Frau</b>. Maskuline und neutrale Nomen erhalten <b>-(e)s</b>. Wichtige Präpositionen: <b>wegen, trotz, während, statt</b>.</p>',
          ],
          [
            'Konjunktiv II (Wünsche, Höflichkeit)',
            '<p><b>würde</b> + Infinitiv oder direkte Formen: hätte, wäre, könnte, müsste, dürfte.</p>' +
              E('Könnten Sie mir helfen? Wenn ich Zeit hätte, würde ich kommen.'),
          ],
          [
            'Passiv, Futur I und Infinitiv mit zu',
            '<p>Passiv Präsens: <b>wird</b> + Partizip II → Das Haus wird gebaut.</p><p>Futur I: <b>werden</b> + Infinitiv (Pläne, Vermutungen) → Er wird bald kommen.</p><p>Infinitiv mit zu: Ich habe keine Lust, früh aufzustehen. Zweck mit <b>um … zu</b>: Ich lerne, um … zu arbeiten.</p>',
          ],
          [
            'Verben mit Präpositionen',
            '<p>Verb + Präposition + Kasus immer gemeinsam lernen: warten <b>auf</b> + Akk., sich freuen <b>auf</b> + Akk., sich interessieren <b>für</b> + Akk., denken <b>an</b> + Akk., teilnehmen <b>an</b> + Dat. Frage und Antwort: <b>Worauf</b> wartest du? – Ich warte <b>darauf</b>.</p>',
          ],
        ],
        B2: [
          [
            'Passiv in allen Zeitformen',
            T([
              ['Präsens', 'wird gemacht'],
              ['Präteritum', 'wurde gemacht'],
              ['Perfekt', 'ist gemacht worden'],
              ['mit Modalverb', 'muss gemacht werden'],
              ['Zustandspassiv', 'ist gemacht (Ergebnis)'],
            ]),
          ],
          [
            'Konjunktiv II der Vergangenheit',
            '<p><b>hätte/wäre</b> + Partizip II drückt irreale Situationen oder Bedauern in der Vergangenheit aus.</p>' +
              E('Wenn ich früher gekommen wäre, hätte ich ihn getroffen.'),
          ],
          [
            'Konjunktiv I (indirekte Rede)',
            '<p>Verwendet in Nachrichten und Berichten: er <b>sei</b>, er <b>habe</b>, er <b>komme</b>. Stimmt die Form mit dem Indikativ überein, nutzt man den Konjunktiv II.</p>' +
              E('Der Minister sagte, er sei überzeugt und habe keine Zweifel.'),
          ],
          [
            'Partizipien als Adjektive',
            '<p>Partizip I (-d, gleichzeitig/aktiv): das lachen<b>de</b> Kind. Partizip II (abgeschlossen/passiv): der gelesen<b>e</b> Brief. Beide erhalten normale Adjektivendungen.</p>',
          ],
          [
            'Konnektoren (Satzverbindungen)',
            '<p>Position 1 + Verb: <b>deshalb, deswegen, trotzdem, dennoch, außerdem, folglich, sonst</b>. Zweiteilige Konnektoren: <b>zwar … aber, einerseits … andererseits, entweder … oder, sowohl … als auch, weder … noch, nicht nur … sondern auch</b>.</p>' +
              E('Es regnete. Trotzdem gingen wir spazieren.'),
          ],
          [
            'Modalverben für Vermutungen',
            '<p><b>Er muss krank sein</b> (sichere Annahme) · <b>Er dürfte krank sein</b> (wahrscheinlich) · <b>Er kann krank sein</b> (möglich) · <b>Er soll krank sein</b> (man sagt / Gerücht).</p>',
          ],
          [
            'Nominalstil und Verbalstil',
            '<p>In formellen Texten werden Verben zu Nomen: Wenn man <b>anmeldet</b> → <b>bei der Anmeldung</b>; weil es <b>regnet</b> → <b>wegen des Regens</b>. Übe das Umformen in beide Richtungen.</p>',
          ],
        ],
        C1: [
          [
            'Erweiterte Partizipialattribute',
            '<p>Eine ganze Wortgruppe steht zwischen Artikel und Nomen.</p>' +
              E('Die <b>vom Chef gestern unterschriebene</b> Rechnung ist bezahlt.'),
          ],
          [
            'Funktionsverbgefüge',
            '<p>Feste gehobene Wendungen: <b>in Betracht ziehen, zur Entscheidung kommen, Kritik üben, zur Verfügung stellen, in Kraft treten</b>.</p>',
          ],
          [
            'Passiversatzformen',
            '<p><b>man</b> macht · <b>sich lassen + Inf.</b> (Das lässt sich machen) · <b>sein + zu + Inf.</b> (Das ist zu machen) · Adjektive auf <b>-bar / -lich</b> (machbar, verständlich).</p>',
          ],
          [
            'Modalpartikeln',
            '<p><b>doch, mal, ja, eben, halt, wohl, eigentlich, schon</b> färben Tonfall und Haltung, z. B. <i>Komm <b>doch</b> mal vorbei! · Das ist <b>ja</b> toll!</i></p>',
          ],
          [
            'Gehobene Präpositionen',
            '<p>Mit Genitiv: <b>aufgrund, angesichts, infolge, bezüglich, hinsichtlich, anstelle, innerhalb, außerhalb, mithilfe</b>.</p>' +
              E('Angesichts der Lage bleibt das Büro geschlossen.'),
          ],
          [
            'Bedingungs- und Konzessivsätze ohne wenn',
            '<p>Inversion am Satzanfang: <b>Hätte</b> ich Zeit, würde ich kommen. · <b>Sollte</b> er anrufen, sag ihm Bescheid. · <b>Je</b> mehr ich lerne, <b>desto</b> besser verstehe ich. · <b>als ob</b> + Konjunktiv II.</p>',
          ],
          [
            'Komplexe Sätze und Hervorhebung',
            '<p>Nutze <b>sodass, indem, ohne dass, anstatt dass, insofern als</b>. Zur Betonung rückt ein Satzteil auf Position 1: <b>Diesen Plan</b> habe ich nie gesehen. Reihenfolge im Mittelfeld: Zeit → Grund → Art und Weise → Ort (TeKaMoLo).</p>',
          ],
        ],
      },
    },
    sb: {
      fr: {
        A1: {
          title: 'telc / Goethe A1 · Sprachbausteine (Quotidien & cours)',
          intro: 'Choisissez le mot correct pour chaque trou.',
          items: [
            '1re personne du singulier : ich wohne.',
            'Pour une heure précise, on utilise « um ».',
            'Zeit est féminin (die Zeit) → keine Zeit.',
            'Après un verbe modal (möchte), l’infinitif va à la fin.',
            'Pour les jours de la semaine, on utilise « am ».',
          ],
        },
        A2: {
          title: 'telc A2 · Sprachbausteine (Logement & rendez-vous)',
          intro: 'Complétez cet e-mail formel avec la bonne forme grammaticale.',
          items: [
            'danken für + accusatif.',
            '« weil » rejette le verbe conjugué tout à la fin.',
            'Question Wo? → beim Arzt (bei dem Arzt).',
            'Jour de la semaine → am Donnerstag.',
            'sich freuen (ich freue mich).',
          ],
        },
        B1: {
          title: 'telc B1 · Sprachbausteine (Candidature & travail)',
          intro: 'Exercice à trous type B1 sur les connecteurs, prépositions et terminaisons.',
          items: [
            'Partizip II de lesen : gelesen.',
            'sich interessieren für + accusatif.',
            '« da » indique une cause déjà connue.',
            'Präteritum de sein : ich war.',
            'Condition ou souhait présent/futur : wenn.',
          ],
        },
        B2: {
          title: 'telc B2 · Sprachbausteine (Monde du travail & société)',
          intro: 'Lacunes de niveau examen sur les connecteurs, le passif et la nominalisation.',
          items: [
            'Préposition du génitif « infolge » + der Digitalisierung.',
            'Infinitif passif avec modal : können erledigt werden.',
            'Connecteur en deux parties : einerseits … andererseits.',
            'hinweisen auf → adverbe pronominal darauf.',
            'Équivalent du passif : sich lassen + infinitif.',
          ],
        },
        C1: {
          title: 'telc C1 Hochschule · Sprachbausteine (Sciences & langue)',
          intro: 'Lacunes avancées sur les locutions verbo-nominales, attributs participiaux et syntaxe soutenue.',
          items: [
            'Expression figée : im Rahmen der Studie (dans le cadre de l’étude).',
            '« durch » exige l’accusatif (den Wandel) ; wegen/aufgrund exigent le génitif.',
            'Locution verbo-nominale : etwas in Betracht ziehen (envisager qqch).',
            'Condition : sofern nicht (tant que des données plus précises manquent).',
            'L’antécédent est « das Phänomen » (neutre) → génitif singulier : dessen.',
          ],
        },
      },
      en: {
        A1: {
          title: 'telc / Goethe A1 · Sprachbausteine (Daily Life & Course)',
          intro: 'Choose the right word for each gap.',
          items: [
            '1st person singular: ich wohne.',
            'Clock times take the preposition “um”.',
            'Zeit is feminine (die Zeit) → keine Zeit.',
            'After a modal verb (möchte), the infinitive moves to the end.',
            'Days of the week take “am”.',
          ],
        },
        A2: {
          title: 'telc A2 · Sprachbausteine (Housing & Appointment)',
          intro: 'Complete the formal email with the matching grammatical form.',
          items: [
            'danken für + accusative.',
            '“weil” sends the conjugated verb to the end.',
            'Location Wo? → beim Arzt (bei dem Arzt).',
            'Day of the week → am Donnerstag.',
            'sich freuen (ich freue mich).',
          ],
        },
        B1: {
          title: 'telc B1 · Sprachbausteine (Application & Career)',
          intro: 'Typical B1 cloze practice on connectors, prepositions, and endings.',
          items: [
            'Past participle (Partizip II) of lesen: gelesen.',
            'sich interessieren für + accusative.',
            '“da” introduces a known reason.',
            'Simple past (Präteritum) of sein: ich war.',
            'Present/future condition or wish: wenn.',
          ],
        },
        B2: {
          title: 'telc B2 · Sprachbausteine (Work & Society)',
          intro: 'Exam-level gaps testing connectors, passive voice, and nominal style.',
          items: [
            'Genitive preposition “infolge” + der Digitalisierung.',
            'Passive infinitive with modal: können erledigt werden.',
            'Two-part connector: einerseits … andererseits.',
            'hinweisen auf → pronominal adverb darauf.',
            'Passive alternative: sich lassen + infinitive.',
          ],
        },
        C1: {
          title: 'telc C1 Hochschule · Sprachbausteine (Research & Academic Style)',
          intro: 'Advanced cloze items on light verb constructions, participial modifiers, and syntax.',
          items: [
            'Fixed phrase: im Rahmen der Studie (within the framework of the study).',
            '“durch” takes accusative (den Wandel); wegen/aufgrund require genitive.',
            'Light verb construction: etwas in Betracht ziehen (to consider).',
            'Condition: sofern nicht (unless / as long as no more precise data exist).',
            'The antecedent is “das Phänomen” (neuter) → genitive singular: dessen.',
          ],
        },
      },
    },
  };
})();
