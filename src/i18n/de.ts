/**
 * Alle sichtbaren Texte der Website an einer Stelle.
 *
 * Regeln:
 * - Texte mit Hervorhebung werden als Felder getrennt (title / titleAccent),
 *   damit die Komponente die Struktur und nicht der Text vorgibt.
 * - Platzhalter in geschweiften Klammern ({name}) werden von t() ersetzt.
 * - Werte, die keine Texte sind (Telefonnummer, Adresse, bookingUrl), stehen
 *   weiterhin in src/data/site.ts.
 */
import { site } from '../data/site'

export const de = {
  common: {
    termin: 'Termin buchen',
    leistungen: 'Leistungen ansehen',
    telefon: 'Telefon',
    email: 'E-Mail',
  },

  meta: {
    titlePattern: '{page} | {name}',
    titlePatternBrandFirst: '{name} | {page}',
    fallbackDescription:
      'Physiotherapie für mehr Beweglichkeit, weniger Beschwerden und einen belastbaren Körper.',
  },

  nav: [
    { label: 'Start', path: '/' },
    { label: 'Praxis & Team', path: '/praxis' },
    { label: 'Leistungen', path: '/leistungen' },
    { label: 'Kontakt', path: '/kontakt' },
  ],

  a11y: {
    skipLink: 'Zum Inhalt springen',
    mainNavigation: 'Hauptnavigation',
    brandHome: '{name} Startseite',
    brandAlt: '{name} Physiotherapie',
    pageLoading: 'Seite wird geladen',
    menuOpen: 'Menü',
    menuClose: 'Schließen',
    navMeta: 'Persönlich. Klar. In Bewegung.',
    instagram: '{name} auf Instagram',
  },

  media: {
    practice: {
      label: 'Foto der Praxis',
      alt: 'Heller Behandlungsraum der Physiotherapiepraxis re:motio',
      caption:
        'Heller, ruhiger Behandlungsraum mit Platz für eine persönliche Behandlung.',
    },
    team: {
      label: 'Porträt {number}',
    },
  },

  home: {
    meta: {
      title: 'Physiotherapie Tirschenreuth',
      description:
        're:motio ist Ihre Physiotherapiepraxis in Tirschenreuth für mehr Beweglichkeit, weniger Beschwerden und einen belastbaren Körper. Leistungen, Team und Terminbuchung.',
    },
    hero: {
      eyebrow: 'Physiotherapie in Bewegung',
      title: 'Bewegung ist Ihre Stärke',
      titleAccent: 'Wir bringen sie zurück.',
      meaning: {
        nameAccent: 're:',
        name: 'motio',
        definition:
          'bedeutet „zurück zur Bewegung“ – und genau dafür stehen wir.',
      },
      goal:
        'Unser Ziel ist es, Ihre Beweglichkeit zu verbessern, Schmerzen und Beschwerden zu reduzieren und Ihren Körper wieder stärker und belastbarer zu machen.',
      facts: ['Evidenzbasiert', 'Modern', 'Individuell'],
    },
    areas: {
      index: 'Direkt weiter',
      title: 'Praxis, Leistungen, Kontakt.',
      intro: 'Diese drei Seiten führen Sie weiter – alles Weitere steht dort.',
      items: [
        {
          title: 'Praxis & Team',
          text: 'Was re:motio bedeutet, für wen wir behandeln und wer hinter der Praxis steht.',
          path: '/praxis',
        },
        {
          title: 'Leistungen',
          text: 'Von Krankengymnastik bis Hausbesuch – Unsere Leistungen im Überblick.',
          path: '/leistungen',
        },
        {
          title: 'Kontakt & Termine',
          text: 'Termine online oder telefonisch vereinbaren – Unsere Kontaktdaten und Öffnungszeiten.',
          path: '/kontakt',
        },
      ],
    },
    cta: {
      eyebrow: 'Der erste Schritt',
      title: 'Bereit für mehr Bewegung im Alltag?',
      text: 'Vereinbaren Sie online einen Termin oder rufen Sie uns an. Wir finden gemeinsam den passenden Rahmen für Ihre Behandlung.',
    },
  },

  practice: {
    meta: {
      title: 'Praxis & Team',
      description:
        're:motio bedeutet zurück zur Bewegung: Physiotherapie in Tirschenreuth für alle, die beweglicher, stärker und selbstständiger werden möchten. Lernen Sie unsere Praxis und unser Team kennen.',
    },
    hero: {
      eyebrow: 'Praxis & Team',
      title: 'Das sind',
      titleAccent: 'wir.',
      description:
        'Persönliche Physiotherapie für alle, die schmerzfreier, aktiver, stärker und selbstständiger werden möchten.',
    },
    story: {
      index: 'Unser Ziel',
      title: 'Mehr Beweglichkeit. Weniger Schmerz.',
      audience: [
        'Bei uns ist ',
        { strong: 'jeder willkommen' },
        ' – vom Kind bis ins hohe Alter, vom Sportler bis zum Menschen, der im Alltag wieder beweglicher und sicherer werden möchte. Wir begleiten Sie ',
        { strong: 'vor und nach Operationen' },
        ', nach Verletzungen sowie bei akuten und länger bestehenden Beschwerden.',
      ],
      method: [
        'Mit moderner, evidenzbasierter Physiotherapie, aktiver Therapie und gezielter Kräftigung entwickeln wir eine Behandlung, die zu ',
        { strong: 'Ihnen und Ihren persönlichen Zielen' },
        ' passt.',
      ],
      chipsLabel: 'Für wen wir behandeln',
      statement:
        'Denn Bewegung bedeutet für uns mehr als körperliche Funktion – sie bedeutet Freiheit, Selbstständigkeit und Lebensqualität.',
      audiences: [
        'Kinder & Jugendliche',
        'Erwachsene jeden Alters',
        'Sportlerinnen & Sportler',
        'Vor & nach Operationen',
        'Nach Verletzungen',
        'Akute & chronische Beschwerden',
      ],
    },
    team: {
      index: 'Das Team',
      title: 'Menschen, die zuhören.',
    },
    gallery: {
      index: 'Einblicke',
      title: 'Ein Blick in die Praxis.',
      items: [
        {
          src: '/Behandlung_1.jpeg',
          alt: 'Heller Behandlungsraum der Physiotherapiepraxis re:motio',
        },
        {
          src: '/Kettlebell.jpeg',
          alt: 'Kettlebell für das Krafttraining in der Praxis',
        },
        {
          src: '/Beinpresse.jpeg',
          alt: 'Beinpresse im Trainingsbereich der Praxis',
        },
        {
          src: '/Wartezimmer.jpeg',
          alt: 'Wartezimmer der Physiotherapiepraxis re:motio',
        },
      ],
    },
    cta: {
      eyebrow: 'Bewegung ist Ihre Stärke. Wir bringen sie zurück.',
      title: 'Lassen Sie uns über Ihr Anliegen sprechen.',
      text: 'Sie haben Fragen zur Behandlung oder möchten einen Termin vereinbaren? Wir freuen uns auf Sie.',
    },
  },

  services: {
    meta: {
      title: 'Leistungen',
      description:
        'Physiotherapie in Tirschenreuth im Überblick: Krankengymnastik, Manuelle Therapie, KGG, Manuelle Lymphdrainage, Massage, Elektrotherapie, Ultraschall, Wärmetherapie, Kinesiotape und Hausbesuche.',
    },
    hero: {
      eyebrow: 'Leistungen',
      title: 'Was wir',
      titleAccent: 'anbieten.',
      description:
        'Wir bieten ein breites Spektrum physiotherapeutischer Methoden – für mehr Beweglichkeit, weniger Beschwerden und einen belastbaren Körper.',
    },
    items: [
      {
        title: 'Krankengymnastik',
        description:
          'Aktive Bewegungstherapie als Basis jeder Behandlung: mobilisieren, schmerzfreier und belastbarer werden.',
        focus: ['Mobilität', 'Kraft', 'Alltag'],
      },
      {
        title: 'Manuelle Therapie (MT)',
        description:
          'Gezielte Techniken für Gelenke und Gewebe, um Schmerzen zu lindern und Beweglichkeit wiederherzustellen.',
        focus: ['Gelenke', 'Mobilisation', 'Schmerzlinderung'],
      },
      {
        title: 'Krankengymnastik am Gerät (KGG)',
        description:
          'Kraftaufbau an speziell ausgestatteten Geräten, abgestimmt auf Ihren Heilungsverlauf und Ihre Ziele.',
        focus: ['Kraftaufbau', 'Gerätetraining', 'Begleitung'],
      },
      {
        title: 'Manuelle Lymphdrainage (MLD)',
        description:
          'Sanfte Entlastung bei Schwellungen und Ödemen, besonders nach Operationen und Verletzungen.',
        focus: ['Schwellungen', 'Nach Operationen', 'Erholung'],
      },
      {
        title: 'Massage',
        description:
          'Entspannung von Muskulatur und Bindegewebe für einen freieren, leichteren Alltag.',
        focus: ['Entspannung', 'Muskulatur', 'Erholung'],
      },
      {
        title: 'Elektrotherapie / Ultraschall',
        description:
          'Physikalische Anwendungen zur Schmerzreduktion und zur Unterstützung des Heilungsverlaufs.',
        focus: ['Schmerz', 'Heilung', 'Begleitung'],
      },
      {
        title: 'Wärmetherapie',
        description:
          'Wärme entspannt das Gewebe und macht Bewegungen angenehmer – oft der Einstieg in die aktive Behandlung.',
        focus: ['Entspannung', 'Vorbereitung', 'Beweglichkeit'],
      },
      {
        title: 'Kinesiotape',
        description:
          'Elastische Tapes unterstützen Muskeln, Gelenke und Gewebe – zur Entlastung, Stabilisierung und als Begleitung der aktiven Therapie.',
        focus: ['Stabilisierung', 'Entlastung', 'Schmerzlinderung'],
      },
      {
        title: 'Hausbesuche',
        description:
          'Physiotherapie bei Ihnen zu Hause, wenn ein Weg in die Praxis nicht möglich oder beschwerlich ist – persönlich und mit denselben Behandlungszielen.',
        focus: ['Zuhause', 'Mobilitätseingeschränkt', 'Persönlich'],
      },
    ],
    cta: {
      eyebrow: 'Ihr nächster Schritt',
      title: 'Sie sind unsicher, was zu Ihnen passt?',
      text: 'Bringen Sie Ihre Fragen und Beschwerden mit in das Erstgespräch – wir nehmen uns Zeit dafür.',
    },
  },

  appointments: {
    meta: {
      title: 'Termin buchen',
      description:
        'Termin online oder telefonisch bei der Physiotherapiepraxis re:motio in Tirschenreuth vereinbaren.',
    },
    hero: {
      eyebrow: 'Termine',
      title: 'Termin',
      titleAccent: 'buchen.',
      description:
        'Wählen Sie online einen Termin oder rufen Sie uns an – wir finden gemeinsam den passenden Zeitpunkt.',
    },
    booking: {
      title: 'Buchen Sie Ihren Termin online.',
      text: 'Wählen Sie direkt einen freien Termin aus und bestätigen Sie Ihre Buchung – bequem und rund um die Uhr.',
      action: 'Verfügbare Termine ansehen',
      disabled: 'Buchung derzeit nicht verfügbar',
      privacy:
        'Sie werden zur externen Terminbuchung weitergeleitet. Dort gelten die eigenen Datenschutzbestimmungen des Anbieters.',
    },
    alternative: {
      index: 'Direkt Kontakt aufnehmen',
      title: 'Lieber telefonisch?',
      text: [
        'Rufen Sie uns während der Telefonzeiten ',
        { strong: 'zwischen 8 und 12 Uhr' },
        ' an – wir vereinbaren direkt einen Termin mit Ihnen.',
      ],
    },
  },

  contact: {
    meta: {
      title: 'Kontakt',
      description:
        'Kontaktieren Sie die Physiotherapiepraxis re:motio in Tirschenreuth: Telefon, E-Mail, Praxisadresse und Öffnungszeiten.',
    },
    hero: {
      eyebrow: 'Kontakt',
      title: 'Wir hören',
      titleAccent: 'zu.',
      description:
        'Sie haben eine Frage oder möchten Ihr Anliegen kurz schildern? Nehmen Sie gern Kontakt mit uns auf.',
    },
    direct: {
      index: 'Direkter Kontakt',
      title: 'Per Telefon oder E-Mail.',
      text: 'Telefonisch sind wir vormittags von 8 bis 12 Uhr für Sie da. Außerhalb dieser Zeiten können Sie jederzeit online buchen oder uns eine Terminanfrage per E-Mail senden.',
    },
    address: {
      index: 'Praxis',
      title: 'Hier finden Sie uns.',
    },
    cta: {
      eyebrow: 'Terminwunsch',
      title: 'Lieber direkt online?',
      text: 'Die Online-Buchung ist verfügbar. Wählen Sie direkt einen freien Termin aus – oder übermitteln Sie Ihren Terminwunsch telefonisch oder per E-Mail.',
    },
  },

  team: {
    members: [
      {
        name: 'Jörg Kraus',
        role: 'Inhaber & Physiotherapeut',
        bio: [
          'Seit 2011 bin ich staatlich anerkannter Physiotherapeut mit langjähriger Berufserfahrung und zahlreichen Fortbildungen.',
          'Bei re:motio – Physiotherapie verbinde ich moderne, wissenschaftlich fundierte Behandlungsansätze mit aktiver Therapie und individueller Betreuung. Mein Ziel ist es, Beschwerden nachhaltig zu lindern sowie Ihre Beweglichkeit, Leistungsfähigkeit und Lebensqualität zu verbessern.',
        ],
        photo: '/Joerg.jpeg',
        photoAlt: 'Porträt von Jörg Kraus',
        photoPosition: '50% 50%',
      },
      {
        name: 'Nadja Kraus',
        role: 'Praxisorganisation & Verwaltung',
        bio: [
          'Als gelernte Krankenschwester bringe ich medizinisches Fachwissen und langjährige Erfahrung im Umgang mit Patientinnen und Patienten mit.',
          'Bei re:motio – Physiotherapie kümmere ich mich um Terminvergabe, Verwaltung, Abrechnung und Organisation. Als erste Ansprechpartnerin stehe ich Ihnen bei Fragen rund um Ihre Termine und Verordnungen gerne zur Seite – damit Sie sich von Anfang an gut aufgehoben fühlen.',
        ],
        photo: '/Nadja.jpeg',
        photoAlt: 'Porträt von Nadja Kraus',
        photoPosition: '50% 75%',
      },
    ],
  },

  footer: {
    claim: 'Bewegung ist Ihre Stärke. Wir bringen sie zurück.',
    navLabel: 'Entdecken',
    contactLabel: 'Kontakt',
    socialLabel: 'Folgen',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    toTop: 'Nach oben ↑',
  },

  legal: {
    heroLabel: 'Rechtliches',
    standLabel: 'Stand:',
    sidebar: {
      label: 'Verantwortlicher',
      title: 're:motio – Physiotherapie',
      text: `Jörg Kraus · ${site.contact.street} · ${site.contact.postalCode} ${site.contact.city}`,
    },
    imprint: {
      meta: {
        title: 'Impressum',
        description:
          'Anbieterkennzeichnung und rechtliche Hinweise für die Website der Physiotherapiepraxis re:motio.',
      },
      updated: 'Dezember 2026',
      sidebar: {
        label: 'Anbieterkennzeichnung',
        title: 're:motio – Physiotherapie',
        text: `Jörg Kraus · ${site.contact.street} · ${site.contact.postalCode} ${site.contact.city}`,
      },
      details: {
        heading: 'Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)',
        rows: [
          ['Praxisanschrift / Diensteanbieter', 're:motio – Physiotherapie'],
          ['Inhaber', 'Jörg Kraus (Einzelunternehmer)'],
          [
            'Anschrift',
            `${site.contact.street}, ${site.contact.postalCode} ${site.contact.city}, Deutschland`,
          ],
          ['Telefon', '+49 9631 7259432'],
          ['E-Mail', site.contact.email],
          ['Website', 'https://remotio-physio.de'],
        ],
      },
      sections: [
        {
          heading: 'Gesetzliche Berufsbezeichnung',
          body: [
            ['Physiotherapeut (verliehen in der Bundesrepublik Deutschland)'],
            ['Erlaubnis erteilt am: 06.12.2011'],
            ['Erlaubniserteilende Behörde: Kommunaler Sozialverband Sachsen, Leipzig'],
          ],
        },
        {
          heading: 'Zuständige Aufsichtsbehörde',
          body: [
            ['Landratsamt Tirschenreuth – Staatliches Gesundheitsamt'],
            ['St.-Peter-Straße 33'],
            ['95643 Tirschenreuth'],
          ],
        },
        {
          heading: 'Berufsrechtliche Regelungen',
          body: [
            [
              'Gesetz über die Berufe in der Physiotherapie (Masseur- und Physiotherapeutengesetz – MPhG):',
            ],
            ['https://www.gesetze-im-internet.de/mphg/'],
            [
              'Ausbildungs- und Prüfungsverordnung für Physiotherapeuten (PhysTh-APrV):',
            ],
            ['https://www.gesetze-im-internet.de/physth-aprv/'],
          ],
        },
        {
          heading: 'Angaben zur Berufshaftpflichtversicherung',
          body: [
            ['AXA Versicherung AG'],
            ['Colonia-Allee 10–20'],
            ['51067 Köln, Deutschland'],
            ['Räumlicher Geltungsbereich: Deutschland'],
          ],
        },
        {
          heading: 'Umsatzsteuer',
          body: [
            [
              'Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE466992402',
            ],
            ['Wirtschafts-Identifikationsnummer: DE466992402-00001'],
            [
              'Medizinisch indizierte physiotherapeutische Heilbehandlungen können nach § 4 Nr. 14 Buchst. a UStG umsatzsteuerfrei sein. Für andere Leistungen kann eine andere steuerliche Behandlung gelten.',
            ],
          ],
        },
        {
          heading: 'Heilversprechen / Heilmittelwerbegesetz',
          body: [
            [
              'Die Informationen auf dieser Website dienen der allgemeinen Information über physiotherapeutische Leistungen. Es werden keine bestimmten Behandlungserfolge oder Heilungen garantiert. Die Informationen ersetzen keine individuelle medizinische Untersuchung oder Beratung.',
            ],
          ],
        },
        {
          heading: 'Urheberrecht und Bildnachweise',
          body: [
            [
              'Die Inhalte dieser Website, insbesondere Texte, Fotografien und Grafiken, sind im Rahmen der geltenden gesetzlichen Bestimmungen geschützt. Eine Nutzung bedarf, soweit gesetzlich erforderlich, der Zustimmung der jeweiligen Rechteinhaber. Erforderliche Bildnachweise werden am Bild oder an geeigneter Stelle angegeben.',
            ],
          ],
        },
        {
          heading: 'Verbraucherstreitbeilegung',
          body: [
            [
              'Wir sind weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
            ],
          ],
        },
      ],
    },
    privacy: {
      meta: {
        title: 'Datenschutzerklärung',
        description:
          'Informationen zur Verarbeitung personenbezogener Daten beim Besuch der Website und bei der Kontaktaufnahme mit re:motio.',
      },
      updated: 'Dezember 2026',
      sections: [
        {
          heading: '1. Allgemeine Hinweise',
          body: [
            [
              'Wir nehmen den Schutz Ihrer personenbezogenen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den geltenden gesetzlichen Datenschutzvorschriften, insbesondere der Datenschutz-Grundverordnung (DSGVO), dem Bundesdatenschutzgesetz (BDSG) und dem Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG).',
            ],
            [
              'Diese Datenschutzerklärung informiert Sie über die Verarbeitung personenbezogener Daten beim Besuch unserer Website und bei der Nutzung unserer Online-Angebote.',
            ],
            [
              'Für die Verarbeitung von Patientendaten im Rahmen physiotherapeutischer Behandlungen gelten ergänzende Datenschutzhinweise.',
            ],
          ],
        },
        {
          heading: '2. Verantwortlicher',
          body: [
            [
              'Verantwortlich für die Verarbeitung personenbezogener Daten im Sinne der DSGVO ist:',
            ],
            ['re:motio – Physiotherapie'],
            ['Inhaber: Jörg Kraus'],
            [
              `${site.contact.street}, ${site.contact.postalCode} ${site.contact.city}, Deutschland`,
            ],
            ['Telefon: +49 9631 7259432'],
            [`E-Mail: ${site.contact.email}`],
            ['Website: https://remotio-physio.de'],
            [
              'Bei Fragen zum Datenschutz oder zur Ausübung Ihrer Rechte können Sie sich an die genannten Kontaktdaten wenden.',
            ],
          ],
        },
        {
          heading: '3. Hosting',
          body: [
            ['Unsere Website wird bei folgendem Anbieter gehostet:'],
            [
              'DomainFactory GmbH, c/o WeWork, Neuturmstraße 5, 80331 München, Deutschland',
            ],
            [
              'Im Rahmen des Hostings werden technisch erforderliche personenbezogene Daten verarbeitet, um eine sichere, zuverlässige und funktionsfähige Bereitstellung unserer Website zu gewährleisten.',
            ],
            [
              'Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht im sicheren und störungsfreien Betrieb unserer Website.',
            ],
            ['Weitere Informationen: https://www.df.eu/de/datenschutz/'],
          ],
        },
        {
          heading: '4. Server-Logfiles',
          body: [
            [
              'Beim Besuch unserer Website können durch den Hostinganbieter insbesondere folgende Informationen automatisch erfasst werden: IP-Adresse, Datum und Uhrzeit des Zugriffs, Browsertyp und Browserversion, verwendetes Betriebssystem, aufgerufene Seiten und Dateien, Referrer-URL, übertragene Datenmenge und Zugriffsstatus.',
            ],
            [
              'Die Verarbeitung dient der technischen Bereitstellung, der Fehleranalyse sowie der Gewährleistung der Sicherheit unserer Website. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.',
            ],
            [
              'Die Daten werden gelöscht, sobald sie für die genannten Zwecke nicht mehr erforderlich sind und keine rechtmäßigen Gründe für eine weitere Speicherung bestehen.',
            ],
          ],
        },
        {
          heading: '5. SSL- beziehungsweise TLS-Verschlüsselung',
          body: [
            [
              'Zum Schutz vertraulicher Inhalte und personenbezogener Daten setzen wir bei der Übertragung über unsere Website eine SSL- beziehungsweise TLS-Verschlüsselung ein.',
            ],
            [
              'Eine verschlüsselte Verbindung erkennen Sie insbesondere daran, dass die Adresszeile Ihres Browsers mit „https://“ beginnt.',
            ],
            [
              'Trotz geeigneter technischer und organisatorischer Sicherheitsmaßnahmen kann eine vollständige Sicherheit bei der Datenübertragung über das Internet nicht garantiert werden.',
            ],
          ],
        },
        {
          heading: '6. Kontaktaufnahme',
          body: [
            [
              'Wenn Sie uns telefonisch oder per E-Mail kontaktieren, verarbeiten wir die von Ihnen übermittelten personenbezogenen Daten. Hierzu können insbesondere Vor- und Nachname, Telefonnummer, E-Mail-Adresse, Inhalt Ihrer Anfrage und gegebenenfalls freiwillig mitgeteilte Gesundheitsdaten gehören.',
            ],
            [
              'Die Verarbeitung erfolgt zur Bearbeitung Ihrer Anfrage, zur Kontaktaufnahme, zur Terminvereinbarung oder zur Vorbereitung und Durchführung eines Behandlungsvertrags. Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b und lit. f DSGVO.',
            ],
            [
              'Soweit Gesundheitsdaten verarbeitet werden, erfolgt dies insbesondere auf Grundlage von Art. 9 Abs. 2 lit. h in Verbindung mit Art. 9 Abs. 3 DSGVO, sofern die gesetzlichen Voraussetzungen erfüllt sind.',
            ],
            [
              'Wir bitten Sie, sensible Gesundheitsinformationen möglichst nicht unverschlüsselt per E-Mail zu übermitteln. Auf unserer Website wird kein Kontaktformular angeboten.',
            ],
          ],
        },
        {
          heading: '7. Online-Terminbuchung über Thevea und opta data',
          body: [
            [
              'Wir bieten Ihnen die Möglichkeit, über einen externen Online-Terminbuchungsdienst Termine in unserer Physiotherapiepraxis anzufragen beziehungsweise zu vereinbaren.',
            ],
            [
              'Die Online-Terminbuchung erfolgt in Verbindung mit unserer Praxissoftware Thevea und dem Angebot opta data Performance.',
            ],
            [
              'Anbieter des Online-Buchungstools: opta data digital communication GmbH, Berthold-Beitz-Boulevard 514, 45141 Essen, Deutschland',
            ],
            [
              'Beim Anklicken des entsprechenden Links verlassen Sie unsere Website und werden auf eine externe Buchungsseite weitergeleitet. Auf dieser Seite gelten ergänzend die Datenschutzinformationen des jeweiligen Anbieters.',
            ],
            [
              'Im Rahmen der Online-Terminbuchung können insbesondere folgende personenbezogene Daten verarbeitet werden: Vor- und Nachname, Kontaktdaten, gewünschter Behandlungstermin, gewünschte Behandlungsleistung, gegebenenfalls weitere termin- oder behandlungsbezogene Angaben sowie Gesundheitsdaten.',
            ],
            [
              'Die Verarbeitung dient der Terminvereinbarung, Terminverwaltung sowie der Vorbereitung und Durchführung physiotherapeutischer Behandlungen. Rechtsgrundlage ist insbesondere Art. 6 Abs. 1 lit. b DSGVO. Soweit Gesundheitsdaten verarbeitet werden, erfolgt dies zusätzlich auf Grundlage von Art. 9 Abs. 2 lit. h in Verbindung mit Art. 9 Abs. 3 DSGVO, sofern die gesetzlichen Voraussetzungen erfüllt sind.',
            ],
            [
              'Soweit externe Dienstleister personenbezogene Daten in unserem Auftrag verarbeiten, gelten die Anforderungen an die Auftragsverarbeitung gemäß Art. 28 DSGVO.',
            ],
            [
              'Die Daten werden gelöscht, sobald sie für den jeweiligen Verarbeitungszweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
            ],
            [
              'Die Nutzung der Online-Terminbuchung ist freiwillig. Alternativ können Sie Termine telefonisch mit unserer Praxis vereinbaren.',
            ],
          ],
        },
        {
          heading: '8. Instagram und externe Links',
          body: [
            [
              'Unsere Website enthält einen externen Link zu unserem Instagram-Profil: https://www.instagram.com/remotiophysiotherapie/',
            ],
            [
              'Instagram wird angeboten durch: Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland',
            ],
            [
              'Instagram-Inhalte werden nicht unmittelbar auf unserer Website eingebettet. Durch die bloße Bereitstellung des Links wird keine direkte Verbindung zu Instagram hergestellt.',
            ],
            [
              'Erst beim Anklicken des Links und dem Aufruf der externen Website können personenbezogene Daten durch Instagram beziehungsweise Meta verarbeitet werden. Weitere Informationen: https://privacycenter.instagram.com/policy/',
            ],
            [
              'Unsere Website kann darüber hinaus weitere externe Links enthalten. Für die Datenverarbeitung auf den verlinkten Websites sind die jeweiligen Anbieter verantwortlich.',
            ],
          ],
        },
        {
          heading: '9. Empfänger und Weitergabe personenbezogener Daten',
          body: [
            [
              'Eine Weitergabe personenbezogener Daten erfolgt ausschließlich auf Grundlage einer gesetzlichen Erlaubnis, zur Erfüllung vertraglicher Verpflichtungen, aufgrund einer wirksamen Einwilligung oder zur Wahrung berechtigter Interessen unter Berücksichtigung der gesetzlichen Voraussetzungen.',
            ],
            [
              'Empfänger personenbezogener Daten können insbesondere Hosting- und IT-Dienstleister, Anbieter der Online-Terminbuchung, Anbieter der Praxissoftware und technische Dienstleister sein.',
            ],
            [
              'Soweit Dienstleister personenbezogene Daten in unserem Auftrag verarbeiten, sind die Anforderungen gemäß Art. 28 DSGVO einzuhalten.',
            ],
          ],
        },
        {
          heading: '10. Datenübermittlung in Drittländer',
          body: [
            [
              'Bei der Nutzung externer Dienste kann eine Verarbeitung personenbezogener Daten außerhalb der Europäischen Union beziehungsweise des Europäischen Wirtschaftsraums erfolgen.',
            ],
            [
              'Soweit eine solche Übermittlung im Rahmen unserer eigenen Datenverarbeitung stattfindet, erfolgt sie ausschließlich unter Beachtung der gesetzlichen Voraussetzungen gemäß Art. 44 ff. DSGVO, insbesondere auf Grundlage eines Angemessenheitsbeschlusses oder geeigneter Garantien.',
            ],
            [
              'Beim Aufruf externer Websites gelten ergänzend die Datenschutzinformationen der jeweiligen Anbieter.',
            ],
          ],
        },
        {
          heading: '11. Speicherdauer',
          body: [
            [
              'Wir speichern personenbezogene Daten grundsätzlich nur so lange, wie dies zur Erfüllung des jeweiligen Verarbeitungszwecks erforderlich ist.',
            ],
            [
              'Eine längere Speicherung kann erfolgen, wenn gesetzliche Aufbewahrungspflichten bestehen oder die Speicherung zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist.',
            ],
            [
              'Nach Wegfall des Verarbeitungszwecks und Ablauf gegebenenfalls bestehender Aufbewahrungsfristen werden die personenbezogenen Daten gelöscht.',
            ],
          ],
        },
        {
          heading: '12. Rechte betroffener Personen',
          body: [
            ['Sie haben im Rahmen der gesetzlichen Voraussetzungen folgende Rechte:'],
            {
              list: [
                'Recht auf Auskunft gemäß Art. 15 DSGVO',
                'Recht auf Berichtigung gemäß Art. 16 DSGVO',
                'Recht auf Löschung gemäß Art. 17 DSGVO',
                'Recht auf Einschränkung der Verarbeitung gemäß Art. 18 DSGVO',
                'Recht auf Datenübertragbarkeit gemäß Art. 20 DSGVO',
                'Recht auf Widerspruch gemäß Art. 21 DSGVO',
                'Recht auf Widerruf einer erteilten Einwilligung gemäß Art. 7 Abs. 3 DSGVO',
                'Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde gemäß Art. 77 DSGVO',
              ],
            },
            [
              'Sofern wir personenbezogene Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, haben Sie das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen diese Verarbeitung einzulegen.',
            ],
            [
              'Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt.',
            ],
            [
              'Zur Ausübung Ihrer Rechte können Sie sich an die unter Abschnitt 2 genannten Kontaktdaten wenden.',
            ],
          ],
        },
        {
          heading: '13. Pflicht zur Bereitstellung von Daten',
          body: [
            [
              'Die Bereitstellung personenbezogener Daten ist weder gesetzlich noch vertraglich vorgeschrieben. Sie sind nicht verpflichtet, uns personenbezogene Daten bereitzustellen.',
            ],
            [
              'Ohne die für eine Terminvereinbarung oder Kontaktaufnahme erforderlichen Angaben können wir Ihren Terminwunsch oder Ihre Anfrage jedoch gegebenenfalls nicht bearbeiten.',
            ],
            [
              'Die Nutzung der Online-Terminbuchung erfolgt freiwillig. Alternativ können Sie Termine telefonisch vereinbaren.',
            ],
          ],
        },
        {
          heading: '14. Automatisierte Entscheidungsfindung einschließlich Profiling',
          body: [
            [
              'Eine ausschließlich automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO findet nicht statt.',
            ],
          ],
        },
        {
          heading: '15. Beschwerderecht bei einer Datenschutzaufsichtsbehörde',
          body: [
            [
              'Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten zu beschweren (Art. 77 DSGVO).',
            ],
            [
              'Für uns zuständig ist: Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach, https://www.lda.bayern.de/',
            ],
            [
              'Sie können sich auch an jede andere Datenschutzaufsichtsbehörde wenden, insbesondere an die Behörde Ihres gewöhnlichen Aufenthaltsorts oder Arbeitsplatzes.',
            ],
          ],
        },
        {
          heading: '16. Aktualisierung dieser Datenschutzerklärung',
          body: [
            [
              'Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich die tatsächlichen Datenverarbeitungen oder die rechtlichen Rahmenbedingungen ändern.',
            ],
            [
              'Es gilt jeweils die auf unserer Website veröffentlichte aktuelle Fassung.',
            ],
          ],
        },
      ],
    },
  },

  notFound: {
    meta: {
      title: 'Seite nicht gefunden',
      description: 'Die angeforderte Seite wurde nicht gefunden.',
    },
    eyebrow: 'Fehler 404',
    title: 'Diese Seite ist gerade nicht in Bewegung.',
    text: 'Der aufgerufene Inhalt wurde verschoben oder existiert unter dieser Adresse nicht.',
    home: 'Zur Startseite',
    contact: 'Kontakt',
  },
} as const
