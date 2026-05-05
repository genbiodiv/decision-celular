export enum GameState {
  INTRO = 'intro',
  HOW_TO_PLAY = 'how_to_play',
  GAME = 'game',
  RESULTS = 'results'
}

export type Language = 'en' | 'es';

export const UI_TEXT = {
  en: {
    title: 'Cell Decisions',
    subtitle: 'One Decision, Two Worlds',
    description: 'Discover why behaviors that help a single cell survive become deadly inside a collective body.',
    start: 'Enter the Nucleus',
    howToPlay: 'How to Play',
    step1: 'You will face a series of biological challenges. Every time you make a choice, it applies to two worlds simultaneously.',
    step2: 'Watch the Unicellular panel on the left and the Multicellular panel on the right.',
    step3: 'Balance Survival, Cooperation, and minimize Cancer Risk.',
    proceed: 'Start the Simulation',
    challenge: 'Challenge',
    complete: 'Complete',
    unicellular: 'Unicellular',
    multicellular: 'Multicellular',
    independent: 'Independent Actor',
    social: 'Social Collective',
    survival: 'Survival',
    cooperation: 'Cooperation',
    cancer: 'Cancer Risk',
    outcome: 'Decision Outcome',
    next: 'Next Challenge',
    results_btn: 'See Results',
    final_analysis: 'Final Analysis',
    core_lesson: 'The Core Lesson',
    lesson_text: 'Behaviors that are adaptive for an independent cell can become harmful inside a multicellular organism. Cancer emerges when cells follow unicellular survival rules in a multicellular context.',
    play_again: 'Start New Simulation',
    review: 'Decision Review',
    uni_result: 'Unicellular Result',
    multi_result: 'Multicellular Result',
    waiting: 'Waiting for decision...',
    survival_desc: 'The ability of the lineage to persist over time.',
    coop_desc: 'Alignment with social rules and collective signals.',
    cancer_desc_uni: 'N/A: Single cells cannot have "cancer".',
    cancer_desc_multi: 'Risk of losing control over growth.',
    interpretation_cancer: 'Cancer has emerged. The cell\'s unicellular legacy overpowered its multicellular cooperation.',
    interpretation_coop: 'A harmonious existence. The cellular society is healthy and stable.',
    interpretation_stable: 'Status quo. The organism survives, but the balance of cooperation is fragile.',
    uni_trajectory: 'Unicellular Trajectory',
    multi_status: 'Multicellular Status',
    uni_footer: 'Focus was on immediate reproductive success. Selfishness is a survival skill here.',
    explore_more: 'Explore More Concepts',
    wiki_links: [
      { label: 'Cellular Cooperation Theory', url: 'https://en.wikipedia.org/wiki/Biological_cooperation' },
      { label: 'Apoptosis', url: 'https://en.wikipedia.org/wiki/Apoptosis' },
      { label: 'Carcinogenesis', url: 'https://en.wikipedia.org/wiki/Carcinogenesis' },
      { label: 'Metastasis', url: 'https://en.wikipedia.org/wiki/Metastasis' },
      { label: 'Genomic Instability', url: 'https://en.wikipedia.org/wiki/Genomic_instability' },
      { label: 'The Hallmarks of Cancer', url: 'https://en.wikipedia.org/wiki/The_Hallmarks_of_Cancer' }
    ]
  },
  es: {
    title: 'Decisiones Celulares',
    subtitle: 'Una Decisión, Dos Mundos',
    description: 'Descubre por qué los comportamientos que ayudan a una célula individual a sobrevivir se vuelven mortales dentro de un cuerpo colectivo.',
    start: 'Entrar al Núcleo',
    howToPlay: 'Cómo Jugar',
    step1: 'Enfrentarás una serie de desafíos biológicos. Cada vez que elijas, se aplica a dos mundos simultáneamente.',
    step2: 'Observa el panel Unicelular a la izquierda y el Multicelular a la derecha.',
    step3: 'Equilibra Supervivencia, Cooperación y minimiza el Riesgo de Cáncer.',
    proceed: 'Iniciar Simulación',
    challenge: 'Desafío',
    complete: 'Completado',
    unicellular: 'Unicelular',
    multicellular: 'Multicellular',
    independent: 'Actor Independiente',
    social: 'Colectivo Social',
    survival: 'Supervivencia',
    cooperation: 'Cooperación',
    cancer: 'Riesgo de Cáncer',
    outcome: 'Resultado de la Decisión',
    next: 'Siguiente Desafío',
    results_btn: 'Ver Resultados',
    final_analysis: 'Análisis Final',
    core_lesson: 'La Lección Principal',
    lesson_text: 'Los comportamientos que son adaptativos para una célula independiente pueden volverse dañinos dentro de un organismo multicelular. El cáncer surge cuando las células siguen reglas de supervivencia unicelulares en un contexto multicelular.',
    play_again: 'Nueva Simulación',
    review: 'Resumen de Decisiones',
    uni_result: 'Resultado Unicelular',
    multi_result: 'Resultado Multicelular',
    waiting: 'Esperando decisión...',
    survival_desc: 'La capacidad del linaje para persistir en el tiempo.',
    coop_desc: 'Alineación con las reglas sociales y señales colectivas.',
    cancer_desc_uni: 'N/A: Las células individuales no tienen "cáncer".',
    cancer_desc_multi: 'Riesgo de perder el control sobre el crecimiento.',
    interpretation_cancer: 'El cáncer ha surgido. El legado unicelular de la célula superó a su cooperación multicelular.',
    interpretation_coop: 'Una existencia armoniosa. La sociedad celular es saludable y estable.',
    interpretation_stable: 'Status quo. El organismo sobrevive, pero el equilibrio de la cooperación es frágil.',
    uni_trajectory: 'Trayectoria Unicelular',
    multi_status: 'Estado Multicelular',
    uni_footer: 'El enfoque fue el éxito reproductivo inmediato. El egoísmo es una habilidad de supervivencia aquí.',
    explore_more: 'Explorar más conceptos',
    wiki_links: [
      { label: 'Teoría de la Cooperación Celular', url: 'https://es.wikipedia.org/wiki/Cooperación_biológica' },
      { label: 'Apoptosis (Muerte Celular)', url: 'https://es.wikipedia.org/wiki/Apoptosis' },
      { label: 'Carcinogénesis', url: 'https://es.wikipedia.org/wiki/Carcinogénesis' },
      { label: 'Metástasis', url: 'https://es.wikipedia.org/wiki/Metástasis' },
      { label: 'Inestabilidad Genómica', url: 'https://es.wikipedia.org/wiki/Inestabilidad_genómica' },
      { label: 'Sellos del Cáncer (Hallmarks)', url: 'https://en.wikipedia.org/wiki/The_Hallmarks_of_Cancer' }
    ]
  }
};

export interface MetricImpact {
  survival: number;
  cooperation: number;
  cancer: number;
  feedback: { en: string; es: string };
}

export interface Choice {
  id: string;
  text: { en: string; es: string };
  unicellular: MetricImpact;
  multicellular: MetricImpact;
}

export interface Challenge {
  id: string;
  intensity: 'low' | 'medium' | 'high';
  title: { en: string; es: string };
  description: { en: string; es: string };
  choices: Choice[];
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'nutrients',
    intensity: 'low',
    title: { en: 'Nutrients are Abundant', es: 'Nutrientes Abundantes' },
    description: { 
      en: 'The surrounding environment is rich with resources. How do you respond?',
      es: 'El entorno está lleno de recursos. ¿Cómo respondes?' 
    },
    choices: [
      {
        id: 'divide',
        text: { en: 'Divide immediately', es: 'Dividirse inmediatamente' },
        unicellular: {
          survival: 10,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'Fast division increases your population and secures dominance.',
            es: 'La división rápida aumenta tu población y asegura el dominio.'
          }
        },
        multicellular: {
          survival: 5,
          cooperation: -5,
          cancer: 10,
          feedback: {
            en: 'Unregulated growth violates tissue signals and initiates tumor formation.',
            es: 'El crecimiento no regulado viola las señales del tejido e inicia la formación de tumores.'
          }
        }
      },
      {
        id: 'wait',
        text: { en: 'Wait for a signal', es: 'Esperar una señal' },
        unicellular: {
          survival: -5,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'Hesitation lets competitors out-reproduce you.',
            es: 'La duda permite que los competidores se reproduzcan más que tú.'
          }
        },
        multicellular: {
          survival: 10,
          cooperation: 10,
          cancer: -2,
          feedback: {
            en: 'Coordinating with tissue needs ensures stable growth and health.',
            es: 'Coordinar con las necesidades del tejido asegura un crecimiento estable y salud.'
          }
        }
      }
    ]
  },
  {
    id: 'dna-damage',
    intensity: 'high',
    title: { en: 'DNA Damage Occurs', es: 'Daño en el ADN' },
    description: { 
      en: 'Critical internal machinery has been corrupted by stress or radiation. This is a critical failure point.',
      es: 'La maquinaria interna crítica ha sido corrompida. Este es un punto de fallo crítico.'
    },
    choices: [
      {
        id: 'keep-dividing',
        text: { en: 'Keep dividing', es: 'Seguir dividiéndose' },
        unicellular: {
          survival: 10,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'Better to pass on errors than to die and lose the lineage.',
            es: 'Es mejor transmitir errores que morir y perder el linaje.'
          }
        },
        multicellular: {
          survival: -10,
          cooperation: -25,
          cancer: 35,
          feedback: {
            en: 'Replicating damage is the hallmark of genomic instability in cancer.',
            es: 'Replicar el daño es el sello de la inestabilidad genómica en el cáncer.'
          }
        }
      },
      {
        id: 'self-destruct',
        text: { en: 'Self-destruct (Apoptosis)', es: 'Auto-destrucción (Apoptosis)' },
        unicellular: {
          survival: -100,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'For an independent cell, suicide is the ultimate failure.',
            es: 'Para una célula independiente, el suicidio es el fracaso final.'
          }
        },
        multicellular: {
          survival: 15,
          cooperation: 25,
          cancer: -20,
          feedback: {
            en: 'Sacrificing one damaged cell protects the whole body from mutation.',
            es: 'Sacrificar una célula dañada protege a todo el cuerpo de la mutación.'
          }
        }
      }
    ]
  },
  {
    id: 'space-crowded',
    intensity: 'medium',
    title: { en: 'Space is Crowded', es: 'Espacio Agotado' },
    description: { 
      en: 'There is no more physical room in the immediate area.',
      es: 'Ya no hay más espacio físico en el área inmediata.'
    },
    choices: [
      {
        id: 'push',
        text: { en: 'Push into nearby space', es: 'Empujar al espacio cercano' },
        unicellular: {
          survival: 10,
          cooperation: -5,
          cancer: 0,
          feedback: {
            en: 'Displacing others ensures you stay in the light/nutrient zone.',
            es: 'Desplazar a otros asegura que te quedes en la zona de luz/nutrientes.'
          }
        },
        multicellular: {
          survival: -5,
          cooperation: -15,
          cancer: 20,
          feedback: {
            en: 'Invading neighboring territory is a key step towards metastasis.',
            es: 'Invadir el territorio vecino es un paso clave hacia la metástasis.'
          }
        }
      },
      {
        id: 'stop',
        text: { en: 'Stop dividing (Quiescence)', es: 'Dejar de dividirse (Quiescencia)' },
        unicellular: {
          survival: -10,
          cooperation: 5,
          cancer: 0,
          feedback: {
            en: 'Stopping allows others to overgrow you.',
            es: 'Detenerse permite que otros crezcan por encima de ti.'
          }
        },
        multicellular: {
          survival: 15,
          cooperation: 15,
          cancer: -5,
          feedback: {
            en: 'Contact inhibition prevents overcrowding and maintains organ shape.',
            es: 'La inhibición por contacto evita el hacinamiento y mantiene la forma del órgano.'
          }
        }
      }
    ]
  },
  {
    id: 'attachment',
    intensity: 'medium',
    title: { en: 'Losing Attachment', es: 'Perdiendo Adherencia' },
    description: { 
      en: 'You have become physically detached from your customary surface.',
      es: 'Te has desprendido físicamente de tu superficie habitual.'
    },
    choices: [
      {
        id: 'divide-anyway',
        text: { en: 'Divide while detached', es: 'Dividirse sin adherencia' },
        unicellular: {
          survival: 10,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'Floating or stuck, survival depends on reproduction.',
            es: 'Flotando o pegado, la supervivencia depende de la reproducción.'
          }
        },
        multicellular: {
          survival: -5,
          cooperation: -20,
          cancer: 30,
          feedback: {
            en: 'Cells should die when detached. Avoiding this is "Anoikis Resistance".',
            es: 'Las células deben morir al desprenderse. Evitar esto es la "Resistencia a la Anoikis".'
          }
        }
      },
      {
        id: 'reattach',
        text: { en: 'Reattach and wait', es: 'Re-adherirse y esperar' },
        unicellular: {
          survival: -5,
          cooperation: 5,
          cancer: 0,
          feedback: {
            en: 'Focusing on grip instead of growth wastes time.',
            es: 'Concentrarse en el agarre en lugar del crecimiento pierde tiempo.'
          }
        },
        multicellular: {
          survival: 15,
          cooperation: 15,
          cancer: -10,
          feedback: {
            en: 'Staying anchored ensures the cell remains in its proper tissue layer.',
            es: 'Mantenerse anclado asegura que la célula permanezca en su capa de tejido adecuada.'
          }
        }
      }
    ]
  },
  {
    id: 'stress-signals',
    intensity: 'low',
    title: { en: 'Stress Signals Increase', es: 'Aumento de Señales de Estrés' },
    description: { 
      en: 'Environmental signals indicate high toxicity or heat.',
      es: 'Las señales del entorno indican alta toxicidad o calor.'
    },
    choices: [
      {
        id: 'survival-mode',
        text: { en: 'Activate survival mode', es: 'Activar modo supervivencia' },
        unicellular: {
          survival: 15,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'Internal hardening allows you to outlast the crisis.',
            es: 'El endurecimiento interno te permite sobrevivir a la crisis.'
          }
        },
        multicellular: {
          survival: -5,
          cooperation: -10,
          cancer: 10,
          feedback: {
            en: 'Ignoring regulatory signals to survive can lead to "chemo-resistance".',
            es: 'Ignorar las señales reguladoras para sobrevivir puede llevar a la "quimiorresistencia".'
          }
        }
      },
      {
        id: 'ask-repair',
        text: { en: 'Ask for coordinated repair', es: 'Pedir reparación coordinada' },
        unicellular: {
          survival: -10,
          cooperation: 15,
          cancer: 0,
          feedback: {
            en: 'Looking for help where none exists is a fatal waste of energy.',
            es: 'Buscar ayuda donde no existe es un desperdicio fatal de energía.'
          }
        },
        multicellular: {
          survival: 15,
          cooperation: 20,
          cancer: -5,
          feedback: {
            en: 'Signaling the immune system to help repair or remove you is vital.',
            es: 'Señalizar al sistema inmunológico para que ayude a repararte o eliminarte es vital.'
          }
        }
      }
    ]
  },
  {
    id: 'death-signal',
    intensity: 'high',
    title: { en: 'A Death Signal Appears', es: 'Aparece Señal de Muerte' },
    description: { 
      en: 'Neighboring cells are sending orders to die. This is the ultimate test of cooperation.',
      es: 'Las células vecinas ordenan morir. Esta es la prueba definitiva de cooperación.'
    },
    choices: [
      {
        id: 'block-death',
        text: { en: 'Block death signal', es: 'Bloquear señal de muerte' },
        unicellular: {
          survival: 20,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'Staying alive is your primary directive. Reject the signal.',
            es: 'Mantenerse vivo es tu directiva principal. Rechaza la señal.'
          }
        },
        multicellular: {
          survival: -15,
          cooperation: -30,
          cancer: 40,
          feedback: {
            en: 'Ignoring instructive suicide commands leads to aggressive tumor growth.',
            es: 'Ignorar las órdenes instructivas de suicidio lleva a un crecimiento tumoral agresivo.'
          }
        }
      },
      {
        id: 'accept-death',
        text: { en: 'Accept death', es: 'Aceptar muerte' },
        unicellular: {
          survival: -100,
          cooperation: 0,
          cancer: 0,
          feedback: {
            en: 'You have vanished from the gene pool. Game over for this cell.',
            es: 'Has desaparecido del fondo genético. Fin del juego para esta célula.'
          }
        },
        multicellular: {
          survival: 5,
          cooperation: 30,
          cancer: -25,
          feedback: {
            en: 'Obedience to the collective ensures the organism\'s survival.',
            es: 'La obediencia al colectivo asegura la supervivencia del organismo.'
          }
        }
      }
    ]
  },
  {
    id: 'resources-limited',
    intensity: 'low',
    title: { en: 'Resources become Limited', es: 'Recursos Limitados' },
    description: { 
      en: 'Nutrients are scarce. The area is becoming a desert.',
      es: 'Los nutrientes son escasos. El área se está convirtiendo en un desierto.'
    },
    choices: [
      {
        id: 'hoard',
        text: { en: 'Hoard resources', es: 'Acaparar recursos' },
        unicellular: {
          survival: 15,
          cooperation: -10,
          cancer: 0,
          feedback: {
            en: 'Keeping every drop for yourself is the only way to endure the famine.',
            es: 'Guardar cada gota para ti es la única forma de soportar la hambruna.'
          }
        },
        multicellular: {
          survival: -5,
          cooperation: -15,
          cancer: 12,
          feedback: {
            en: 'Hoarding at the expense of other tissues starves the organism.',
            es: 'Acaparar a expensas de otros tejidos mata de hambre al organismo.'
          }
        }
      },
      {
        id: 'share',
        text: { en: 'Reduce activity', es: 'Reducir actividad' },
        unicellular: {
          survival: -15,
          cooperation: 10,
          cancer: 0,
          feedback: {
            en: 'Slowing down while others hoard makes you an easy target.',
            es: 'Ir más lento mientras otros acaparan te convierte en un blanco fácil.'
          }
        },
        multicellular: {
          survival: 10,
          cooperation: 20,
          cancer: -5,
          feedback: {
            en: 'Metabolic restraint allows the whole organism to survive through lean times.',
            es: 'La moderación metabólica permite que todo el organismo sobrevive los tiempos difíciles.'
          }
        }
      }
    ]
  },
  {
    id: 'neighbor-inhibitory',
    intensity: 'medium',
    title: { en: 'Neighboring Inhibitory Signals', es: 'Señales Inhibidoras Vecinas' },
    description: { 
      en: 'Surrounding cells are telling you to remain in "G0" (not dividing).',
      es: 'Las células circundantes te dicen que permanezcas en "G0" (sin dividirte).'
    },
    choices: [
      {
        id: 'ignore',
        text: { en: 'Ignore and divide', es: 'Ignorar y dividirse' },
        unicellular: {
          survival: 10,
          cooperation: -10,
          cancer: 0,
          feedback: {
            en: 'Inhibition from rivals is meant to be ignored for your own gain.',
            es: 'La inhibición de los rivales debe ser ignorada para tu propio beneficio.'
          }
        },
        multicellular: {
          survival: -5,
          cooperation: -20,
          cancer: 25,
          feedback: {
            en: 'Insensitivity to anti-growth signals is a core hallmark of cancer cells.',
            es: 'La insensibilidad a las señales anticrecimiento es un sello clave de las células cancerosas.'
          }
        }
      },
      {
        id: 'obey',
        text: { en: 'Obey', es: 'Obedecer' },
        unicellular: {
          survival: -5,
          cooperation: 10,
          cancer: 0,
          feedback: {
            en: 'Waiting while rivals ignore the signals leads to your displacement.',
            es: 'Esperar mientras los rivales ignoran las señales lleva a tu desplazamiento.'
          }
        },
        multicellular: {
          survival: 15,
          cooperation: 15,
          cancer: -10,
          feedback: {
            en: 'Respecting tissue structure keeps the organ functioning smoothly.',
            es: 'Respetar la estructura del tejido mantiene el órgano funcionando correctamente.'
          }
        }
      }
    ]
  }
];
