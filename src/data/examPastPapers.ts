import { type AppLang } from '../lib/progressStore';

export type ExamBoardId = 'goethe' | 'telc' | 'osd';
export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type ExamModuleId = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';

export interface ExamModulePdf {
  id: string;
  title: string;
  url: string;
  sizeLabel?: string;
}

export interface ExamModuleAudio {
  id: string;
  title: string;
  url: string;
  durationLabel?: string;
}

export interface ReadingPassageBlock {
  title?: string;
  subtitle?: string;
  meta?: string;
  paragraphs: Array<{ lead?: string; text: string }>;
  footerNote?: string;
}

export interface ReadingChoiceQuestion {
  num: number;
  prompt: string;
  options: Array<{ key: string; label: string }>;
  correctKey: string;
}

export interface ReadingAdItem {
  letter: string;
  title: string;
  lines: string[];
  contact?: string;
  isExampleUsed?: boolean;
}

export interface ReadingExamPart {
  id: string;
  partTitle: string;
  durationLabel: string;
  instruction: string;
  contextLine?: string;
  kind: 'binary' | 'mcq' | 'matching';
  example?: {
    numLabel: string;
    prompt: string;
    answerLabel: string;
  };
  /** Optional sub-sections (used when a Teil has multiple texts like Teil 2, or single block) */
  sections?: Array<{
    passageFirst?: boolean;
    passage?: ReadingPassageBlock;
    example?: {
      numLabel: string;
      prompt: string;
      options?: Array<{ key: string; label: string }>;
      answerLabel: string;
    };
    questions: ReadingChoiceQuestion[];
  }>;
  /** Used by Teil 3 matching ads */
  ads?: ReadingAdItem[];
  matchingOptions?: string[];
  questions?: ReadingChoiceQuestion[];
}

export interface ReadingExamPaper {
  setLabel?: string;
  paperTitle: string;
  parts: ReadingExamPart[];
}

export interface ListeningQuestion {
  num: number;
  prompt: string;
  kind: 'binary' | 'mcq' | 'speaker';
  options: Array<{ key: string; label: string }>;
  correctKey: string;
}

export interface ListeningTaskGroup {
  groupTitle?: string;
  isExample?: boolean;
  exampleItems?: Array<{
    numLabel: string;
    prompt: string;
    options: Array<{ key: string; label: string }>;
    answerKey: string;
  }>;
  questions: ListeningQuestion[];
}

export interface ListeningExamPart {
  id: string;
  partTitle: string;
  durationLabel: string;
  audioUrl?: string;
  startSeconds: number;
  endSeconds?: number;
  instruction: string;
  contextLine?: string;
  kind: 'paired' | 'mcq' | 'binary' | 'speaker';
  speakerColumns?: Array<{ key: string; label: string }>;
  example?: {
    numLabel: string;
    prompt: string;
    options?: Array<{ key: string; label: string }>;
    answerKey: string;
  };
  groups?: ListeningTaskGroup[];
  questions?: ListeningQuestion[];
}

export interface ListeningExamPaper {
  setLabel?: string;
  paperTitle: string;
  audioUrl: string;
  audioTitle: string;
  parts: ListeningExamPart[];
}

export interface WritingExamPart {
  id: string;
  partTitle: string;
  durationLabel: string;
  targetWords: number;
  wordTargetLabel: string;
  formatLabel: string;
  situationLines: string[];
  bulletPoints?: string[];
  guestbookQuote?: {
    siteUrl: string;
    boardTitle: string;
    timestamp: string;
    author: string;
    text: string;
  };
  closingInstructions: string[];
  criteria: string[];
  sampleAnswer: string;
}

export interface WritingExamPaper {
  setLabel?: string;
  paperTitle: string;
  totalDurationLabel: string;
  taskSheetImageUrl?: string;
  answerSheetPdfUrl?: string;
  parts: WritingExamPart[];
}

export interface SpeakingExamSlide {
  slideNumber: number;
  headerTheme: string;
  quote?: string;
  slideTitle: string;
  instruction: string;
}

export interface SpeakingExamTopic {
  id: string;
  label: string;
  title: string;
  quote: string;
  slides: SpeakingExamSlide[];
  samplePresentation: string;
  partnerFollowUpScenario: string;
}

export interface SpeakingExamPart {
  id: string;
  partTitle: string;
  subtitle: string;
  durationLabel: string;
  durationSeconds: number;
  leadInstructions: string[];
  planningCardTitle?: string;
  planningPoints?: string[];
  topics?: SpeakingExamTopic[];
  partnerTasks?: Array<{
    heading: string;
    bullets: string[];
  }>;
  usefulPhrases: Array<{
    groupTitle: string;
    phrases: string[];
  }>;
  sampleTitle: string;
  sampleTranscript?: string;
  practiceScenario: string;
  starterPrompt: string;
}

export interface SpeakingExamPaper {
  setLabel?: string;
  paperTitle: string;
  totalDurationLabel: string;
  candidateSheetPdfUrl?: string;
  parts: SpeakingExamPart[];
}

export interface ExamModuleAssets {
  pdfs: ExamModulePdf[];
  audios: ExamModuleAudio[];
  readingPaper?: ReadingExamPaper;
  readingPapers?: ReadingExamPaper[];
  listeningPaper?: ListeningExamPaper;
  listeningPapers?: ListeningExamPaper[];
  writingPaper?: WritingExamPaper;
  writingPapers?: WritingExamPaper[];
  speakingPaper?: SpeakingExamPaper;
  speakingPapers?: SpeakingExamPaper[];
}

export interface ExamBoardMeta {
  id: ExamBoardId;
  shortName: string;
  fullName: string;
  description: Record<AppLang, string>;
}

export interface ExamPastPaperEntry {
  board: ExamBoardId;
  level: CefrLevel;
  title: string;
  moduleMedia: Record<ExamModuleId, ExamModuleAssets>;
}

export const EXAM_BOARD_ORDER: ExamBoardId[] = ['goethe', 'telc', 'osd'];
export const CEFR_LEVEL_ORDER: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const EXAM_MODULE_ORDER: ExamModuleId[] = ['lesen', 'hoeren', 'schreiben', 'sprechen'];

export const EXAM_LEVEL_NAMES: Record<CefrLevel, Record<AppLang, string>> = {
  A1: { en: 'Beginner', fr: 'Débutant', de: 'Anfänger' },
  A2: { en: 'Elementary', fr: 'Élémentaire', de: 'Grundlagen' },
  B1: { en: 'Intermediate', fr: 'Intermédiaire', de: 'Mittelstufe' },
  B2: { en: 'Upper Intermediate', fr: 'Avancé B2', de: 'Gute Mittelstufe' },
  C1: { en: 'Advanced', fr: 'Supérieur C1', de: 'Oberstufe' },
};

export const EXAM_BOARDS: Record<ExamBoardId, ExamBoardMeta> = {
  goethe: {
    id: 'goethe',
    shortName: 'Goethe',
    fullName: 'Goethe-Zertifikat',
    description: {
      en: 'Select a level (A1–C1) below to open its four exam modules.',
      fr: 'Choisissez un niveau (A1–C1) ci-dessous pour ouvrir ses quatre modules.',
      de: 'Wähle ein Niveau (A1–C1), um die vier Prüfungsmodule zu öffnen.',
    },
  },
  telc: {
    id: 'telc',
    shortName: 'telc',
    fullName: 'telc Deutsch',
    description: {
      en: 'Select a level (A1–C1) below to open its four exam modules.',
      fr: 'Choisissez un niveau (A1–C1) ci-dessous pour ouvrir ses quatre modules.',
      de: 'Wähle ein Niveau (A1–C1), um die vier Prüfungsmodule zu öffnen.',
    },
  },
  osd: {
    id: 'osd',
    shortName: 'ÖSD',
    fullName: 'ÖSD Zertifikat',
    description: {
      en: 'Select a level (A1–C1) below to open its four exam modules.',
      fr: 'Choisissez un niveau (A1–C1) ci-dessous pour ouvrir ses quatre modules.',
      de: 'Wähle ein Niveau (A1–C1), um die vier Prüfungsmodule zu öffnen.',
    },
  },
};

const LEVEL_TITLES: Record<ExamBoardId, Record<CefrLevel, string>> = {
  goethe: {
    A1: 'Goethe-Zertifikat A1',
    A2: 'Goethe-Zertifikat A2',
    B1: 'Goethe-Zertifikat B1',
    B2: 'Goethe-Zertifikat B2',
    C1: 'Goethe-Zertifikat C1',
  },
  telc: {
    A1: 'telc Deutsch A1',
    A2: 'telc Deutsch A2',
    B1: 'telc Deutsch B1',
    B2: 'telc Deutsch B2',
    C1: 'telc Deutsch C1',
  },
  osd: {
    A1: 'ÖSD Zertifikat A1',
    A2: 'ÖSD Zertifikat A2',
    B1: 'ÖSD Zertifikat B1',
    B2: 'ÖSD Zertifikat B2',
    C1: 'ÖSD Zertifikat C1',
  },
};

const GOETHE_B1_LESEN_PAPER: ReadingExamPaper = {
  setLabel: 'Modellsatz 1',
  paperTitle: 'ZERTIFIKAT B1 · LESEN · MODELLSATZ',
  parts: [
    {
      id: 'teil-1',
      partTitle: 'Teil 1',
      durationLabel: 'Arbeitszeit: 10 Minuten',
      instruction:
        'Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen Richtig oder Falsch?',
      kind: 'binary',
      sections: [
        {
          passageFirst: true,
          passage: {
            title: 'SusannesAlltagsBlog.at',
            subtitle: 'Mein Alltag, meine Gedanken, mein Leben ...',
            meta: 'Donnerstag, den 23. Juni',
            paragraphs: [
              {
                text: 'Was mir heute passiert ist, das glaubt mir keiner: Als ich zu Mittag nichts ahnend in der Küche beim Kochen stand, läutete mein Handy. Eine Frauenstimme erklärte mir, dass meine Brieftasche in der Bankfiliale abgegeben worden war und ich sie dort abholen könnte. Mir wurde ganz heiß – mir war noch gar nicht aufgefallen, dass sie fehlte. Und ich hatte ja auch noch relativ viel Bargeld eingesteckt! Schnell holte ich meine Handtasche hervor und suchte nach der Brieftasche. Es stimmte! Auch nach längerem Kramen in der Tasche konnte ich sie nicht finden. Mein Geld war tatsächlich verschwunden!',
              },
              {
                text: 'Ich machte mich also auf den Weg zur Bank und überlegte, wo ich meine Brieftasche liegen gelassen hatte: Sicherlich im Supermarkt an der Kasse. Jedenfalls kam ich bei der Bank an und war schon gespannt darauf zu erfahren, wo meine Brieftasche gefunden worden war und natürlich, ob etwas fehlte. Die Bankangestellte teilte mir mit, dass ein junger Mann die Brieftasche abgegeben hatte. Er hatte sie auf dem Parkplatz vor dem Supermarkt gefunden und wollte sie eigentlich ins Fundbüro bringen – wie man es in so einem Fall eben macht. Der Weg dorthin war für ihn zu weit und so suchte er nach einer anderen Möglichkeit, mir die Brieftasche zurückzugeben. Das muss man sich einmal vorstellen: Er war so clever, dass er auf der Bankomatkarte nach meinem und dem Namen meiner Bank suchte … Die Bank würde ja die Kontaktdaten zu meinem Namen haben und könnte mich so anrufen. Er fuhr in die nächste Filiale meiner Bank und dank der Computervernetzung der Filialen konnte meine Telefonnummer schnell herausgefunden werden. Da stand ich nun mit meiner Brieftasche, die mir beim Verlassen des Supermarktes aus der Handtasche gerutscht sein muss. Zum Glück war alles noch da! Ich bin sooo froh, dass diese Episode so gut ausgegangen ist.',
              },
              {
                text: 'Nun weiß ich leider gar nicht, wie ich dem ehrlichen Finder danken kann. Vielleicht liest er ja diesen Blogeintrag oder es liest ihn jemand, dem er die Geschichte erzählt hat: „Vielen, vielen Dank, lieber Finder!“',
              },
              {
                text: 'Bis bald\neure Susanne',
              },
            ],
          },
          example: {
            numLabel: 'Beispiel 0',
            prompt: 'Zu Mittag klingelte Susannes Telefon.',
            answerLabel: 'Richtig',
          },
          questions: [
            {
              num: 1,
              prompt: 'Erst durch den Anruf bemerkte Susanne das Fehlen ihrer Brieftasche.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 2,
              prompt: 'Susanne glaubte, die Brieftasche beim Bezahlen vergessen zu haben.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 3,
              prompt: 'Der Finder hatte die Brieftasche ins Fundbüro gebracht.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 4,
              prompt: 'Die Telefonnummer der Bank war in der Brieftasche.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 5,
              prompt: 'In Susannes Brieftasche fehlte nichts.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 6,
              prompt: 'Susanne konnte dem Finder persönlich für seine Ehrlichkeit danken.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
          ],
        },
      ],
    },
    {
      id: 'teil-2',
      partTitle: 'Teil 2',
      durationLabel: 'Arbeitszeit: 20 Minuten',
      instruction:
        'Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      kind: 'mcq',
      sections: [
        {
          passageFirst: true,
          passage: {
            title: 'Ein Dorf für grüne Energie',
            subtitle: 'Das Dorf Feldheim in Brandenburg macht sich unabhängig von Öl und Kohle.',
            paragraphs: [
              {
                text: 'Seit Kurzem deckt das Dorf seinen kompletten Strombedarf und drei Viertel des Wärmebedarfs durch moderne Energien. „Das funktioniert mithilfe einer modernen Anlage für Bio-Gas“, erklärt der Diplom-Physiker Eckhard Meier. „Da kommen Abfall von den Tieren, Getreide und Holz rein und werden erwärmt. Ein Motor verbrennt das Gas und erzeugt dabei Wärme. Der Motor treibt dann einen Generator an, der Strom produziert.“',
              },
              {
                text: 'Entstanden ist die Idee des „Bio-Energiedorfs“ an der Universität Göttingen. Ziel der Wissenschaftler war es zu zeigen, dass es möglich ist, ein Dorf komplett mit erneuerbaren Energien zu versorgen und damit einen Beitrag zum Klimaschutz zu leisten. Tatsächlich: Die Bio-Gasanlage erzeugt jährlich doppelt so viel Strom wie die Gemeinde verbraucht. Der Rest wird in das Stromnetz abgegeben und kostenlos anderen Dörfern zur Verfügung gestellt. Passt das Konzept auch für andere Dörfer? „Im Prinzip schon“, meint Eckhard Meier. Die technischen Anlagen könnten an anderen Orten genauso aufgebaut werden – der Raumbedarf ist gering. Man benötigt allerdings vor allem eines: aktive und begeisterte Einwohner!',
              },
            ],
            footerNote: 'aus einer deutschen Zeitung',
          },
          example: {
            numLabel: 'Beispiel 0',
            prompt: 'Die Bio-Gasanlage …',
            options: [
              { key: 'a', label: 'gehört Eckhard Meier.' },
              { key: 'b', label: 'gibt es seit einem Dreivierteljahr.' },
              { key: 'c', label: 'produziert Strom und Wärme.' },
            ],
            answerLabel: 'c) produziert Strom und Wärme.',
          },
          questions: [
            {
              num: 7,
              prompt: 'In diesem Text geht es um ...',
              options: [
                { key: 'a', label: 'die neue Technologie von Eckhard Meier.' },
                { key: 'b', label: 'die umweltfreundliche Stromproduktion in Feldheim.' },
                { key: 'c', label: 'einen Studiengang an der Universität Göttingen.' },
              ],
              correctKey: 'b',
            },
            {
              num: 8,
              prompt: 'Die Wissenschaftler wollten zeigen, dass ...',
              options: [
                { key: 'a', label: 'ein ganzes Dorf von modernen Energien leben kann.' },
                { key: 'b', label: 'eine Bio-Gasanlage mehr Strom produziert, als ein Dorf braucht.' },
                { key: 'c', label: 'man größere Mengen Strom sparen kann.' },
              ],
              correctKey: 'a',
            },
            {
              num: 9,
              prompt: 'Damit die Idee auch in anderen Dörfern funktioniert, ...',
              options: [
                { key: 'a', label: 'benötigt man viel Geld.' },
                { key: 'b', label: 'braucht man genug Platz für die Technik.' },
                { key: 'c', label: 'muss die Bevölkerung dafür sein.' },
              ],
              correctKey: 'c',
            },
          ],
        },
        {
          passageFirst: true,
          passage: {
            title: 'Tour durch Murtens Geschichte',
            paragraphs: [
              {
                text: 'Mit der Rundfahrt „Zeitreise per Velo*“ können Touristen das Städtchen Murten und seine Geschichte sportlich neu entdecken. Die Tour startet am Bahnhof von Murten, wo die sportlichen Teilnehmer auf das eigene oder ein gemietetes Velo steigen. Die weniger sportlichen und jene, die es schon immer ausprobieren wollten, steigen aufs Elektro-Velo. Dieses kann ebenfalls am Bahnhof gemietet werden.',
              },
              {
                text: 'Vom Bahnhof führt der Weg auf den historischen Hügel, wo Karl der Kühne sein Hauptquartier aufbaute, bevor sein Heer im Jahr 1476 besiegt wurde. Die Sportlichen kommen bei der Fahrt auf den Hügel ins Schwitzen, während die E-Biker ganz einfach den Elektromotor nutzen.',
              },
              {
                text: 'Oben angekommen kann man die wunderbare Aussicht auf den Murtensee genießen. Nach einer kurzen Pause geht es weiter nach Merlach. Dort steht ein Denkmal für Soldaten, die in der Schlacht bei Murten 1476 umgekommen sind. Danach geht die Fahrt zum Hafen und in die Altstadt. Unterwegs erfahren die Velofahrer vieles über die Region. „Mit der Velorundfahrt für Gruppen wollen wir unser Angebot für aktive Radfahrer erweitern“, sagt der Geschäftsführer von Murten Tourismus. Damit soll sowohl das Gebiet für Velo-Touristen interessant gemacht als auch der Trend zum E-Bike unterstützt werden.',
              },
            ],
            footerNote: '*Velo = Schweizer Standard für „Fahrrad“ · aus einer Schweizer Broschüre',
          },
          questions: [
            {
              num: 10,
              prompt: 'In diesem Text geht es darum, dass …',
              options: [
                { key: 'a', label: 'die Geschichte von Murten neu erzählt wird.' },
                { key: 'b', label: 'es ein neues Tourismus-Angebot gibt.' },
                { key: 'c', label: 'man in Murten neue Velo-Wege bauen will.' },
              ],
              correctKey: 'b',
            },
            {
              num: 11,
              prompt: 'Für die Rundfahrt ...',
              options: [
                { key: 'a', label: 'braucht man ein eigenes Velo.' },
                { key: 'b', label: 'muss man nicht sportlich sein.' },
                { key: 'c', label: 'sollte man mit der Bahn anreisen.' },
              ],
              correctKey: 'b',
            },
            {
              num: 12,
              prompt: 'Der Geschäftsführer von Murten Tourismus will, dass ...',
              options: [
                { key: 'a', label: 'es in Murten mehr Stadtführungen für Gruppen gibt.' },
                { key: 'b', label: 'die Leute normale Velos statt Elektro-Velos benutzen.' },
                { key: 'c', label: 'mehr Velo-Touristen in die Region kommen.' },
              ],
              correctKey: 'c',
            },
          ],
        },
      ],
    },
    {
      id: 'teil-3',
      partTitle: 'Teil 3',
      durationLabel: 'Arbeitszeit: 10 Minuten',
      instruction:
        'Lesen Sie die Situationen 13 bis 19 und die Anzeigen A bis J aus verschiedenen deutschsprachigen Medien. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Die Anzeige aus dem Beispiel können Sie nicht mehr verwenden. Für eine Situation gibt es keine passende Anzeige. In diesem Fall schreiben Sie 0.',
      contextLine:
        'Nach dem Ende Ihres gemeinsamen Deutschkurses möchten einige Ihrer Kolleginnen und Kollegen weiter Deutsch lernen und suchen dafür passende Möglichkeiten.',
      kind: 'matching',
      example: {
        numLabel: 'Beispiel 0',
        prompt: 'Mario möchte in Wien einen Sommersprachkurs besuchen.',
        answerLabel: 'Anzeige: i',
      },
      matchingOptions: ['0', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'j'],
      questions: [
        {
          num: 13,
          prompt: 'Leon möchte im Sommer im Tourismus-Bereich arbeiten, um sein Deutsch zu verbessern.',
          options: [],
          correctKey: 'd',
        },
        {
          num: 14,
          prompt: 'Giovanna sucht deutsche Hörbücher, damit sie unterwegs Deutsch lernen kann.',
          options: [],
          correctKey: '0',
        },
        {
          num: 15,
          prompt:
            'Mirjeta hat keine Zeit für einen Kurs, möchte sich aber regelmäßig über Neuigkeiten aus Deutschland informieren.',
          options: [],
          correctKey: 'f',
        },
        {
          num: 16,
          prompt: 'Maria möchte am Computer Deutsch lernen.',
          options: [],
          correctKey: 'b',
        },
        {
          num: 17,
          prompt: 'Susan liest am liebsten Literatur, wenn die Texte nicht zu schwierig sind.',
          options: [],
          correctKey: 'a',
        },
        {
          num: 18,
          prompt: 'Miroslav will den schriftlichen Ausdruck verbessern, weil er im Studium viel schreiben muss.',
          options: [],
          correctKey: 'c',
        },
        {
          num: 19,
          prompt: 'Juan kann nur am Abend einen Kurs besuchen.',
          options: [],
          correctKey: 'h',
        },
      ],
      ads: [
        {
          letter: 'a',
          title: 'Neu im Verlagsprogramm: Schweizer Autoren, leicht gemacht',
          lines: [
            'Nach 100 Lernstunden schon literarische Kurzgeschichten, Romane und Gedichte lesen?',
            'Kein Problem!',
            'Die Reihe „Schweizer Autoren, leicht gemacht“ bietet Deutschlernern vereinfachte Originalversionen für uneingeschränktes Lesevergnügen.',
          ],
          contact: 'www.schweizer-leseverlag.ch',
        },
        {
          letter: 'b',
          title: 'Trainingsprogramm Deutsch',
          lines: [
            'Sie wollen Ihre Sprachkenntnisse verbessern, haben aber keine Zeit für Kurse?',
            'Dann lernen Sie Deutsch im Internet!',
            'Unser Lernportal bietet Ihnen gratis:',
            '– 10 Kurslektionen für Anfänger und Fortgeschrittene',
            '– Erklärungen zur Grammatik',
            '– alle Übungen online verfügbar',
          ],
          contact: 'www.sprachenlernen.de',
        },
        {
          letter: 'c',
          title: 'DEUTSCH IN DER SCHWEIZ',
          lines: [
            'Unser Angebot:',
            '– Intensivkurse mit 20-30 Wochenstunden',
            '– Schreibkurse (auch als Fernstudium!)',
            '– Sommerkurse für Jugendliche und Erwachsene (mit Freizeitprogramm)',
            '– Kurs: Deutsch im Hotel',
            'Wir bieten nur Tageskurse an!',
          ],
          contact: 'www.deutschinderschweiz.ch',
        },
        {
          letter: 'd',
          title: 'Job & Sprache-Net',
          lines: [
            'Wir bieten Jobs für Deutschlernende in Deutschland, Österreich und in der Schweiz. Perfektionieren Sie Ihre Sprachkenntnisse und sammeln Sie Erfahrungen in den Arbeitsbereichen Hotel und Restaurant.',
            '- Dauer: bis zu 3 Monate (Juni – August)',
            '- Kosten für Unterkunft und Verpflegung werden übernommen',
          ],
          contact: 'Informationen: www.jobundsprache-net.com',
        },
        {
          letter: 'e',
          title: 'Sprachschule ORION sucht engagierte Trainer und Trainerinnen (Vollzeit)',
          lines: [
            '- Kurszeiten von 8:00–17:00 h',
            '- Niveaus A1–C1',
            '- allgemeine und berufsbezogene Sprachkurse (z. B. Deutsch für den Tourismus)',
          ],
          contact: 'Bewerbungen an: office@deutschintensiv.de',
        },
        {
          letter: 'f',
          title: 'Deutsch erLesen',
          lines: [
            'Das Magazin Deutsch erLesen richtet sich an Deutschinteressierte im In- und Ausland.',
            'Es erscheint einmal im Monat und enthält aktuelle Originalartikel aus der deutschen Presse.',
            'Deutschland erfahren & Deutsch lernen!',
            'Bestellen Sie noch heute Ihr Probeexemplar:',
          ],
          contact: 'info@deutsch-erlesen.de',
        },
        {
          letter: 'g',
          title: 'Verlag für deutsche Literatur sucht Lektor/Lektorin',
          lines: [
            'für die Auswahl und Korrektur von Werken junger deutscher Autoren.',
            'Unser Verlagsprogramm umfasst Romane, Gedichtbände und Hörbücher.',
            'Schicken Sie Ihre Bewerbung an:',
          ],
          contact: 'junge-literatur@berlin.de',
        },
        {
          letter: 'h',
          title: 'Deutsch in Linz',
          lines: [
            'Deutsch-Intensivkurse: Mo bis Fr von 9:30–13h und von 14:00–17h',
            'Kurse für Berufstätige: Für Berufstätige und Vielbeschäftigte bieten wir flexible Kurszeiten an (Termine nach Wunsch).',
            'Online-Einstufungstest auf',
          ],
          contact: 'www.deutschinlinz-schule.at',
        },
        {
          letter: 'i',
          title: 'Sprache und Kultur in Wien',
          lines: ['Deutschkurse ganzjährig! Spezialangebote für den Sommer.', 'Infos unter:'],
          contact: 'www.sprache-kultur@aon.at',
          isExampleUsed: true,
        },
        {
          letter: 'j',
          title: 'Neues Computerprogramm von DIGITAL LEARNING',
          lines: [
            'Für Büromanagement und Buchhaltung in englischer und deutscher Sprache.',
            'Ab sofort im Buchhandel erhältlich',
          ],
          contact: 'Infos: software@digital-learning.net',
        },
      ],
    },
    {
      id: 'teil-4',
      partTitle: 'Teil 4',
      durationLabel: 'Arbeitszeit: 15 Minuten',
      instruction: 'Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für ein Verbot?',
      contextLine:
        'In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über das Verbot von Videospielen, in denen viel Gewalt vorkommt (sogenannte „Killerspiele“).',
      kind: 'binary',
      sections: [
        {
          passageFirst: false,
          example: {
            numLabel: 'Beispiel 0',
            prompt: 'Niko',
            answerLabel: 'Ja',
          },
          questions: [
            {
              num: 20,
              prompt: 'Stefan',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 21,
              prompt: 'Dagmar',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 22,
              prompt: 'Kathleen',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Ja',
            },
            {
              num: 23,
              prompt: 'Marius',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 24,
              prompt: 'Jonny',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Ja',
            },
            {
              num: 25,
              prompt: 'Robert',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 26,
              prompt: 'Marinette',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Ja',
            },
          ],
          passage: {
            title: 'LESERBRIEFE',
            paragraphs: [
              {
                lead: 'Beispiel',
                text: 'Man hat bis jetzt nicht wissenschaftlich gezeigt, dass sogenannte Gewaltspiele einen Einfluss auf das Verhalten von Jugendlichen haben? So ein Blödsinn! Ist doch logisch, dass so massive Bilder die Gedanken beeinflussen! Für mich ist klar: Durch solche Spiele kann viel Unglück und Schaden entstehen, die müssen weg!\nNiko, 52, Saarbrücken',
              },
              {
                lead: '20',
                text: 'Ich könnte mir vorstellen, dass ein Verbot die gegenteilige Wirkung hätte, denn ein verbotenes Spiel ist doch noch interessanter als ein nicht verbotenes! Außerdem ist es gar nicht möglich, alle Killerspiele abzuschaffen, weil es davon schon viel zu viele gibt. Mein Fazit: Warum „Killerspiele“ verbieten, wenn es im Endeffekt sowieso alle spielen und das Ganze gerade durch ein Verbot noch interessanter wird?\nStefan, 19, Graz',
              },
              {
                lead: '21',
                text: 'Wer entscheidet letztlich darüber, welche Spiele man nicht braucht? Dürfen diese Menschen dann auch darüber entscheiden, welche Bücher, Filme oder Musik wir nicht brauchen? Viel wichtiger ist es doch, dass Kinder und Jugendliche lernen, selbst zwischen virtueller und realer Gewalt zu unterscheiden!\nDagmar, 23, Leipzig',
              },
              {
                lead: '22',
                text: '„Töten auf Probe“ soll erlaubt sein? Das bedeutet: Mal schnell zu üben, wie man jemanden umbringt, ist eine Freizeitbeschäftigung. Wie zynisch kann man sein? Nicht jeder wird zum Glück zum Monster, der sich mit so viel Gewalt und Zerstörung beschäftigt. Die Einstellung dahinter ist aber Ausdruck einer unglaublichen Gleichgültigkeit. Das muss man stoppen, und zwar schnell.\nKathleen, 49, Cuxhaven',
              },
              {
                lead: '23',
                text: 'Ich spiele sogenannte Killerspiele wie CaDu seit bald drei Jahren regelmässig. Ich habe eine kleine Tochter, eine Frau und einen Job und spiele für den Ausgleich. Nur weil es mal dazu kommt, dass einer auf dieser Welt das Spiel als Realität sieht und durchdreht, müssen dann all die anderen ein Verbot hinnehmen? Es wäre besser, die Altersbeschränkung auf 18 Jahre festzulegen und sie auch strikt einzuhalten.\nMarius, 34, St. Gallen',
              },
              {
                lead: '24',
                text: '„Killerspiele“ machen schnell aggressiv und man wird davon abhängig. Außerdem besteht die Gefahr, dass jemand nicht mit solchen Spielen umgehen kann und zum Nachahmungstäter wird. Das sind nur zwei Gründe, warum man gegen diese Spiele endlich etwas tun sollte.\nJonny, 21, Berlin',
              },
              {
                lead: '25',
                text: 'In dieser Diskussion fehlt immer die genaue Kenntnis! Meistens ist es bei sogenannten „Killerspielen“ nämlich so, dass man in einem Team spielt. Ein solches Spiel stärkt also den Teamgeist. Außerdem steht die Taktik im Vordergrund und nicht eine bestimmte Methode, jemanden umzubringen. So wird das taktische bzw. logische Denken gefördert!\nRobert, 18, Winterthur',
              },
              {
                lead: '26',
                text: 'Ich denke, dass gewisse Situationen oder Dinge einen Menschen dazu bringen können, etwas zu tun, das er sonst nicht tun würde. Das kann gerade bei sogenannten „Killerspielen“ der Fall sein. Deshalb scheint mir ein Verbot sinnvoll zu sein, auch wenn so ein Verbot allein wahrscheinlich nicht viel nützt, denn Killerspiele sind ja nur eine ‚Inspirationsquelle‘ für Gewalt.\nMarinette, 38, Frankfurt',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'teil-5',
      partTitle: 'Teil 5',
      durationLabel: 'Arbeitszeit: 10 Minuten',
      instruction:
        'Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      contextLine:
        'Sie informieren sich über die Hausordnung des Dresdner Berufsbildungszentrums BZW, in dem Sie einen Kurs gebucht haben.',
      kind: 'mcq',
      sections: [
        {
          passageFirst: false,
          questions: [
            {
              num: 27,
              prompt: 'Schüler …',
              options: [
                { key: 'a', label: 'dürfen keine Fahrräder mit zur Schule bringen.' },
                { key: 'b', label: 'dürfen ihre Fahrräder auf den Schulhof stellen.' },
                { key: 'c', label: 'müssen ihre Fahrräder in einen speziellen Raum stellen.' },
              ],
              correctKey: 'c',
            },
            {
              num: 28,
              prompt: 'Für die Klassenräume des BZW gilt:',
              options: [
                { key: 'a', label: 'Schüler dürfen keine Poster aufhängen.' },
                { key: 'b', label: 'Schüler müssen dort selber aufräumen.' },
                { key: 'c', label: 'Schüler können dort nach dem Unterricht lernen.' },
              ],
              correctKey: 'a',
            },
            {
              num: 29,
              prompt: 'Um die verschließbaren Fächer benutzen zu können, muss man …',
              options: [
                { key: 'a', label: 'einen Schlüssel im Sekretariat verlangen.' },
                { key: 'b', label: 'einmalig 50,- Euro zahlen.' },
                { key: 'c', label: 'Schüler sein oder im BZW arbeiten.' },
              ],
              correctKey: 'c',
            },
            {
              num: 30,
              prompt: 'Das Trinken von Alkohol …',
              options: [
                { key: 'a', label: 'kann von der Schulleitung genehmigt werden.' },
                { key: 'b', label: 'muss der Lehrperson gemeldet werden.' },
                { key: 'c', label: 'ist ohne Ausnahme verboten.' },
              ],
              correctKey: 'a',
            },
          ],
          passage: {
            title: 'HAUSORDNUNG',
            paragraphs: [
              {
                lead: 'Unterrichtszeiten:',
                text: 'Die vereinbarten Unterrichtszeiten sind verbindlich. Ist die Lehrperson zehn Minuten nach Unterrichtsbeginn nicht da, informiert die Klassenvertretung das Sekretariat.',
              },
              {
                lead: 'Ordnung:',
                text: 'In sämtlichen Räumen und Anlagen unserer Schule ist auf Ordnung und Sauberkeit zu achten. Schulräume, Einrichtungen und Anlagen sind sorgfältig zu benützen. Außerhalb der Unterrichtszeiten dürfen sich Lernende nicht in den Klassenräumen aufhalten. Es ist untersagt, in den Klassenräumen etwas an die Wände zu kleben oder zu schreiben und Schulmöbel in andere Räume zu bringen. Mitarbeitende und Lernende, die Schäden feststellen, melden diese dem Sekretariat.',
              },
              {
                lead: 'Störungen:',
                text: 'Mitarbeitende und Lernende sorgen dafür, dass der Schulbetrieb nicht gestört wird.',
              },
              {
                lead: 'Alkohol- und Drogenkonsum:',
                text: 'Der Konsum von Alkohol, illegalen Drogen sowie anderen psychoaktiven Substanzen ist auf dem gesamten Schulareal und während schulischer Veranstaltungen (einschließlich aller Pausen) verboten. In Ausnahmefällen kann die Schulleitung den Konsum von Alkohol erlauben.',
              },
              {
                lead: 'Rauchen:',
                text: 'Rauchen ist nur im Freien beziehungsweise in den dafür vorgesehenen Zonen gestattet. Wir bitten darum, die aufgestellten Aschenbecher zu benutzen.',
              },
              {
                lead: 'Diebstahl:',
                text: 'Es empfiehlt sich, Wertsachen und Bargeld sorgfältig aufzubewahren. Die Schule stellt den Lernenden und Mitarbeitenden kostenlos Schließfächer zur Verfügung. Für verlorene Schlüssel wird eine Gebühr von Euro 50,- erhoben. Die Schule übernimmt für Diebstähle keine Haftung.',
              },
              {
                lead: 'Fundgegenstände:',
                text: 'Fundgegenstände bitte im Sekretariat abgeben.',
              },
              {
                lead: 'Parkplätze:',
                text: 'Auf dem Schulareal stehen keine Gratis-Autoparkplätze zur Verfügung. Fahrräder müssen in den dafür vorgesehenen Fahrradkeller gebracht und abgeschlossen werden. Mopeds und Motorräder sind auf dem Schulareal nicht erlaubt.',
              },
            ],
          },
        },
      ],
    },
  ],
};

const GOETHE_B1_HOEREN_PAPER: ListeningExamPaper = {
  setLabel: 'Modellsatz 1',
  paperTitle: 'ZERTIFIKAT B1 · HÖREN · MODELLSATZ',
  audioUrl: '/assets/audio/goethe-b1-hoeren-komplett.mp3',
  audioTitle: 'Goethe-Zertifikat B1 · Modellsatz Hören',
  parts: [
    {
      id: 'teil-1',
      partTitle: 'Teil 1',
      durationLabel: 'ca. 10 Minuten (10:48)',
      audioUrl: '/assets/audio/goethe-b1-hoeren-teil-1.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung. Lesen Sie zuerst das Beispiel. Dazu haben Sie 10 Sekunden Zeit.',
      kind: 'paired',
      groups: [
        {
          groupTitle: 'Beispiel',
          isExample: true,
          exampleItems: [
            {
              numLabel: '01',
              prompt: 'Frank schlägt Jan vor, nach Sizilien zu fliegen.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              answerKey: 'Richtig',
            },
            {
              numLabel: '02',
              prompt: 'Wo möchte Frank am liebsten übernachten?',
              options: [
                { key: 'a', label: 'bei Verwandten' },
                { key: 'b', label: 'im Hotel' },
                { key: 'c', label: 'im Zelt' },
              ],
              answerKey: 'c',
            },
          ],
          questions: [],
        },
        {
          groupTitle: 'Text 1',
          questions: [
            {
              num: 1,
              prompt: 'Der Termin von Frau Stein wird verschoben.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 2,
              prompt: 'Frau Stein soll …',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'die Chipkarte mitbringen.' },
                { key: 'b', label: 'zehn Euro bezahlen.' },
                { key: 'c', label: 'zurückrufen.' },
              ],
              correctKey: 'c',
            },
          ],
        },
        {
          groupTitle: 'Text 2',
          questions: [
            {
              num: 3,
              prompt: 'Herr Thomas informiert Frau Brahms über neue Versicherungstarife.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 4,
              prompt: 'Herr Thomas ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'möchte, dass Frau Brahms einen neuen Vertrag abschließt.' },
                { key: 'b', label: 'braucht Zeugnisse von Frau Brahms.' },
                { key: 'c', label: 'ruft später noch einmal an.' },
              ],
              correctKey: 'b',
            },
          ],
        },
        {
          groupTitle: 'Text 3',
          questions: [
            {
              num: 5,
              prompt: 'Sie hören Veranstaltungstipps für München.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 6,
              prompt: 'Auf der Autobahn gibt es Stau wegen ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'einer Baustelle.' },
                { key: 'b', label: 'des Berufsverkehrs.' },
                { key: 'c', label: 'eines Unfalls.' },
              ],
              correctKey: 'c',
            },
          ],
        },
        {
          groupTitle: 'Text 4',
          questions: [
            {
              num: 7,
              prompt: 'Sie hören eine Information für eine Reisegruppe.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 8,
              prompt: 'Welcher Zug fällt aus? Der Zug nach …',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'Bern.' },
                { key: 'b', label: 'Genf.' },
                { key: 'c', label: 'Lausanne.' },
              ],
              correctKey: 'b',
            },
          ],
        },
        {
          groupTitle: 'Text 5',
          questions: [
            {
              num: 9,
              prompt: 'Das Wetter wird im Osten Deutschlands besser.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 10,
              prompt: 'Vorausgesagt werden ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'Gewitter an der Elbe.' },
                { key: 'b', label: 'Temperaturen unter 10 Grad.' },
                { key: 'c', label: 'starke Regenfälle im Westen.' },
              ],
              correctKey: 'a',
            },
          ],
        },
      ],
    },
    {
      id: 'teil-2',
      partTitle: 'Teil 2',
      durationLabel: 'ca. 5 Minuten (04:23)',
      audioUrl: '/assets/audio/goethe-b1-hoeren-teil-2.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c. Lesen Sie jetzt die Aufgaben 11 bis 15. Dazu haben Sie 60 Sekunden Zeit.',
      contextLine: 'Sie nehmen an einer Führung durch das Münchner Stadtmuseum teil.',
      kind: 'mcq',
      questions: [
        {
          num: 11,
          prompt: 'Das Museum ist ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'sehr voll.' },
            { key: 'b', label: 'teilweise geschlossen.' },
            { key: 'c', label: 'ziemlich leer.' },
          ],
          correctKey: 'c',
        },
        {
          num: 12,
          prompt: 'Was zeigt der Museumsführer den Touristen?',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'alle Ausstellungen' },
            { key: 'b', label: 'die Hauptausstellung' },
            { key: 'c', label: 'die Sonderausstellungen' },
          ],
          correctKey: 'b',
        },
        {
          num: 13,
          prompt: 'Wo ist der Treffpunkt am Nachmittag?',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'am Eingang' },
            { key: 'b', label: 'an der Garderobe' },
            { key: 'c', label: 'im Café' },
          ],
          correctKey: 'a',
        },
        {
          num: 14,
          prompt: 'Die Ausstellung beschäftigt sich mit ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'dem Oktoberfest.' },
            { key: 'b', label: 'der bayerischen Küche.' },
            { key: 'c', label: 'der Geschichte Münchens.' },
          ],
          correctKey: 'c',
        },
        {
          num: 15,
          prompt: 'Der Museumsführer empfiehlt den Teilnehmern einen ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'Restaurantbesuch.' },
            { key: 'b', label: 'Cafébesuch.' },
            { key: 'c', label: 'Biergartenbesuch.' },
          ],
          correctKey: 'c',
        },
      ],
    },
    {
      id: 'teil-3',
      partTitle: 'Teil 3',
      durationLabel: 'ca. 5 Minuten (05:06)',
      audioUrl: '/assets/audio/goethe-b1-hoeren-teil-3.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen Richtig oder Falsch? Lesen Sie jetzt die Aufgaben 16 bis 22. Dazu haben Sie 60 Sekunden Zeit.',
      contextLine:
        'Sie sind an einer Bushaltestelle und hören, wie sich ein Mann und eine Frau über ein Fest unterhalten.',
      kind: 'binary',
      questions: [
        {
          num: 16,
          prompt: 'Bei dem Fest wurde der Geburtstag von Annas Mann gefeiert.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 17,
          prompt: 'Nadia ist vom Haus der Gastgeber begeistert.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
        {
          num: 18,
          prompt: 'Nadia arbeitet beim Fernsehen.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 19,
          prompt: 'Das Essen war ausgezeichnet.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
        {
          num: 20,
          prompt: 'Nadia hat zusammen mit dem Musiker gespielt.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 21,
          prompt: 'Nadia hat auch Jazz gespielt.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 22,
          prompt: 'Das Fest dauerte bis nach 12 Uhr nachts.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
      ],
    },
    {
      id: 'teil-4',
      partTitle: 'Teil 4',
      durationLabel: 'ca. 10 Minuten (16:54)',
      audioUrl: '/assets/audio/goethe-b1-hoeren-teil-4.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was? Lesen Sie jetzt die Aussagen 23 bis 30. Dazu haben Sie 60 Sekunden Zeit.',
      contextLine:
        'Der Moderator der Radiosendung „Diskussion am Abend“ diskutiert mit den Eltern Dana Schneider und Florian Bader zum Thema „Sollen kleine Kinder in die Kinderkrippe gehen?“.',
      kind: 'speaker',
      speakerColumns: [
        { key: 'a', label: 'Moderator' },
        { key: 'b', label: 'Dana Schneider' },
        { key: 'c', label: 'Florian Bader' },
      ],
      example: {
        numLabel: '0',
        prompt: 'Für kleine Kinder sind die ersten drei Jahre sehr wichtig.',
        answerKey: 'b',
      },
      questions: [
        {
          num: 23,
          prompt: 'Kinder lernen soziales Verhalten erst ab einem bestimmten Alter.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'b',
        },
        {
          num: 24,
          prompt: 'Für den Erfolg im Beruf ist es wichtig, immer zu arbeiten.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'c',
        },
        {
          num: 25,
          prompt: 'Es ist möglich, Kinder zu haben und auch zu arbeiten.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'c',
        },
        {
          num: 26,
          prompt: 'In der Krippe lernen Kinder andere Dinge als zu Hause.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'a',
        },
        {
          num: 27,
          prompt: 'In Krippen müssen Erzieherinnen viele Kinder gleichzeitig betreuen.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'b',
        },
        {
          num: 28,
          prompt: 'Kinder sollen lernen, sich auch mal alleine zu beschäftigen.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'c',
        },
        {
          num: 29,
          prompt: 'Manche Kindertagesstätten haben zu wenig Geld.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'c',
        },
        {
          num: 30,
          prompt: 'Auch Familien mit wenig Geld sollen Kinder haben können.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Dana Schneider' },
            { key: 'c', label: 'Florian Bader' },
          ],
          correctKey: 'b',
        },
      ],
    },
  ],
};

const GOETHE_B1_SCHREIBEN_PAPER: WritingExamPaper = {
  setLabel: 'Modellsatz 1',
  paperTitle: 'ZERTIFIKAT B1 · SCHREIBEN · MODELLSATZ',
  totalDurationLabel: 'Arbeitszeit insgesamt: 60 Minuten',
  taskSheetImageUrl:
    '/assets/aistudio/AdobeExpressPhotos_94d1c733cb0a4a4abc72a7bea6713663_CopyEdited_142b1cf7.png',
  answerSheetPdfUrl: '/assets/aistudio/anwortbogen_32ebf467.pdf',
  parts: [
    {
      id: 'aufgabe-1',
      partTitle: 'Aufgabe 1',
      durationLabel: 'Arbeitszeit: 20 Minuten',
      targetWords: 80,
      wordTargetLabel: 'circa 80 Wörter',
      formatLabel: 'Persönliche E-Mail (informell)',
      situationLines: [
        'Sie haben vor einer Woche Ihren Geburtstag gefeiert.',
        'Ein Freund/Eine Freundin von Ihnen konnte nicht zu Ihrer Feier kommen, weil er/sie krank war.',
      ],
      bulletPoints: [
        'Beschreiben Sie: Wie war die Feier?',
        'Begründen Sie: Welches Geschenk finden Sie besonders toll und warum?',
        'Machen Sie einen Vorschlag für ein Treffen.',
      ],
      closingInstructions: [
        'Schreiben Sie eine E-Mail (circa 80 Wörter).',
        'Schreiben Sie etwas zu allen drei Punkten.',
        'Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).',
      ],
      criteria: [
        'Erfüllung der Aufgabe (alle 3 Inhaltspunkte + Anrede/Einleitung/Schluss)',
        'Kohärenz (logische Reihenfolge & passende Konnektoren)',
        'Wortschatz (treffende Alltagssprache)',
        'Strukturen (Verbstellung, Perfekt/Präteritum, Kasus)',
      ],
      sampleAnswer:
        'Liebe Lisa,\n\nschade, dass du letzte Woche krank warst! Ich hoffe, es geht dir inzwischen wieder gut. Meine Geburtstagsfeier am Samstag war richtig schön. Ungefähr fünfzehn Freunde waren da, wir haben zusammen gegrillt, gelacht und bis Mitternacht Musik gehört. Besonders toll fand ich den neuen Rucksack von meinen Eltern, weil ich nächsten Monat nach München reise und ihn dafür super gebrauchen kann. Wollen wir uns am Freitag um 17 Uhr im Café am Markt treffen? Dann zeige ich dir alle Fotos.\n\nViele Grüße\nAlex',
    },
    {
      id: 'aufgabe-2',
      partTitle: 'Aufgabe 2',
      durationLabel: 'Arbeitszeit: 25 Minuten',
      targetWords: 80,
      wordTargetLabel: 'circa 80 Wörter',
      formatLabel: 'Diskussionsbeitrag / Meinung',
      situationLines: [
        'Sie haben im Fernsehen eine Diskussionssendung zum Thema „Persönliche Kontakte und Internet“ gesehen.',
        'Im Online-Gästebuch der Sendung finden Sie folgende Meinung:',
      ],
      guestbookQuote: {
        siteUrl: 'www.diskussion-aktuell.de',
        boardTitle: 'Gästebuch',
        timestamp: '15.01. 16:55 Uhr',
        author: 'Tanja',
        text: 'Ich finde es schlimm, dass persönliche Treffen immer seltener werden. Freunde wohnen oft sehr weit auseinander. Und da ist man dann schon froh über das Internet. Aber Kontakte im Internet können doch persönliche Treffen nicht ersetzen!',
      },
      closingInstructions: ['Schreiben Sie nun Ihre Meinung zum Thema (circa 80 Wörter).'],
      criteria: [
        'Erfüllung der Aufgabe (Bezug auf das Thema & eigene Meinung)',
        'Kohärenz (Begründungen mit weil/deshalb, klarer Aufbau)',
        'Wortschatz (Meinungsäußerung & Thema Kommunikation)',
        'Strukturen (Nebensätze, Modalverben, Satzbau)',
      ],
      sampleAnswer:
        'Ich stimme Tanja vollkommen zu. Das Internet ist zwar sehr praktisch, wenn Freunde oder Familienmitglieder in einer anderen Stadt oder im Ausland wohnen. Durch Videoanrufe und Nachrichten bleibt man schnell in Kontakt. Trotzdem bin ich der Meinung, dass Online-Gespräche ein echtes Treffen niemals ersetzen können. Wenn man zusammen Kaffee trinkt, spazieren geht oder gemeinsam lacht, spürt man viel mehr Nähe und versteht sich besser. Deshalb sollte man sich für persönliche Treffen immer bewusst Zeit nehmen.',
    },
    {
      id: 'aufgabe-3',
      partTitle: 'Aufgabe 3',
      durationLabel: 'Arbeitszeit: 15 Minuten',
      targetWords: 40,
      wordTargetLabel: 'circa 40 Wörter',
      formatLabel: 'Formelle E-Mail (Entschuldigung)',
      situationLines: [
        'Ihre Kursleiterin, Frau Müller, hat Sie zu einem Gespräch über Ihre persönlichen Lernziele eingeladen.',
        'Zu dem Termin können Sie aber nicht kommen.',
      ],
      closingInstructions: [
        'Schreiben Sie an Frau Müller. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.',
        'Schreiben Sie eine E-Mail (circa 40 Wörter).',
        'Vergessen Sie nicht die Anrede und den Gruß am Schluss.',
      ],
      criteria: [
        'Erfüllung der Aufgabe (höfliche Entschuldigung + Grund + Anrede/Gruß)',
        'Kohärenz (klare, höfliche Übergänge)',
        'Wortschatz (formelles Register mit Sie/Ihnen)',
        'Strukturen (korrekte Höflichkeitsformen)',
      ],
      sampleAnswer:
        'Sehr geehrte Frau Müller,\n\nvielen Dank für Ihre Einladung zum Gespräch über meine Lernziele. Leider muss ich mich entschuldigen, denn ich habe genau zu dieser Uhrzeit einen wichtigen Arzttermin und kann deshalb nicht kommen. Könnten wir bitte einen neuen Termin vereinbaren?\n\nMit freundlichen Grüßen\nSamira K.',
    },
  ],
};

const GOETHE_B1_SPRECHEN_PAPER: SpeakingExamPaper = {
  setLabel: 'Modellsatz 1',
  paperTitle: 'ZERTIFIKAT B1 · SPRECHEN · MODELLSATZ',
  totalDurationLabel: 'Vorbereitung: 15 Min. · Prüfung (Paar): ca. 15 Min.',
  candidateSheetPdfUrl: '/assets/aistudio/sprechen_mod_1_be984b2e.pdf',
  parts: [
    {
      id: 'teil-1',
      partTitle: 'Teil 1',
      subtitle: 'Gemeinsam etwas planen',
      durationLabel: 'Dauer: circa drei Minuten',
      durationSeconds: 180,
      leadInstructions: [
        'Ein Teilnehmer aus dem Deutschkurs hatte einen Unfall und liegt im Krankenhaus.',
        'Diese Woche möchten Sie ihn besuchen und ein Geschenk von der ganzen Gruppe mitbringen.',
        'Nächste Woche kann er das Krankenhaus verlassen. Da er allein lebt, wird er Hilfe brauchen.',
        'Überlegen Sie, wie Sie ihn unterstützen können.',
        'Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners/Ihrer Gesprächspartnerin.',
        'Planen und entscheiden Sie gemeinsam, was Sie tun möchten.',
      ],
      planningCardTitle: 'Besuch im Krankenhaus und Hilfe planen',
      planningPoints: [
        'Wann besuchen? (Tag, Uhrzeit?)',
        'Wie hinkommen?',
        'Was mitnehmen?',
        'Wie kann man helfen? (vom Krankenhaus abholen, einkaufen, ...)',
        'Weitere eigene Ideen (z. B. Essen kochen, Wohnung aufräumen, Kursnotizen bringen)',
      ],
      usefulPhrases: [
        {
          groupTitle: 'Vorschläge machen',
          phrases: [
            'Ich schlage vor, dass wir ihn am Donnerstag nach dem Kurs besuchen.',
            'Wie wäre es, wenn wir zusammen mit der U-Bahn fahren?',
            'Wir könnten ihm einen Obstkorb und ein Buch mitbringen.',
          ],
        },
        {
          groupTitle: 'Zustimmen & Nachfragen',
          phrases: [
            'Das ist eine sehr gute Idee! Wann passt es dir am besten?',
            'Einverstanden! Und wer übernimmt das Einkaufen nächste Woche?',
          ],
        },
        {
          groupTitle: 'Ablehnen & Alternative nennen',
          phrases: [
            'Am Mittwoch habe ich leider keine Zeit. Geht es vielleicht am Freitag?',
            'Blumen sind nett, aber vielleicht freut er sich mehr über etwas zu lesen.',
          ],
        },
      ],
      sampleTitle: 'Musterdialog (Teil 1)',
      sampleTranscript:
        'A: Hast du schon gehört, dass Lukas einen Unfall hatte und im Krankenhaus liegt? Wollen wir ihn diese Woche besuchen?\nB: Ja, unbedingt! Wann hast du Zeit? Wie wäre es am Donnerstagnachmittag gegen 16 Uhr nach unserem Deutschkurs?\nA: Donnerstag um 16 Uhr passt mir perfekt. Wie kommen wir denn zum Krankenhaus? Sollen wir mit dem Bus fahren oder nimmst du dein Auto?\nB: Mit der Straßenbahn Linie 4 dauert es nur zehn Minuten, das ist am einfachsten. Was sollen wir ihm als Geschenk von der ganzen Gruppe mitbringen?\nA: Vielleicht eine große Grußkarte, die alle unterschreiben, und ein spannendes Buch oder ein Rätselheft, damit ihm nicht langweilig wird.\nB: Gute Idee! Und nächste Woche wird er ja entlassen. Da er allein wohnt, kann ich ihn am Montag mit dem Auto abholen.\nA: Super, und ich gehe dann am Dienstag für ihn einkaufen und bringe ihm die Unterrichtsmaterialien vorbei.',
      practiceScenario:
        'Goethe B1 Sprechen Teil 1: Ein Kursteilnehmer hatte einen Unfall und liegt im Krankenhaus. Wir planen gemeinsam den Besuch (Wann, Wie hinkommen, Geschenk) und wie wir ihm nächste Woche zu Hause helfen.',
      starterPrompt:
        'Start a realistic Goethe B1 Teil 1 planning dialogue in German about visiting our classmate from the German course in the hospital and helping him next week.',
    },
    {
      id: 'teil-2',
      partTitle: 'Teil 2',
      subtitle: 'Ein Thema präsentieren',
      durationLabel: 'Dauer: circa drei Minuten',
      durationSeconds: 180,
      leadInstructions: [
        'Wählen Sie ein Thema (Thema 1 oder Thema 2) aus.',
        'Sie sollen Ihren Zuhörern ein aktuelles Thema präsentieren. Dazu finden Sie hier fünf Folien.',
        'Folgen Sie den Anweisungen links und schreiben Sie Ihre Notizen und Ideen rechts daneben.',
      ],
      topics: [
        {
          id: 'thema-1',
          label: 'Thema 1',
          title: 'Brauchen Kinder Mobiltelefone?',
          quote: '„Papa, ich will ein Handy!“',
          slides: [
            {
              slideNumber: 1,
              headerTheme: 'Brauchen Kinder Mobiltelefone?',
              quote: '„Papa, ich will ein Handy!“',
              slideTitle: 'Brauchen Kinder Mobiltelefone?',
              instruction:
                'Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.',
            },
            {
              slideNumber: 2,
              headerTheme: 'Brauchen Kinder Mobiltelefone?',
              slideTitle: 'Meine persönlichen Erfahrungen',
              instruction:
                'Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.',
            },
            {
              slideNumber: 3,
              headerTheme: 'Brauchen Kinder Mobiltelefone?',
              slideTitle: 'Die Rolle von Handys in meinem Heimatland',
              instruction:
                'Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.',
            },
            {
              slideNumber: 4,
              headerTheme: 'Brauchen Kinder Mobiltelefone?',
              slideTitle: 'Vor- und Nachteile & Meine Meinung',
              instruction:
                'Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.',
            },
            {
              slideNumber: 5,
              headerTheme: 'Brauchen Kinder Mobiltelefone?',
              slideTitle: 'Abschluss & Dank',
              instruction:
                'Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.',
            },
          ],
          samplePresentation:
            'Guten Tag! Mein Thema heute lautet: „Brauchen Kinder Mobiltelefone?“ Zuerst erzähle ich von meinen persönlichen Erfahrungen, dann beschreibe ich die Situation in meinem Heimatland. Danach nenne ich Vor- und Nachteile und sage meine eigene Meinung dazu.\n\nAls ich zehn Jahre alt war, hatte ich noch kein eigenes Handy. Heute sehe ich oft schon achtjährige Kinder auf dem Schulweg mit einem Smartphone. Meine kleine Nichte hat letztes Jahr zum Geburtstag ihr erstes Handy bekommen.\n\nIn meinem Heimatland besitzen die meisten Kinder ab etwa elf oder zwölf Jahren ein Mobiltelefon, vor allem um nach der Schule mit den Eltern zu telefonieren. In vielen Grundschulen müssen die Geräte während des Unterrichts ausgeschaltet bleiben.\n\nEin großer Vorteil ist die Sicherheit: Eltern können ihre Kinder jederzeit erreichen, zum Beispiel wenn der Bus Verspätung hat. Außerdem können Kinder Lern-Apps nutzen. Ein Nachteil ist aber, dass Kinder oft zu viel Zeit mit Spielen oder Videos verbringen und weniger draußen spielen. Meiner Meinung nach braucht ein Kind unter zehn Jahren kein eigenes Smartphone, höchstens ein einfaches Telefon für Notfälle.\n\nDamit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
          partnerFollowUpScenario:
            'Goethe B1 Sprechen Teil 2/3 Anschlussfragen zum Thema "Brauchen Kinder Mobiltelefone?". Stelle als Prüfer oder Gesprächspartner kurze Rückfragen zur Präsentation.',
        },
        {
          id: 'thema-2',
          label: 'Thema 2',
          title: 'Sehen Kinder zu viel fern?',
          quote: '„Mama, ist es gerade so lustig … nur noch 5 Minuten!“',
          slides: [
            {
              slideNumber: 1,
              headerTheme: 'Sehen Kinder zu viel fern?',
              quote: '„Mama, ist es gerade so lustig … nur noch 5 Minuten!“',
              slideTitle: 'Sehen Kinder zu viel fern?',
              instruction:
                'Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.',
            },
            {
              slideNumber: 2,
              headerTheme: 'Sehen Kinder zu viel fern?',
              slideTitle: 'Meine persönlichen Erfahrungen',
              instruction:
                'Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.',
            },
            {
              slideNumber: 3,
              headerTheme: 'Sehen Kinder zu viel fern?',
              slideTitle: 'Die Situation in meinem Heimatland',
              instruction:
                'Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.',
            },
            {
              slideNumber: 4,
              headerTheme: 'Sehen Kinder zu viel fern?',
              slideTitle: 'Vor- und Nachteile & Meine Meinung',
              instruction:
                'Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.',
            },
            {
              slideNumber: 5,
              headerTheme: 'Sehen Kinder zu viel fern?',
              slideTitle: 'Abschluss & Dank',
              instruction:
                'Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.',
            },
          ],
          samplePresentation:
            'Hallo zusammen! Ich möchte heute über das Thema „Sehen Kinder zu viel fern?“ sprechen. Zuerst berichte ich über meine persönlichen Erfahrungen, dann über die Situation in meinem Heimatland. Anschließend diskutiere ich die Vor- und Nachteile und gebe meine Meinung.\n\nIn meiner Kindheit durfte ich abends nur eine halbe Stunde fernsehen. Bei Freunden sehe ich heute oft, dass der Fernseher oder das Tablet schon am Nachmittag stundenlang läuft und Kinder kaum noch aufhören wollen.\n\nIn meinem Heimatland schauen viele Kinder nach den Hausaufgaben Zeichentrickfilme oder Videos im Internet. Am Wochenende sitzen Familien manchmal gemeinsam vor dem Fernseher, aber viele Eltern versuchen, klare Regeln aufzustellen.\n\nEin Vorteil des Fernsehens sind gute Kindersendungen und Dokumentationen, bei denen man etwas über Tiere oder fremde Länder lernt. Der größte Nachteil ist jedoch Bewegungsmangel und dass manche Sendungen nicht altersgerecht sind. Ich denke, etwa 30 bis 45 Minuten pro Tag sind völlig in Ordnung, wenn Eltern mitentscheiden.\n\nVielen Dank fürs Zuhören! Ich freue mich auf Ihre Fragen.',
          partnerFollowUpScenario:
            'Goethe B1 Sprechen Teil 2/3 Anschlussfragen zum Thema "Sehen Kinder zu viel fern?". Stelle als Prüfer oder Gesprächspartner kurze Rückfragen zur Präsentation.',
        },
      ],
      usefulPhrases: [
        {
          groupTitle: 'Folie 1 · Einstieg & Struktur',
          phrases: [
            'Mein Thema heute heißt „…“. Meine Präsentation besteht aus fünf Teilen.',
            'Zuerst spreche ich über …, danach berichte ich über … und am Ende sage ich meine Meinung.',
          ],
        },
        {
          groupTitle: 'Folie 2 & 3 · Erfahrungen & Heimatland',
          phrases: [
            'Aus eigener Erfahrung weiß ich, dass …',
            'In meinem Heimatland ist die Situation so: Viele Familien …',
          ],
        },
        {
          groupTitle: 'Folie 4 & 5 · Vor-/Nachteile & Schluss',
          phrases: [
            'Ein großer Vorteil ist …, aber ein Nachteil besteht darin, dass …',
            'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie Fragen dazu?',
          ],
        },
      ],
      sampleTitle: 'Musterpräsentation (Teil 2)',
      practiceScenario:
        'Goethe B1 Sprechen Teil 2: Kurze Präsentation und Rückfragen zum gewählten Thema (Brauchen Kinder Mobiltelefone? oder Sehen Kinder zu viel fern?).',
      starterPrompt:
        'Act as a supportive Goethe B1 examiner listening to a presentation. Greet the candidate and ask them to introduce their chosen topic (Handys für Kinder oder Fernsehen bei Kindern).',
    },
    {
      id: 'teil-3',
      partTitle: 'Teil 3',
      subtitle: 'Über ein Thema sprechen',
      durationLabel: 'Dauer: circa zwei Minuten',
      durationSeconds: 120,
      leadInstructions: [
        'Reagieren Sie nach Ihrer eigenen Präsentation auf Fragen und Rückmeldungen, und geben Sie nach der Präsentation Ihres Partners/Ihrer Partnerin eine Rückmeldung und stellen Sie eine Frage.',
      ],
      partnerTasks: [
        {
          heading: 'Nach Ihrer Präsentation',
          bullets: [
            'Reagieren Sie auf die Rückmeldung und auf Fragen der Prüfer/-innen und des Gesprächspartners/der Gesprächspartnerin.',
          ],
        },
        {
          heading: 'Nach der Präsentation Ihres Partners/Ihrer Partnerin',
          bullets: [
            'a) Geben Sie eine Rückmeldung zur Präsentation Ihres Partners/Ihrer Partnerin (z. B. wie Ihnen die Präsentation gefallen hat, was für Sie neu oder besonders interessant war usw.).',
            'b) Stellen Sie auch eine Frage zur Präsentation Ihres Partners/Ihrer Partnerin.',
          ],
        },
      ],
      usefulPhrases: [
        {
          groupTitle: 'Rückmeldung geben (a)',
          phrases: [
            'Deine Präsentation hat mir sehr gut gefallen, weil sie klar strukturiert war.',
            'Besonders interessant fand ich deinen Bericht über die Situation in deinem Heimatland.',
          ],
        },
        {
          groupTitle: 'Frage stellen (b)',
          phrases: [
            'Ich habe noch eine Frage: Ab welchem Alter findest du ein eigenes Handy sinnvoll?',
            'Mich würde interessieren, welche Sendungen in deiner Kindheit besonders beliebt waren.',
          ],
        },
        {
          groupTitle: 'Auf Fragen reagieren',
          phrases: [
            'Das ist eine gute Frage! Ich denke, dass …',
            'Vielen Dank für deine Rückmeldung! Dazu möchte ich noch sagen, dass …',
          ],
        },
      ],
      sampleTitle: 'Muster-Rückmeldung & Frage-Antwort-Runde (Teil 3)',
      sampleTranscript:
        'Partnerin (Rückmeldung + Frage): Vielen Dank für deine Präsentation! Sie war sehr gut verständlich und die Beispiele haben mir besonders gut gefallen. Für mich war neu, dass in vielen Grundschulen die Handys ausgeschaltet bleiben müssen. Ich habe noch eine Frage: Dürfen Kinder in deiner Familie am Wochenende länger am Handy oder vor dem Fernseher sein?\nKandidat (Antwort): Danke schön für deine nette Rückmeldung! Ja, am Wochenende machen wir manchmal eine Ausnahme, zum Beispiel für einen gemeinsamen Familienfilm am Samstagabend. Unter der Woche achten die Eltern aber streng auf höchstens dreißig Minuten.',
      practiceScenario:
        'Goethe B1 Sprechen Teil 3: Rückmeldung zur Präsentation geben und auf Anschlussfragen der Prüfer oder des Gesprächspartners reagieren.',
      starterPrompt:
        'Act as a Goethe B1 speaking partner/examiner in Teil 3: give brief positive feedback on the presentation about children and mobile phones or television, then ask one clear follow-up question in German.',
    },
  ],
};

const GOETHE_B1_UEBUNGSSATZ_LESEN_PAPER: ReadingExamPaper = {
  setLabel: 'Übungssatz 2',
  paperTitle: 'ZERTIFIKAT B1 · LESEN · ÜBUNGSSATZ',
  parts: [
    {
      id: 'teil-1',
      partTitle: 'Teil 1',
      durationLabel: 'Arbeitszeit: 10 Minuten',
      instruction:
        'Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen Richtig oder Falsch?',
      kind: 'binary',
      sections: [
        {
          passageFirst: true,
          passage: {
            title: 'Lange nichts gehört ...',
            meta: 'Betreff: Lange nichts gehört ...',
            paragraphs: [
              {
                text: 'Hallo Markus,\n\nlange nichts von dir gehört, eigentlich seit dem Sommerfest im letzten Juni. Sicher hast du dich in deiner Studenten-WG gut eingelebt und schon viele neue Freunde an der Uni gefunden, oder?\nGestern musste ich an dich denken – erinnerst du dich noch an unser Gespräch über das viele Sitzen und wie wichtig es ist, sich zu bewegen? Also, ich habe gestern eine spannende Radiosendung gehört, das Thema war „Sitzen ist das neue Rauchen“. Klingt komisch, oder? Es ging zum Glück nicht ums Rauchen, denn ich habe es vor zwei Monaten endlich geschafft, damit aufzuhören. Falls du ein paar Tipps von mir brauchst, dann melde dich ...',
              },
              {
                text: 'In der Sendung ging es um das Sitzen und jetzt fällt mir selbst auf, wie wenig man sich tatsächlich so bewegt, meist nur vom Frühstückstisch an den Computer, dann aufs Sofa und zwischendurch vielleicht kurz einkaufen … Und das ist höchst ungesund, eben vergleichbar mit Rauchen. Auch beim Lernen ist Sitzen ja der Normalzustand und Bewegung die Ausnahme. Bei mir wäre es genauso, wenn ich nicht einmal pro Woche mit meinen Neffen Ausflüge mit dem Rad machen würde. Das hält mich fit. Dagegen führen gute Ratschläge wie „Geh doch joggen“ bei mir meist zu nichts … Ich glaube, wenn man bei den Menschen etwas ändern will, dann muss man es ihnen leichter machen, an ihren Gewohnheiten etwas zu ändern. In der Sendung haben sie deshalb vorgeschlagen, dass Bürogebäude anders geplant werden sollten. Spannende Idee! Das hat mich sofort an ein Bewerbungsgespräch erinnert. Damals war mir gar nicht bewusst, wie modern das Gebäude war. Ich habe nämlich zuerst den Aufzug nicht gefunden. Eigentlich hätte mir da schon im Eingangsbereich die große, schöne, breite Stiege* auffallen müssen. Im Aufzug war es dagegen eng und ungemütlich, außerdem war er sehr langsam. Auf der Stiege wäre ich natürlich viel schneller oben gewesen. Erst fand ich das eigenartig, aber eigentlich ist es eine gute Methode, damit sich die Mitarbeiter mehr bewegen.',
              },
              {
                text: 'Liebe Grüße aus Wien\nCaroline',
              },
            ],
            footerNote: '*Stiege = österreichischer Standard für „Treppe“',
          },
          example: {
            numLabel: 'Beispiel 0',
            prompt: 'Markus hatte im Juni zuletzt Kontakt zu Caroline.',
            answerLabel: 'Richtig',
          },
          questions: [
            {
              num: 1,
              prompt: 'Markus macht eine Lehre.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 2,
              prompt: 'Markus ist seit Kurzem Nichtraucher.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 3,
              prompt: 'Sitzen ist ähnlich gesundheitsschädlich wie Rauchen.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 4,
              prompt: 'Caroline lebt vollkommen ungesund.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 5,
              prompt: 'Menschen brauchen Unterstützung, um sportlicher zu werden.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 6,
              prompt: 'Vor dem Bewerbungsgespräch ist Caroline die Treppe hinaufgegangen.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
          ],
        },
      ],
    },
    {
      id: 'teil-2',
      partTitle: 'Teil 2',
      durationLabel: 'Arbeitszeit: 20 Minuten',
      instruction:
        'Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      kind: 'mcq',
      sections: [
        {
          passageFirst: true,
          passage: {
            title: 'Wohnen in Hamburg',
            paragraphs: [
              {
                text: 'Die Stadt Hamburg vermittelt seit diesem Herbst Zimmer an Studierende, die eine Wohnung suchen. Statt mit Geld bezahlen die jungen Leute für ihr neues Zuhause mit Hilfsarbeiten. Für jeden Quadratmeter des Zimmers arbeiten sie eine Stunde monatlich für ihren Vermieter oder ihre Vermieterin. Welche Arbeiten sie übernehmen, wird vorher genau festgelegt: Sie gießen z.B. die Blumen vor dem Haus oder lesen aus der Zeitung vor. Krankenpflege gehört ausdrücklich nicht zu ihren Pflichten.',
              },
              {
                text: '„In Hamburg gibt es wenige günstige Wohnungen. Die Mieten steigen jährlich. Und jeden Herbst suchen Tausende neuer Studierender ein bezahlbares Zimmer. Auf der anderen Seite gibt es Menschen, die allein in einer großen Wohnung wohnen und sich über Gesellschaft freuen,“ erklärt Thomas Schmidt, ein Mitarbeiter des Hamburger Wohnungsamtes. Meist bieten ältere Menschen ein Zimmer gegen Hilfe an. Doch auch Alleinerziehende oder Berufstätige, die viel auf Reisen sind, rufen bei Thomas Schmidt an.',
              },
              {
                text: 'Der Erfolg zeigt, dass die Stadt Hamburg auf dem richtigen Weg ist. Oft bleiben die Studierenden bis zum Ende ihres Studiums in der Wohngemeinschaft. „Und wenn es zwischendurch einmal Streit gibt,“ meint Thomas Schmidt, „dann helfe ich. Aber das ist nur selten nötig. Es funktioniert gut! Deshalb bieten inzwischen auch viele andere Städte in ganz Deutschland erfolgreich ‚Wohnen gegen Hilfe’ an.“',
              },
            ],
            footerNote: 'aus einer deutschen Zeitung',
          },
          example: {
            numLabel: 'Beispiel 0',
            prompt: 'Für diese Art des Wohnens müssen Studierende ...',
            options: [
              { key: 'a', label: 'Erfahrungen mit der Pflege von Pflanzen haben.' },
              { key: 'b', label: 'ganz bestimmte Aufgaben übernehmen.' },
              { key: 'c', label: 'sich um kranke Vermieter kümmern.' },
            ],
            answerLabel: 'b) ganz bestimmte Aufgaben übernehmen.',
          },
          questions: [
            {
              num: 7,
              prompt: 'In diesem Text geht es darum, dass das Wohnungsamt Hamburg …',
              options: [
                { key: 'a', label: 'billige Wohnungen für Wohngemeinschaften sucht.' },
                { key: 'b', label: 'einen neuen Service für Wohnungssuchende anbietet.' },
                { key: 'c', label: 'gegen zu hohe Wohnungsmieten in der Stadt kämpft.' },
              ],
              correctKey: 'b',
            },
            {
              num: 8,
              prompt: 'Vermieter interessieren sich für die Wohngemeinschaften, weil sie ...',
              options: [
                { key: 'a', label: 'die Vorteile des Zusammenwohnens nutzen wollen.' },
                { key: 'b', label: 'jungen Studierenden gerne helfen möchten.' },
                { key: 'c', label: 'sich ihre Wohnung nicht mehr leisten können.' },
              ],
              correctKey: 'a',
            },
            {
              num: 9,
              prompt: 'Thomas Schmidt sagt, dass …',
              options: [
                { key: 'a', label: 'die Studierenden nach einem Semester ausziehen.' },
                { key: 'b', label: 'er die Wohngemeinschaften bei Problemen unterstützt.' },
                { key: 'c', label: 'überall in Deutschland ähnliche Projekte geplant sind.' },
              ],
              correctKey: 'b',
            },
          ],
        },
        {
          passageFirst: true,
          passage: {
            title: 'Je älter, desto glücklicher',
            paragraphs: [
              {
                text: 'In einer Studie wurden Schweizerinnen und Schweizer gefragt, wie sie ihre Lebensqualität einschätzen. Das Ergebnis überrascht: Am glücklichsten sind ältere Menschen, die in einer Partnerschaft leben und keine Kinder haben.',
              },
              {
                text: 'Der Psychologe Peter Lorenz bestätigt: „Menschen fühlen sich mit zunehmendem Alter wohler. Zufrieden sind Menschen auch in jungen Jahren. In der Mitte des Lebens gibt es allerdings ein Tief: Den 30- bis 40-Jährigen sind die Karriere und die Gründung einer Familie sehr wichtig. Doch plötzlich stehen die Kinder im Vordergrund und Zeit für den Partner und persönliche Interessen wie Reisen, Theater, Sport und Lesen fehlt. Deshalb sind die Leute in diesem Alter oft unzufrieden. Mit steigendem Alter haben die Menschen dann wieder Zeit für ihre Interessen und realisieren, dass nicht nur ewige Jugend mit Fitness und glatter Haut glücklich macht“.',
              },
              {
                text: 'Laut Psychologe Lorenz erhöhen Kinder die Zufriedenheit kaum. Das Alltagsleben mit Kindern ist oft stressig. Häufig arbeiten beide Elternteile und die Tagesplanung ist schwierig. Sich um die Kinder kümmern, einkaufen, den Haushalt machen – immer hat man zu wenig Zeit. Nachwuchs bedeutet aber auch Glück, trotz all dem Stress, den er produziert. Der wichtigste Faktor für ein glückliches Leben ist ein Sozialleben, das funktioniert: Kommunikation, gemeinsame Zeit und Unterstützung im Freundes- und Familienkreis.',
              },
            ],
            footerNote: 'aus einer Schweizer Zeitschrift',
          },
          questions: [
            {
              num: 10,
              prompt: 'Im Text geht es darum, ...',
              options: [
                { key: 'a', label: 'was die Lebensqualität verbessert.' },
                { key: 'b', label: 'wie Junge und Alte miteinander umgehen.' },
                { key: 'c', label: 'wann man im Leben am zufriedensten ist.' },
              ],
              correctKey: 'c',
            },
            {
              num: 11,
              prompt: 'Im mittleren Lebensalter ...',
              options: [
                { key: 'a', label: 'sind Menschen mit Familie weniger gestresst.' },
                { key: 'b', label: 'spielt beruflicher Erfolg eine wichtige Rolle.' },
                { key: 'c', label: 'ist die Partnerschaft am wichtigsten.' },
              ],
              correctKey: 'b',
            },
            {
              num: 12,
              prompt: 'Ältere Menschen sind glücklicher, weil sie ...',
              options: [
                { key: 'a', label: 'schon beruflichen Erfolg hatten.' },
                { key: 'b', label: 'mehr Raum für ihre Hobbys haben.' },
                { key: 'c', label: 'sich noch jugendlich und fit fühlen.' },
              ],
              correctKey: 'b',
            },
          ],
        },
      ],
    },
    {
      id: 'teil-3',
      partTitle: 'Teil 3',
      durationLabel: 'Arbeitszeit: 10 Minuten',
      instruction:
        'Lesen Sie die Situationen 13 bis 19 und die Anzeigen A bis J aus verschiedenen deutschsprachigen Medien. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Die Anzeige aus dem Beispiel können Sie nicht mehr verwenden. Für eine Situation gibt es keine passende Anzeige. In diesem Fall schreiben Sie 0.',
      contextLine:
        'In den Sommerferien möchten junge Menschen Geld verdienen und suchen dafür passende Ferienjobs.',
      kind: 'matching',
      example: {
        numLabel: 'Beispiel 0',
        prompt: 'Tamara spricht mehrere Sprachen und ist sehr kommunikativ.',
        answerLabel: 'Anzeige: j',
      },
      matchingOptions: ['0', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'],
      questions: [
        {
          num: 13,
          prompt: 'Johannes repariert gerne Fahrzeuge und möchte das später zu seinem Beruf machen.',
          options: [],
          correctKey: 'a',
        },
        {
          num: 14,
          prompt: 'Riccardo ist Literaturstudent. Im Sommer besucht er vormittags einen Sprachkurs.',
          options: [],
          correctKey: 'i',
        },
        {
          num: 15,
          prompt: 'Miro ist sehr sportlich und es macht ihm nichts aus früh aufzustehen.',
          options: [],
          correctKey: 'c',
        },
        {
          num: 16,
          prompt: 'Anne studiert Sport und möchte in den Ferien auf kleine Kinder aufpassen.',
          options: [],
          correctKey: '0',
        },
        {
          num: 17,
          prompt: 'Florian möchte nachmittags arbeiten. Körperliche Arbeit ist für ihn kein Problem.',
          options: [],
          correctKey: 'b',
        },
        {
          num: 18,
          prompt: 'Yvonne liebt Bücher über alles und sucht einen 8-Stunden-Job für die Ferien.',
          options: [],
          correctKey: 'f',
        },
        {
          num: 19,
          prompt: 'Stella möchte im Sommer Erfahrungen für ihre Ausbildung zur Köchin sammeln.',
          options: [],
          correctKey: 'd',
        },
      ],
      ads: [
        {
          letter: 'a',
          title: 'Heckener Racing Motorradzubehör',
          lines: [
            'bietet technisch interessierten Jugendlichen gut bezahlte Ferienarbeit für Verkauf und Werkstatt.',
            'Schicke deine Bewerbung bis 31. Mai per E-Mail an: ch.rothenspieler@heckener.net',
            'Betreff: Ferienjob',
          ],
          contact: 'ch.rothenspieler@heckener.net',
        },
        {
          letter: 'b',
          title: 'EFH Fahrradfachmarkt',
          lines: [
            'braucht Lagermitarbeiter /-in für Transportarbeiten',
            'Teilzeitarbeit im Juli/August, täglich 14 -18 Uhr.',
            'Beste Bezahlung!',
            'Bewerbungen richten Sie bitte an Frau Allegro oder rufen Sie uns an:',
          ],
          contact: '08456 – 123 987',
        },
        {
          letter: 'c',
          title: 'Du brauchst einen rasanten Job? Wir haben ihn!',
          lines: [
            'Xpress Kurierdienst möchte sein junges und dynamisches Team verstärken und sucht für Juli und August Fahrradkuriere mit Freude an der Geschwindigkeit.',
            'Fahrräder und Ausrüstung werden von uns gestellt.',
            'Arbeitsbeginn: morgens ab 5 Uhr.',
          ],
          contact: 'E-Mail bitte an: xpress-kd@hotmail.com',
        },
        {
          letter: 'd',
          title: 'Aushilfe gesucht!',
          lines: [
            'Hotel Bergblick sucht für die kommende Sommersaison noch dringend eine Aushilfe (m/w) für die Küche.',
            'Fragen Sie nach Frau Conrad.',
          ],
          contact: 'Tel.: 0049 786 – 800321',
        },
        {
          letter: 'e',
          title: 'Kinderkrippe MAX&MORITZ sucht Vertretung wegen Mutterschaft (12 Monate ab August)',
          lines: [
            'Sie sind ausgebildete/-r Erzieher/-in und haben ein Herz für kleine Kinder?',
            'Wir bieten ein Arbeitsumfeld, in dem Sie Erfahrung und Persönlichkeit einbringen können.',
          ],
          contact: 'Bewerbungen unter: 089 3344 oder bewerbung@mm.de',
        },
        {
          letter: 'f',
          title: 'Sommerzeit – Urlaubszeit – Lesezeit',
          lines: [
            'Du kannst gut mit Menschen umgehen, bist belesen und möchtest in den Ferien ganztags arbeiten?',
            'Dann bist du die perfekte Urlaubsvertretung in unserer Buchhandlung am Alten Markt in Salzburg!',
          ],
          contact: 'Info unter: heyd@buchhandlung.at',
        },
        {
          letter: 'g',
          title: 'Teddy-Sport-Mode',
          lines: [
            'sucht Aushilfe fürs Büro (m/w)',
            'Zeitraum: Juli - August, jeweils von 10-13 Uhr',
            'Aufgabenbereiche: Abrechnung und Ablage',
            'Voraussetzungen: Eigeninitiative und Flexibilität',
            'Sie sind interessiert? Dann schicken Sie eine E-Mail an:',
          ],
          contact: 'info@teddy-sport.at',
        },
        {
          letter: 'h',
          title: 'Hamburger Grill „Eddie und Sam“',
          lines: [
            'sucht für Jahresstelle ehestmöglich Koch/Köchin.',
            'Voraussetzung: Berufserfahrung und Englischkenntnisse',
            'Guter Verdienst!',
            'Bewerben Sie sich bei Eddie Muhr:',
          ],
          contact: '05643-6745',
        },
        {
          letter: 'i',
          title: 'Wir bieten die ideale Beschäftigung für die Ferien!',
          lines: [
            'Unsere Stadtbibliothek sucht Aushilfe(n) zur Neugestaltung der Lese-Ecke „Kinder- und Jugendbücher“.',
            'Ca. vier Stunden/Tag, freie Zeiteinteilung.',
            'Fremdsprachen von Vorteil!',
            'Die Bezahlung erfolgt nach Stunden.',
          ],
          contact: 'Bewerbungen: m.techner@biblio.net',
        },
        {
          letter: 'j',
          title: '„Junge Leute entdecken die Stadt!“',
          lines: [
            'Du bist kontaktfreudig, ein Sprachentalent und kennst unsere Stadt?',
            'Dann bewirb dich bei der Stadtverwaltung als Jugend-Fremdenführer/-in!',
          ],
          contact: 'E-Mail an: stadtverwaltung@klu.at',
          isExampleUsed: true,
        },
      ],
    },
    {
      id: 'teil-4',
      partTitle: 'Teil 4',
      durationLabel: 'Arbeitszeit: 15 Minuten',
      instruction:
        'Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für eine Geschwindigkeitsbeschränkung auf deutschen Autobahnen, Ja oder Nein?',
      contextLine:
        'Auf deutschen Autobahnen kann man oft so schnell fahren, wie man möchte. Das gefällt nicht allen. In einem Internetforum lesen Sie Kommentare zur Frage „Höchstgeschwindigkeit 120 km/h?“.',
      kind: 'binary',
      sections: [
        {
          passageFirst: false,
          example: {
            numLabel: 'Beispiel 0',
            prompt: 'Mariella',
            answerLabel: 'Nein',
          },
          questions: [
            {
              num: 20,
              prompt: 'Fabian',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 21,
              prompt: 'Christian',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 22,
              prompt: 'Sophie',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Ja',
            },
            {
              num: 23,
              prompt: 'Patrick',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Ja',
            },
            {
              num: 24,
              prompt: 'Stefan',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Ja',
            },
            {
              num: 25,
              prompt: 'Carola',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
            {
              num: 26,
              prompt: 'Severin',
              options: [
                { key: 'Ja', label: 'Ja' },
                { key: 'Nein', label: 'Nein' },
              ],
              correctKey: 'Nein',
            },
          ],
          passage: {
            title: 'LESERBRIEFE',
            paragraphs: [
              {
                lead: 'Beispiel',
                text: 'Ich fahre oft beruflich nach Deutschland und freue mich jedes Mal, schnell voranzukommen. Bei uns in Österreich sind die Autobahnen leider auf 130 km/h begrenzt – wenn auf der Straße nichts los ist, ist das wirklich langsam! Ich finde, die Deutschen haben ein gutes System, und vielen Ausländern und Deutschen gefällt das. Warum sollte man es also ändern?\nMariella, 34, Klagenfurt',
              },
              {
                lead: '20',
                text: 'Geschwindigkeitsbeschränkungen in Städten und auf Landstraßen sind wichtig und gut, aber auf Autobahnen wären sie meiner Meinung nach eine echte verkehrspolitische Fehlentscheidung. Viele Unfälle passieren doch, weil die Leute auf der rechten Spur viel zu langsam fahren. Ich lasse mich jedenfalls auf vierspurigen Straßen nicht beschränken.\nFabian, 22, Freiberg',
              },
              {
                lead: '21',
                text: 'Ich fahre jährlich 30.000 km Auto, vor allem nachts. Die Strecke Salzburg – Köln schaffe ich deutlich unter sechs Stunden. Mit Tempolimit wäre es sicher eine Stunde mehr. Klar ist es gefährlicher, mit 180 km/h zu fahren, aber wer aufmerksam Auto fährt, minimiert das Risiko und spart Zeit.\nChristian, 31, Salzburg',
              },
              {
                lead: '22',
                text: 'Wer gegen das Tempolimit ist, spricht oft von der deutschen Regulierungswut. Vielleicht stimmt es ja, dass die Deutschen normalerweise viel regeln wollen. Doch schauen wir uns mal um: Kaum ein anderes Land hat kein Tempolimit. „Persönliche Freiheit zu entscheiden“ ist ein ziemlich schwaches Argument, denn bei Tempo 200 gefährdet man nicht nur sich selbst, sondern alle anderen mit!\nSophie, 46, Hannover',
              },
              {
                lead: '23',
                text: 'In der Schweiz gilt das maximale Tempo von 120 km/h auf Autobahnen, so habe ich das Autofahren gelernt. Wenn ich dann nach Deutschland komme, bin ich überrascht, dass es eigentlich mehr Staus gibt als bei uns und nicht schneller geht. Außerdem stresst es mich ziemlich, wenn die ganze Zeit jemand überholt.\nPatrick, 52, Zürich',
              },
              {
                lead: '24',
                text: 'Bei Tempo 120 kann man mit Tempomat gelassen fahren. Einen deutlichen Zeitverlust kann ich persönlich nicht feststellen. Ich bin selbst im Außendienst und fahre circa 50.000 km pro Jahr. Mir würde jedenfalls keine Freiheit genommen. Wenn ich mal schnell fahren will, dann geht‘s auf eine spezielle Trainingsstrecke, wo ich mich mit einem Rennwagen austoben kann, ohne andere zu gefährden.\nStefan, 37, Koblenz',
              },
              {
                lead: '25',
                text: 'Ein Tempolimit ist ideologischer Unsinn, der immer wieder einmal aufgewärmt wird. Wer will, kann ja langsamer fahren. Ich habe kein Problem damit, wenn wir das einzige Land ohne Beschränkungen auf Autobahnen bleiben. Die meisten Unfälle passieren sowieso dort, wo es Tempolimits gibt.\nCarola, 28, Pforzheim',
              },
              {
                lead: '26',
                text: 'Seien wir mal ehrlich: Wer schnell fahren will, tut das auch, egal ob es eine Beschränkung gibt oder nicht. So viel Polizei kann man gar nicht bezahlen! In Deutschland wissen wenigstens alle, dass jeden Moment einer mit 200 km/h von hinten angerast kommen kann. Immerhin führt das doch dazu, dass die Leute ordentlich Auto fahren können.\nSeverin, 48, Bern',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'teil-5',
      partTitle: 'Teil 5',
      durationLabel: 'Arbeitszeit: 10 Minuten',
      instruction:
        'Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
      contextLine:
        'Sie informieren sich über die Hausordnung eines Fitness-Studios, in dem Sie kürzlich Mitglied geworden sind.',
      kind: 'mcq',
      sections: [
        {
          passageFirst: false,
          questions: [
            {
              num: 27,
              prompt: 'Ein Handtuch …',
              options: [
                { key: 'a', label: 'kann man an der Rezeption für sieben Euro kaufen.' },
                { key: 'b', label: 'soll man für das Training dabei haben.' },
                { key: 'c', label: 'ist in der Sauna nicht unbedingt notwendig.' },
              ],
              correctKey: 'b',
            },
            {
              num: 28,
              prompt: 'Das Fitness-Studio ...',
              options: [
                { key: 'a', label: 'schließt an Wochenenden eine halbe Stunde früher als in der Woche.' },
                { key: 'b', label: 'verlangt fünf Euro, wenn man seinen Ausweis nicht dabei hat.' },
                { key: 'c', label: 'kann bei Verlust einen neuen Ausweis ausstellen.' },
              ],
              correctKey: 'c',
            },
            {
              num: 29,
              prompt: 'Die Kunden sollen ...',
              options: [
                { key: 'a', label: 'die Duschen ohne Schuhe betreten.' },
                { key: 'b', label: 'die Schuhe wechseln, wenn sie von draußen kommen.' },
                { key: 'c', label: 'zum Training keine persönlichen Gegenstände mitbringen.' },
              ],
              correctKey: 'b',
            },
            {
              num: 30,
              prompt: 'Laut Hausordnung darf man ...',
              options: [
                { key: 'a', label: 'Essen von zu Hause mitbringen.' },
                { key: 'b', label: 'im Studio sein Mobiltelefon benutzen.' },
                { key: 'c', label: 'auf den Terrassen rauchen.' },
              ],
              correctKey: 'a',
            },
          ],
          passage: {
            title: 'FITNESS-STUDIO HAUSORDNUNG',
            paragraphs: [
              {
                lead: 'Allgemein:',
                text: 'Die Hausordnung ist für alle Mitglieder und Besucher des Fitness-Studios verbindlich. Beim Betreten des Studios ist der Nutzer verpflichtet, seinen Ausweis an der Rezeption abzugeben. Im Verlustfall kostet der Ersatzausweis € 5,-, es sei denn, der Verlust ist vom Studio zu vertreten.',
              },
              {
                lead: 'Nutzung:',
                text: 'Das Studio ist montags bis samstags von 6.00 Uhr bis 24.00 Uhr, sonn- und feiertags von 9.00 Uhr bis 22.00 Uhr geöffnet. Wir bitten Sie, mit dem Training nicht später als eine halbe Stunde vor Schließen des Studios zu beginnen. Im gesamten Gebäude und auf den Terrassen besteht Rauchverbot. Bitte schalten Sie Ihr Handy aus. Mitgebrachte Speisen und Getränke dürfen nur im Lounge- und Thekenbereich eingenommen werden.',
              },
              {
                lead: 'Sauberkeit und Hygiene:',
                text: 'Wir bitten Sie, während des Trainings immer ein Handtuch mit sich zu führen und damit die Auflageflächen an den Geräten abzudecken. Sollten Sie keins dabeihaben, stellen wir Ihnen für € 7,- ein Handtuch zur Verfügung, das nach Gebrauch an der Rezeption abzugeben ist. Benutzen Sie die Sauna bitte nicht, ohne ein Handtuch unterzulegen, um so jegliche Berührung mit den Holzteilen auszuschließen.\nEs wird empfohlen, mit festen Schuhen zu trainieren. Bitte tragen Sie in den Trainingsräumen nur Schuhe, die Sie vorher nicht im Freien benutzt haben. Tragen Sie in den Duschen und in der Sauna immer Badeschuhe.',
              },
              {
                lead: 'Haftung:',
                text: 'Beim Verlassen des Studios achten Sie bitte darauf, dass Sie keine persönlichen Gegenstände in den Räumen vergessen. Für den Verlust von Gegenständen, die nicht für das Training benötigt werden, übernimmt das Studio keine Haftung.',
              },
            ],
          },
        },
      ],
    },
  ],
};

const GOETHE_B1_UEBUNGSSATZ_HOEREN_PAPER: ListeningExamPaper = {
  setLabel: 'Übungssatz 2',
  paperTitle: 'ZERTIFIKAT B1 · HÖREN · ÜBUNGSSATZ',
  audioUrl: '/assets/audio/goethe-b1-uebungssatz-hoeren-komplett.mp3',
  audioTitle: 'Goethe-Zertifikat B1 · Übungssatz Hören',
  parts: [
    {
      id: 'teil-1',
      partTitle: 'Teil 1',
      durationLabel: 'ca. 11 Minuten (11:26)',
      audioUrl: '/assets/audio/goethe-b1-uebungssatz-hoeren-teil-1.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung. Lesen Sie zuerst das Beispiel. Dazu haben Sie 10 Sekunden Zeit.',
      kind: 'paired',
      groups: [
        {
          groupTitle: 'Beispiel',
          isExample: true,
          exampleItems: [
            {
              numLabel: '01',
              prompt: 'Frank schlägt Jan vor, nach Sizilien zu fliegen.',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              answerKey: 'Richtig',
            },
            {
              numLabel: '02',
              prompt: 'Wo möchte Frank am liebsten übernachten?',
              options: [
                { key: 'a', label: 'bei Verwandten' },
                { key: 'b', label: 'im Hotel' },
                { key: 'c', label: 'im Zelt' },
              ],
              answerKey: 'c',
            },
          ],
          questions: [],
        },
        {
          groupTitle: 'Text 1',
          questions: [
            {
              num: 1,
              prompt: 'Der Fernseher von Frau Hüttner wurde repariert.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 2,
              prompt: 'Sie soll ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'den Fernseher abholen.' },
                { key: 'b', label: 'mit dem Geschäft telefonieren.' },
                { key: 'c', label: 'noch 150 Euro bezahlen.' },
              ],
              correctKey: 'b',
            },
          ],
        },
        {
          groupTitle: 'Text 2',
          questions: [
            {
              num: 3,
              prompt: 'Die Fahrradtour fällt wegen schlechtem Wetter aus.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 4,
              prompt: 'Nina ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'bittet Eva, Getränke einzukaufen.' },
                { key: 'b', label: 'holt Eva zu Hause ab.' },
                { key: 'c', label: 'möchte lieber essen gehen.' },
              ],
              correctKey: 'c',
            },
          ],
        },
        {
          groupTitle: 'Text 3',
          questions: [
            {
              num: 5,
              prompt: 'Bei „Zahltag“ kann man etwas gewinnen.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 6,
              prompt: 'Die Rechnung ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'muss einen bestimmten Betrag haben.' },
                { key: 'b', label: 'soll per Post gesendet werden.' },
                { key: 'c', label: 'wird in der Sendung genannt.' },
              ],
              correctKey: 'c',
            },
          ],
        },
        {
          groupTitle: 'Text 4',
          questions: [
            {
              num: 7,
              prompt: 'Der Termin muss verschoben werden.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Richtig',
            },
            {
              num: 8,
              prompt: 'Herr Reitmann ...',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'bekommt Geld zurück.' },
                { key: 'b', label: 'muss ab sofort mehr Miete zahlen.' },
                { key: 'c', label: 'soll Frau Steger zurückrufen.' },
              ],
              correctKey: 'a',
            },
          ],
        },
        {
          groupTitle: 'Text 5',
          questions: [
            {
              num: 9,
              prompt: 'Sie hören eine Werbung für Sehenswürdigkeiten.',
              kind: 'binary',
              options: [
                { key: 'Richtig', label: 'Richtig' },
                { key: 'Falsch', label: 'Falsch' },
              ],
              correctKey: 'Falsch',
            },
            {
              num: 10,
              prompt: 'Mit dem Citypass kann man …',
              kind: 'mcq',
              options: [
                { key: 'a', label: 'Busse und Bahnen in und um München nutzen.' },
                { key: 'b', label: 'Sehenswürdigkeiten gratis besuchen.' },
                { key: 'c', label: 'günstig in der Stadt einkaufen.' },
              ],
              correctKey: 'a',
            },
          ],
        },
      ],
    },
    {
      id: 'teil-2',
      partTitle: 'Teil 2',
      durationLabel: 'ca. 5 Minuten (05:07)',
      audioUrl: '/assets/audio/goethe-b1-uebungssatz-hoeren-teil-2.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c. Lesen Sie jetzt die Aufgaben 11 bis 15. Dazu haben Sie 60 Sekunden Zeit.',
      contextLine: 'Sie nehmen an einem einwöchigen Sportprogramm teil. Zu Beginn bekommen Sie einige Informationen.',
      kind: 'mcq',
      questions: [
        {
          num: 11,
          prompt: 'Die Teilnehmer ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'bekommen täglich Tipps für das Frühstück.' },
            { key: 'b', label: 'kochen das Mittag- und Abendessen.' },
            { key: 'c', label: 'sind selbst für das Frühstück zuständig.' },
          ],
          correctKey: 'c',
        },
        {
          num: 12,
          prompt: 'Das Frühsportprogramm ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'beginnt um 7:30 Uhr.' },
            { key: 'b', label: 'ist freiwillig.' },
            { key: 'c', label: 'ist in der Sporthalle.' },
          ],
          correctKey: 'b',
        },
        {
          num: 13,
          prompt: 'Die Teilnehmer müssen sich einen Tag früher anmelden für ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'die Ballsportarten.' },
            { key: 'b', label: 'die Radtour.' },
            { key: 'c', label: 'die Tennisstunden.' },
          ],
          correctKey: 'b',
        },
        {
          num: 14,
          prompt: 'Abends können die Teilnehmer ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'eine Trainingsstunde halten.' },
            { key: 'b', label: 'ein Sportgeschäft besuchen.' },
            { key: 'c', label: 'im Hallenbad trainieren.' },
          ],
          correctKey: 'c',
        },
        {
          num: 15,
          prompt: 'Bei der Abschlussfeier gibt es ...',
          kind: 'mcq',
          options: [
            { key: 'a', label: 'etwas zu essen.' },
            { key: 'b', label: 'eine Tanzparty.' },
            { key: 'c', label: 'Zertifikate für alle Teilnehmer.' },
          ],
          correctKey: 'a',
        },
      ],
    },
    {
      id: 'teil-3',
      partTitle: 'Teil 3',
      durationLabel: 'ca. 5 Minuten (04:45)',
      audioUrl: '/assets/audio/goethe-b1-uebungssatz-hoeren-teil-3.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen Richtig oder Falsch? Lesen Sie jetzt die Aufgaben 16 bis 22. Dazu haben Sie 60 Sekunden Zeit.',
      contextLine:
        'Sie sitzen in der Straßenbahn und hören, wie sich eine Frau und ein Mann, Elena und Fabian, über das Wochenende unterhalten.',
      kind: 'binary',
      questions: [
        {
          num: 16,
          prompt: 'Fabian musste am Wochenende arbeiten.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 17,
          prompt: 'Elenas Wandertour war anstrengend.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
        {
          num: 18,
          prompt: 'Elena hat in einer Pension übernachtet.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 19,
          prompt: 'Elena hat sich neue Wanderschuhe gekauft.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
        {
          num: 20,
          prompt: 'Das Wetter in den Bergen war schlecht.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Falsch',
        },
        {
          num: 21,
          prompt: 'Elena und ihre Schwester haben sich auf der Wanderung verlaufen.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
        {
          num: 22,
          prompt: 'Elenas Cousine hat die nächste Wandertour vorbereitet.',
          kind: 'binary',
          options: [
            { key: 'Richtig', label: 'Richtig' },
            { key: 'Falsch', label: 'Falsch' },
          ],
          correctKey: 'Richtig',
        },
      ],
    },
    {
      id: 'teil-4',
      partTitle: 'Teil 4',
      durationLabel: 'ca. 18 Minuten (17:56)',
      audioUrl: '/assets/audio/goethe-b1-uebungssatz-hoeren-teil-4.mp3',
      startSeconds: 0,
      instruction:
        'Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was? Lesen Sie jetzt die Aussagen 23 bis 30. Dazu haben Sie 60 Sekunden Zeit.',
      contextLine:
        'Im Radio spricht der Moderator der Sendung „Rund um Deutschland“ mit dem Sprachforscher Wolfgang Meyer und mit Angelika Steffens, der Elternsprecherin in der Klasse ihres Sohnes, über das Thema Fremdsprachen.',
      kind: 'speaker',
      speakerColumns: [
        { key: 'a', label: 'Moderator' },
        { key: 'b', label: 'Wolfgang Meyer' },
        { key: 'c', label: 'Angelika Steffens' },
      ],
      example: {
        numLabel: '0',
        prompt: 'Es ist für Kinder einfach, andere Sprachen zu lernen.',
        answerKey: 'b',
      },
      questions: [
        {
          num: 23,
          prompt: 'Fremdsprachen sind wichtig für den Beruf.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'c',
        },
        {
          num: 24,
          prompt: 'Die Muttersprache ist für das Erlernen einer Fremdsprache wichtig.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'a',
        },
        {
          num: 25,
          prompt: 'Im Erwachsenenalter ist Fremdsprachenlernen nicht mehr leicht.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'b',
        },
        {
          num: 26,
          prompt: 'Eine zweite Sprache zu lernen, bedeutet für Schüler viel zusätzliche Arbeit.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'c',
        },
        {
          num: 27,
          prompt: 'Fremdsprachen lernen die Kinder am leichtesten, die zweisprachig aufwachsen.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'b',
        },
        {
          num: 28,
          prompt: 'Zweisprachige Kinder vermischen die Sprachen nur in bestimmten Situationen.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'b',
        },
        {
          num: 29,
          prompt: 'Kinder aus verschiedenen Kulturen können auch ohne Sprache kommunizieren.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'c',
        },
        {
          num: 30,
          prompt: 'Auch mit Musik können Kinder Sprachen lernen.',
          kind: 'speaker',
          options: [
            { key: 'a', label: 'Moderator' },
            { key: 'b', label: 'Wolfgang Meyer' },
            { key: 'c', label: 'Angelika Steffens' },
          ],
          correctKey: 'b',
        },
      ],
    },
  ],
};

const GOETHE_B1_UEBUNGSSATZ_SCHREIBEN_PAPER: WritingExamPaper = {
  setLabel: 'Übungssatz 2',
  paperTitle: 'ZERTIFIKAT B1 · SCHREIBEN · ÜBUNGSSATZ',
  totalDurationLabel: 'Arbeitszeit insgesamt: 60 Minuten',
  answerSheetPdfUrl: '/assets/aistudio/modelsazt_2_cfa71e2b.pdf',
  parts: [
    {
      id: 'aufgabe-1',
      partTitle: 'Aufgabe 1',
      durationLabel: 'Arbeitszeit: 20 Minuten',
      targetWords: 80,
      wordTargetLabel: 'circa 80 Wörter',
      formatLabel: 'Persönliche E-Mail (informell)',
      situationLines: [
        'Sie haben online Deutsch gelernt und berichten Ihrer Freundin/Ihrem Freund darüber.',
      ],
      bulletPoints: [
        'Beschreiben Sie: Wie haben Sie gelernt?',
        'Begründen Sie: Welche Vorteile hat das Lernen mit dem Computer?',
        'Machen Sie einen Vorschlag für ein Treffen.',
      ],
      closingInstructions: [
        'Schreiben Sie eine E-Mail (circa 80 Wörter).',
        'Schreiben Sie etwas zu allen drei Punkten.',
        'Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).',
      ],
      criteria: [
        'Erfüllung der Aufgabe (alle 3 Inhaltspunkte + Anrede/Einleitung/Schluss)',
        'Kohärenz (logische Reihenfolge & passende Konnektoren)',
        'Wortschatz (treffende Alltagssprache)',
        'Strukturen (Verbstellung, Perfekt/Präteritum, Nebensätze)',
      ],
      sampleAnswer:
        'Lieber Lukas,\n\nwie geht es dir? Ich wollte dir erzählen, dass ich in den letzten Monaten einen Online-Deutschkurs gemacht habe. Jeden Abend habe ich am Laptop interaktive Übungen gelöst, Videos angeschaut und zweimal pro Woche per Videochat mit einer Lehrerin gesprochen. Das Lernen mit dem Computer hat viele Vorteile, weil man zeitlich völlig flexibel ist und schwierige Themen jederzeit wiederholen kann. Wollen wir uns nächsten Samstag um 15 Uhr im Café treffen? Dann zeige ich dir das Programm!\n\nViele Grüße\nNora',
    },
    {
      id: 'aufgabe-2',
      partTitle: 'Aufgabe 2',
      durationLabel: 'Arbeitszeit: 25 Minuten',
      targetWords: 80,
      wordTargetLabel: 'circa 80 Wörter',
      formatLabel: 'Diskussionsbeitrag / Meinung',
      situationLines: [
        'Sie haben im Fernsehen eine Diskussionssendung zum Thema „Feste Arbeitszeiten“ gesehen.',
        'Im Online-Gästebuch der Sendung finden Sie folgende Meinung:',
      ],
      guestbookQuote: {
        siteUrl: 'www.diskussion-aktuell.de',
        boardTitle: 'Gästebuch',
        timestamp: '05.01. 17:23 Uhr',
        author: 'Jessica',
        text: 'Ich arbeite von 9.00 bis 17.30 Uhr. Die festen Arbeitszeiten sind schon praktisch: Ich habe einen geregelten Tagesablauf, kann pünktlich das Büro verlassen und bin für Kunden immer zu erreichen. Seitdem ich zwei kleine Kinder habe, wäre ich jedoch gerne flexibler.',
      },
      closingInstructions: ['Schreiben Sie nun Ihre Meinung zum Thema (circa 80 Wörter).'],
      criteria: [
        'Erfüllung der Aufgabe (Bezug auf das Thema & eigene Meinung)',
        'Kohärenz (Begründungen mit weil/deshalb, klarer Aufbau)',
        'Wortschatz (Meinungsäußerung & Thema Arbeitswelt/Familie)',
        'Strukturen (Nebensätze, Modalverben, Satzbau)',
      ],
      sampleAnswer:
        'Ich kann Jessica sehr gut verstehen. Feste Arbeitszeiten haben zwar den Vorteil, dass Beruf und Freizeit klar getrennt sind und man abends pünktlich Feierabend machen kann. Trotzdem halte ich flexible Arbeitszeiten heute für viel zeitgemäßer. Gerade Eltern mit kleinen Kindern oder Menschen, die früh besonders produktiv sind, profitieren davon, wenn sie ihren Arbeitstag selbst einteilen dürfen. Wichtig ist nur, dass es im Team feste Kernzeiten gibt, damit die Zusammenarbeit mit Kollegen und Kunden weiterhin gut funktioniert.',
    },
    {
      id: 'aufgabe-3',
      partTitle: 'Aufgabe 3',
      durationLabel: 'Arbeitszeit: 15 Minuten',
      targetWords: 40,
      wordTargetLabel: 'circa 40 Wörter',
      formatLabel: 'Formelle E-Mail (Entschuldigung)',
      situationLines: [
        'Sie haben sich für den Kurs „Erfolgreich präsentieren“ angemeldet.',
        'Zu dem ersten Termin können Sie aber nicht kommen.',
      ],
      closingInstructions: [
        'Schreiben Sie an Ihren Kursleiter, Herrn Weber. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.',
        'Schreiben Sie eine E-Mail (circa 40 Wörter).',
        'Vergessen Sie nicht die Anrede und den Gruß am Schluss.',
      ],
      criteria: [
        'Erfüllung der Aufgabe (höfliche Entschuldigung + Grund + Anrede/Gruß)',
        'Kohärenz (klare, höfliche Übergänge)',
        'Wortschatz (formelles Register mit Sie/Ihnen)',
        'Strukturen (korrekte Höflichkeitsformen)',
      ],
      sampleAnswer:
        'Sehr geehrter Herr Weber,\n\nich freue mich sehr auf Ihren Kurs „Erfolgreich präsentieren“. Leider muss ich mich für den ersten Termin entschuldigen, da ich kurzfristig auf eine Dienstreise fahren muss. Ab dem zweiten Termin bin ich selbstverständlich regelmäßig dabei.\n\nMit freundlichen Grüßen\nDaniela Braun',
    },
  ],
};

const GOETHE_B1_UEBUNGSSATZ_SPRECHEN_PAPER: SpeakingExamPaper = {
  setLabel: 'Übungssatz 2',
  paperTitle: 'ZERTIFIKAT B1 · SPRECHEN · ÜBUNGSSATZ',
  totalDurationLabel: 'Vorbereitung: 15 Min. · Prüfung (Paar): ca. 15 Min.',
  candidateSheetPdfUrl: '/assets/aistudio/modelsazt_2_cfa71e2b.pdf',
  parts: [
    {
      id: 'teil-1',
      partTitle: 'Teil 1',
      subtitle: 'Gemeinsam etwas planen',
      durationLabel: 'Dauer: circa drei Minuten',
      durationSeconds: 180,
      leadInstructions: [
        'Sie haben zusammen bei einem Wettbewerb teilgenommen und einen einwöchigen Sprachkurs für zwei Personen in Köln gewonnen. Planen Sie gemeinsam die Reise.',
        'Sprechen Sie über die Punkte unten, machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihres Gesprächspartners/Ihrer Gesprächspartnerin.',
        'Planen und entscheiden Sie gemeinsam, was Sie tun möchten.',
      ],
      planningCardTitle: 'Reise nach Köln planen',
      planningPoints: [
        'Wann?',
        'Wie hinkommen? (Flug, Bahn, ...)',
        'Wo wohnen? (Hotel, bei Familien, ...)',
        'Was mitnehmen?',
        'Weitere eigene Ideen (z. B. Freizeitprogramm, Kölner Dom besichtigen, Budget)',
      ],
      usefulPhrases: [
        {
          groupTitle: 'Vorschläge machen',
          phrases: [
            'Ich schlage vor, dass wir die Reise im August in den Sommerferien machen.',
            'Wie wäre es, wenn wir den ICE nach Köln nehmen? Das ist bequem und umweltfreundlich.',
            'Wir könnten bei einer Gastfamilie wohnen, damit wir noch mehr Deutsch sprechen.',
          ],
        },
        {
          groupTitle: 'Zustimmen & Nachfragen',
          phrases: [
            'Das klingt super! Welcher Reisetermin passt dir am besten?',
            'Einverstanden! Sollen wir auch einen Regenmantel und bequeme Schuhe einpacken?',
          ],
        },
        {
          groupTitle: 'Ablehnen & Alternative nennen',
          phrases: [
            'Fliegen finde ich für diese Strecke zu teuer. Lieber fahren wir mit dem Zug.',
            'Im Hotel haben wir zwar mehr Ruhe, aber bei einer Familie lernen wir viel mehr über den Alltag.',
          ],
        },
      ],
      sampleTitle: 'Musterdialog (Teil 1)',
      sampleTranscript:
        'A: Super, wir haben tatsächlich den einwöchigen Sprachkurs in Köln gewonnen! Wann sollen wir denn fahren?\nB: Ich habe im Juli zwei Wochen Urlaub. Wie wäre es vom 10. bis 17. Juli?\nA: Mitte Juli passt mir prima! Und wie kommen wir nach Köln? Sollen wir fliegen oder mit der Bahn fahren?\nB: Mit dem Schnellzug sind wir in etwa vier Stunden direkt im Zentrum, und wir brauchen kein Taxi vom Flughafen. Einverstanden?\nA: Ja, sehr gern, Zugfahren ist auch entspannter. Wo wollen wir übernachten? Im Hotel oder bei einer Gastfamilie?\nB: Ich fände eine Gastfamilie toll, weil man dort gleich nach dem Unterricht weiter Deutsch sprechen kann.\nA: Gute Idee! Was sollten wir unbedingt mitnehmen? Auf jeden Fall Wörterbücher, Notizhefte, bequeme Schuhe für Stadtrundgänge und eine leichte Regenjacke.\nB: Perfekt, und am Nachmittag können wir dann den Kölner Dom und ein Museum besuchen!',
      practiceScenario:
        'Goethe B1 Sprechen Übungssatz Teil 1: Wir haben gemeinsam bei einem Wettbewerb einen einwöchigen Sprachkurs für zwei Personen in Köln gewonnen und planen Wann, Anreise, Unterkunft und Gepäck.',
      starterPrompt:
        'Start a realistic Goethe B1 Teil 1 planning dialogue in German about planning our won one-week language course trip to Cologne together.',
    },
    {
      id: 'teil-2',
      partTitle: 'Teil 2',
      subtitle: 'Ein Thema präsentieren',
      durationLabel: 'Dauer: circa drei Minuten',
      durationSeconds: 180,
      leadInstructions: [
        'Wählen Sie ein Thema (Thema 1 oder Thema 2) aus.',
        'Sie sollen Ihren Zuhörern ein aktuelles Thema präsentieren. Dazu finden Sie hier fünf Folien.',
        'Folgen Sie den Anweisungen links und schreiben Sie Ihre Notizen und Ideen rechts daneben.',
      ],
      topics: [
        {
          id: 'thema-1',
          label: 'Thema 1',
          title: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
          quote: '„Der schönste Tag im Leben“',
          slides: [
            {
              slideNumber: 1,
              headerTheme: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
              quote: '„Der schönste Tag im Leben“',
              slideTitle: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
              instruction:
                'Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.',
            },
            {
              slideNumber: 2,
              headerTheme: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
              slideTitle: 'Meine persönlichen Erfahrungen',
              instruction:
                'Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.',
            },
            {
              slideNumber: 3,
              headerTheme: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
              slideTitle: 'Die Situation in meinem Heimatland',
              instruction:
                'Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.',
            },
            {
              slideNumber: 4,
              headerTheme: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
              slideTitle: 'Vor- und Nachteile & Meine Meinung',
              instruction:
                'Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.',
            },
            {
              slideNumber: 5,
              headerTheme: 'HOCHZEIT – GROßES FEST ODER PRIVATE FEIER?',
              slideTitle: 'Abschluss & Dank',
              instruction:
                'Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.',
            },
          ],
          samplePresentation:
            'Guten Tag! Ich möchte heute über das Thema „Hochzeit – großes Fest oder private Feier?“ sprechen. Zuerst erzähle ich von meinen persönlichen Erfahrungen, dann beschreibe ich die Situation in meinem Heimatland. Danach nenne ich die Vor- und Nachteile beider Möglichkeiten und sage meine eigene Meinung.\n\nLetzten Sommer war ich auf der Hochzeit meines Cousins eingeladen. Es waren fast zweihundert Gäste dort, es gab Live-Musik und ein großes Buffet. Das war wunderschön, aber das Brautpaar hatte vorher monatelang sehr viel Stress bei der Organisation.\n\nIn meinem Heimatland sind traditionelle Hochzeiten oft sehr groß, weil die ganze Verwandtschaft und viele Nachbarn eingeladen werden. In den letzten Jahren entscheiden sich jedoch immer mehr junge Paare für eine kleinere Feier im engen Familienkreis.\n\nEin großes Fest hat den Vorteil, dass man diesen besonderen Tag mit allen wichtigen Menschen teilt und unvergessliche Erinnerungen sammelt. Der Nachteil sind die hohen Kosten und der große Zeitaufwand. Eine private Feier ist günstiger und persönlicher. Meiner Meinung nach ist eine mittelgroße Feier mit den engsten Freunden und der Familie ideal.\n\nDamit bin ich am Ende meiner Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
          partnerFollowUpScenario:
            'Goethe B1 Sprechen Teil 2/3 Anschlussfragen zum Thema "Hochzeit – großes Fest oder private Feier?". Stelle als Prüfer oder Gesprächspartner kurze Rückfragen zur Präsentation.',
        },
        {
          id: 'thema-2',
          label: 'Thema 2',
          title: 'Ohne Auto leben',
          quote: '„Ich brauch kein eigenes Auto!“',
          slides: [
            {
              slideNumber: 1,
              headerTheme: 'Ohne Auto leben',
              quote: '„Ich brauch kein eigenes Auto!“',
              slideTitle: 'Ohne Auto leben',
              instruction:
                'Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.',
            },
            {
              slideNumber: 2,
              headerTheme: 'Ohne Auto leben',
              slideTitle: 'Meine persönlichen Erfahrungen',
              instruction:
                'Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.',
            },
            {
              slideNumber: 3,
              headerTheme: 'Ohne Auto leben',
              slideTitle: 'Die Situation in meinem Heimatland',
              instruction:
                'Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.',
            },
            {
              slideNumber: 4,
              headerTheme: 'Ohne Auto leben',
              slideTitle: 'Vor- und Nachteile & Meine Meinung',
              instruction:
                'Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.',
            },
            {
              slideNumber: 5,
              headerTheme: 'Ohne Auto leben',
              slideTitle: 'Abschluss & Dank',
              instruction:
                'Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.',
            },
          ],
          samplePresentation:
            'Hallo zusammen! Mein Thema heute lautet: „Ohne Auto leben“. Zuerst berichte ich über meine eigenen Erfahrungen, anschließend über die Situation in meinem Heimatland. Zum Schluss stelle ich Vor- und Nachteile vor und sage meine persönliche Meinung.\n\nIch wohne seit drei Jahren in einer Großstadt und besitze kein eigenes Auto. Zur Arbeit fahre ich jeden Morgen mit dem Fahrrad oder mit der Straßenbahn. Nur wenn ich große Einkäufe mache oder Verwandte auf dem Land besuche, leihe ich mir manchmal ein Auto über Carsharing.\n\nIn meinem Heimatland brauchen die Menschen auf dem Land meistens ein Auto, weil Busse und Züge dort selten fahren. In den großen Städten verzichten dagegen immer mehr junge Leute auf ein eigenes Fahrzeug und nutzen das Fahrrad oder den öffentlichen Nahverkehr.\n\nOhne Auto spart man viel Geld für Benzin, Versicherung und Reparaturen und schont außerdem die Umwelt. Ein Nachteil ist allerdings, dass man bei schlechtem Wetter oder beim Transport schwerer Sachen weniger flexibel ist. Ich finde, in der Stadt kann man sehr gut ohne eigenes Auto leben, solange Busse und Bahnen zuverlässig fahren.\n\nVielen Dank für Ihre Aufmerksamkeit! Ich freue mich auf Ihre Fragen.',
          partnerFollowUpScenario:
            'Goethe B1 Sprechen Teil 2/3 Anschlussfragen zum Thema "Ohne Auto leben". Stelle als Prüfer oder Gesprächspartner kurze Rückfragen zur Präsentation.',
        },
      ],
      usefulPhrases: [
        {
          groupTitle: 'Folie 1 · Einstieg & Struktur',
          phrases: [
            'Mein Thema heute heißt „…“. Ich habe meine Präsentation in fünf Teile gegliedert.',
            'Zuerst spreche ich über meine Erfahrungen, dann über mein Heimatland und zum Schluss nenne ich Vor- und Nachteile.',
          ],
        },
        {
          groupTitle: 'Folie 2 & 3 · Erfahrungen & Heimatland',
          phrases: [
            'Aus persönlicher Erfahrung kann ich berichten, dass …',
            'In meinem Heimatland ist es üblich, dass …',
          ],
        },
        {
          groupTitle: 'Folie 4 & 5 · Vor-/Nachteile & Schluss',
          phrases: [
            'Einerseits ist es ein Vorteil, dass …, andererseits darf man nicht vergessen, dass …',
            'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen dazu?',
          ],
        },
      ],
      sampleTitle: 'Musterpräsentation (Teil 2)',
      practiceScenario:
        'Goethe B1 Sprechen Übungssatz Teil 2: Kurze Präsentation und Rückfragen zum gewählten Thema (Hochzeit – großes Fest oder private Feier? oder Ohne Auto leben).',
      starterPrompt:
        'Act as a supportive Goethe B1 examiner listening to a presentation. Greet the candidate and ask them to introduce their chosen topic (Hochzeit feiern oder Ohne Auto leben).',
    },
    {
      id: 'teil-3',
      partTitle: 'Teil 3',
      subtitle: 'Über ein Thema sprechen',
      durationLabel: 'Dauer: circa zwei Minuten',
      durationSeconds: 120,
      leadInstructions: [
        'Reagieren Sie nach Ihrer eigenen Präsentation auf Fragen und Rückmeldungen, und geben Sie nach der Präsentation Ihres Partners/Ihrer Partnerin eine Rückmeldung und stellen Sie eine Frage.',
      ],
      partnerTasks: [
        {
          heading: 'Nach Ihrer Präsentation',
          bullets: [
            'Reagieren Sie auf die Rückmeldung und auf Fragen des Gesprächspartners/der Gesprächspartnerin und des Prüfers/der Prüferin.',
          ],
        },
        {
          heading: 'Nach der Präsentation Ihres Partners/Ihrer Partnerin',
          bullets: [
            'a) Geben Sie eine Rückmeldung zur Präsentation Ihres Partners/Ihrer Partnerin (z. B. wie Ihnen die Präsentation gefallen hat, was für Sie neu oder besonders interessant war usw.).',
            'b) Stellen Sie auch eine Frage zur Präsentation Ihres Partners/Ihrer Partnerin.',
          ],
        },
      ],
      usefulPhrases: [
        {
          groupTitle: 'Rückmeldung geben (a)',
          phrases: [
            'Deine Präsentation hat mir sehr gut gefallen, besonders dein persönliches Beispiel am Anfang.',
            'Für mich war es sehr interessant zu hören, wie das in deinem Heimatland geregelt ist.',
          ],
        },
        {
          groupTitle: 'Frage stellen (b)',
          phrases: [
            'Ich habe noch eine Frage: Wie lange dauert eine typische Hochzeit in deinem Heimatland?',
            'Mich würde interessieren, wie gut die öffentlichen Verkehrsmittel bei dir funktionieren.',
          ],
        },
        {
          groupTitle: 'Auf Fragen reagieren',
          phrases: [
            'Vielen Dank für das positive Feedback! Auf deine Frage möchte ich Folgendes antworten: …',
            'Das ist ein wichtiger Punkt. Aus meiner Sicht …',
          ],
        },
      ],
      sampleTitle: 'Muster-Rückmeldung & Frage-Antwort-Runde (Teil 3)',
      sampleTranscript:
        'Partnerin (Rückmeldung + Frage): Danke für deine tolle Präsentation! Dein Aufbau war sehr klar und du hast frei gesprochen. Besonders spannend fand ich, dass du im Alltag Carsharing nutzt. Ich habe noch eine Frage: Vermisst du im Urlaub manchmal ein eigenes Auto?\nKandidat (Antwort): Vielen Dank für deine nette Rückmeldung! Im Urlaub fahre ich meistens mit dem Zug ans Meer oder in die Berge. Nur wenn wir einmal sehr abgelegene Orte besuchen möchten, mieten wir uns für ein paar Tage einen Wagen – das klappt eigentlich perfekt.',
      practiceScenario:
        'Goethe B1 Sprechen Teil 3: Rückmeldung zur Präsentation geben und auf Anschlussfragen der Prüfer oder des Gesprächspartners reagieren.',
      starterPrompt:
        'Act as a Goethe B1 speaking partner/examiner in Teil 3: give brief positive feedback on the presentation about weddings or living without a car, then ask one clear follow-up question in German.',
    },
  ],
};

function emptyModuleMedia(): Record<ExamModuleId, ExamModuleAssets> {
  return {
    lesen: { pdfs: [], audios: [] },
    hoeren: { pdfs: [], audios: [] },
    schreiben: { pdfs: [], audios: [] },
    sprechen: { pdfs: [], audios: [] },
  };
}

/**
 * Per-(board, level, module) PDF documents, MP3 audio tracks, and transcribed papers.
 */
const EXAM_MODULE_MEDIA: Partial<
  Record<`${ExamBoardId}-${CefrLevel}`, Partial<Record<ExamModuleId, Partial<ExamModuleAssets>>>>
> = {
  'goethe-B1': {
    lesen: {
      readingPaper: GOETHE_B1_LESEN_PAPER,
      readingPapers: [GOETHE_B1_LESEN_PAPER, GOETHE_B1_UEBUNGSSATZ_LESEN_PAPER],
      pdfs: [
        {
          id: 'goethe-b1-uebungssatz-2-lesen-pdf',
          title: 'Goethe-Zertifikat B1 · Übungssatz 2 (Komplett PDF)',
          url: '/assets/aistudio/modelsazt_2_cfa71e2b.pdf',
          sizeLabel: '26 pages',
        },
      ],
    },
    hoeren: {
      listeningPaper: GOETHE_B1_HOEREN_PAPER,
      listeningPapers: [GOETHE_B1_HOEREN_PAPER, GOETHE_B1_UEBUNGSSATZ_HOEREN_PAPER],
      audios: [
        {
          id: 'goethe-b1-hoeren-komplett-mp3',
          title: 'Goethe-Zertifikat B1 · Modellsatz 1 · Hören (Komplette Aufnahme)',
          url: '/assets/audio/goethe-b1-hoeren-komplett.mp3',
          durationLabel: '37:21 · MP3',
        },
        {
          id: 'goethe-b1-uebungssatz-2-hoeren-komplett-mp3',
          title: 'Goethe-Zertifikat B1 · Übungssatz 2 · Hören (Komplette Aufnahme)',
          url: '/assets/audio/goethe-b1-uebungssatz-hoeren-komplett.mp3',
          durationLabel: '39:14 · MP3',
        },
      ],
      pdfs: [
        {
          id: 'goethe-b1-hoeren-modellsatz-pdf',
          title: 'Goethe-Zertifikat B1 · Modellsatz 1 · Hören (PDF)',
          url: '/assets/aistudio/der_lesen_goethe_1_B1_0c71739e.pdf',
          sizeLabel: '5 pages',
        },
        {
          id: 'goethe-b1-uebungssatz-2-hoeren-pdf',
          title: 'Goethe-Zertifikat B1 · Übungssatz 2 (Komplett PDF)',
          url: '/assets/aistudio/modelsazt_2_cfa71e2b.pdf',
          sizeLabel: '26 pages',
        },
      ],
    },
    schreiben: {
      writingPaper: GOETHE_B1_SCHREIBEN_PAPER,
      writingPapers: [GOETHE_B1_SCHREIBEN_PAPER, GOETHE_B1_UEBUNGSSATZ_SCHREIBEN_PAPER],
      pdfs: [
        {
          id: 'goethe-b1-schreiben-antwortbogen-pdf',
          title: 'Goethe-Zertifikat B1 · Modellsatz 1 · Schreiben (Antwortbogen PDF)',
          url: '/assets/aistudio/anwortbogen_32ebf467.pdf',
          sizeLabel: '4 pages',
        },
        {
          id: 'goethe-b1-uebungssatz-2-schreiben-pdf',
          title: 'Goethe-Zertifikat B1 · Übungssatz 2 (Komplett PDF)',
          url: '/assets/aistudio/modelsazt_2_cfa71e2b.pdf',
          sizeLabel: '26 pages',
        },
      ],
    },
    sprechen: {
      speakingPaper: GOETHE_B1_SPRECHEN_PAPER,
      speakingPapers: [GOETHE_B1_SPRECHEN_PAPER, GOETHE_B1_UEBUNGSSATZ_SPRECHEN_PAPER],
      pdfs: [
        {
          id: 'goethe-b1-sprechen-kandidatenblaetter-pdf',
          title: 'Goethe-Zertifikat B1 · Modellsatz 1 · Sprechen (Kandidatenblätter PDF)',
          url: '/assets/aistudio/sprechen_mod_1_be984b2e.pdf',
          sizeLabel: '3 pages',
        },
        {
          id: 'goethe-b1-uebungssatz-2-sprechen-pdf',
          title: 'Goethe-Zertifikat B1 · Übungssatz 2 (Komplett PDF)',
          url: '/assets/aistudio/modelsazt_2_cfa71e2b.pdf',
          sizeLabel: '26 pages',
        },
      ],
    },
  },
};

export const EXAM_PAST_PAPERS: ExamPastPaperEntry[] = EXAM_BOARD_ORDER.flatMap((board) =>
  CEFR_LEVEL_ORDER.map((level) => {
    const customMedia = EXAM_MODULE_MEDIA[`${board}-${level}`];
    const moduleMedia = emptyModuleMedia();
    if (customMedia) {
      for (const mod of EXAM_MODULE_ORDER) {
        if (customMedia[mod]?.pdfs) moduleMedia[mod].pdfs = customMedia[mod]!.pdfs!;
        if (customMedia[mod]?.audios) moduleMedia[mod].audios = customMedia[mod]!.audios!;
        if (customMedia[mod]?.readingPaper) moduleMedia[mod].readingPaper = customMedia[mod]!.readingPaper;
        if (customMedia[mod]?.readingPapers) moduleMedia[mod].readingPapers = customMedia[mod]!.readingPapers;
        if (customMedia[mod]?.listeningPaper) moduleMedia[mod].listeningPaper = customMedia[mod]!.listeningPaper;
        if (customMedia[mod]?.listeningPapers) moduleMedia[mod].listeningPapers = customMedia[mod]!.listeningPapers;
        if (customMedia[mod]?.writingPaper) moduleMedia[mod].writingPaper = customMedia[mod]!.writingPaper;
        if (customMedia[mod]?.writingPapers) moduleMedia[mod].writingPapers = customMedia[mod]!.writingPapers;
        if (customMedia[mod]?.speakingPaper) moduleMedia[mod].speakingPaper = customMedia[mod]!.speakingPaper;
        if (customMedia[mod]?.speakingPapers) moduleMedia[mod].speakingPapers = customMedia[mod]!.speakingPapers;
      }
    }
    return {
      board,
      level,
      title: LEVEL_TITLES[board][level],
      moduleMedia,
    };
  }),
);

export function getExamPaperEntry(board: ExamBoardId, level: CefrLevel): ExamPastPaperEntry {
  return (
    EXAM_PAST_PAPERS.find((entry) => entry.board === board && entry.level === level) ??
    EXAM_PAST_PAPERS[0]
  );
}
