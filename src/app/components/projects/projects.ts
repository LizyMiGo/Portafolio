import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, LanguageService } from '../../services/language';

interface ProjectContent {
  title: string;
  summary: string;
  tag: string;
}

type IconName = 'users' | 'check' | 'database' | 'file' | 'upload' | 'scan' | 'sync' | 'download' | 'exchange' | 'send' | 'fileCheck';

interface FlowStep {
  icon: IconName;
  label: Record<Lang, string>;
}

interface Project {
  slug: string;
  company: string;
  content: Record<Lang, ProjectContent>;
  /** Illustrative flow shown in the card's right panel (no real screenshots needed). */
  flow: readonly FlowStep[];
  metrics: Record<Lang, readonly string[]>;
  tech: readonly string[];
}

// Stroke icons (24x24 viewBox, Lucide-style paths) used by the flow diagram.
const ICONS: Record<IconName, readonly string[]> = {
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
  check: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4 12 14.01l-3-3'],
  database: [
    'M12 8c4.97 0 9-1.34 9-3s-4.03-3-9-3-9 1.34-9 3 4.03 3 9 3z',
    'M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5',
    'M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3',
  ],
  file: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8', 'M10 9H8'],
  upload: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm17 8-5-5-5 5', 'M12 3v12'],
  scan: ['M3 7V5a2 2 0 0 1 2-2h2', 'M17 3h2a2 2 0 0 1 2 2v2', 'M21 17v2a2 2 0 0 1-2 2h-2', 'M7 21H5a2 2 0 0 1-2-2v-2', 'M7 8h8', 'M7 12h10', 'M7 16h6'],
  sync: ['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M3 21v-5h5'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
  exchange: ['m8 3-4 4 4 4', 'M4 7h16', 'm16 21 4-4-4-4', 'M20 17H4'],
  send: ['M22 2 11 13', 'M22 2 15 22l-4-9-9-4z'],
  fileCheck: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'm9 15 2 2 4-4'],
};

const HEADING: Record<Lang, string> = {
  en: 'Featured Projects',
  es: 'Proyectos Destacados',
};

const PROJECTS: readonly Project[] = [
  {
    slug: 'unificacion-masiva-de-tarifas',
    company: 'LME Agent',
    content: {
      en: {
        title: 'Bulk Rate Management & Unification Module',
        summary:
          'The sales team captured rates one by one and retyped them into Excel to send quotes, duplicating work and inviting errors. I built an Angular form that groups N clients under one rate scheme and syncs everything through atomic SQL transactions — cutting capture time by 60%.',
        tag: 'Automation',
      },
      es: {
        title: 'Módulo de Gestión y Unificación Masiva de Tarifas',
        summary:
          'El equipo comercial capturaba tarifas una por una y las transcribía a Excel para cotizar, duplicando el trabajo y abriendo la puerta a errores. Diseñé un formulario en Angular que agrupa N clientes en un mismo esquema y sincroniza todo con transacciones SQL atómicas — 60% menos tiempo de captura.',
        tag: 'Automatización',
      },
    },
    flow: [
      { icon: 'users', label: { en: 'Rates for N clients', es: 'Tarifas para N clientes' } },
      { icon: 'check', label: { en: 'Atomic transaction', es: 'Transacción atómica' } },
      { icon: 'database', label: { en: 'Customs system sync', es: 'Sync con pedimentos' } },
      { icon: 'file', label: { en: 'Quote PDF', es: 'PDF de cotización' } },
    ],
    metrics: { en: ['-60% capture time', '100% data consistency'], es: ['-60% tiempo de captura', '100% consistencia'] },
    tech: ['Angular', 'Laravel', 'SQL Server'],
  },
  {
    slug: 'extraccion-de-datos-de-facturas',
    company: 'LME Agent',
    content: {
      en: {
        title: 'Smart Invoice Data Extraction Module',
        summary:
          'Creating fund requests meant capturing invoice data by hand and attaching files one by one, risking links to the wrong client. I built a drag-and-drop screen that uses Amazon Textract (OCR) to extract key data and validate it automatically — 80% less operational time, used daily by 70+ people.',
        tag: 'AWS Textract',
      },
      es: {
        title: 'Módulo Inteligente de Extracción de Datos de Facturas',
        summary:
          'Crear solicitudes de fondo exigía capturar facturas a mano y adjuntar archivos uno por uno, con riesgo de vincularlos al cliente equivocado. Diseñé una pantalla drag-and-drop que usa Amazon Textract (OCR) para extraer los datos clave y validarlos automáticamente — 80% menos tiempo operativo, usada a diario por 70+ personas.',
        tag: 'AWS Textract',
      },
    },
    flow: [
      { icon: 'upload', label: { en: 'Drop PDF + XML', es: 'Arrastrar PDF + XML' } },
      { icon: 'scan', label: { en: 'Textract OCR + XML', es: 'OCR Textract + XML' } },
      { icon: 'check', label: { en: 'Fund request or proof', es: 'Solicitud o comprobación' } },
      { icon: 'sync', label: { en: 'FTP sync', es: 'Sync por FTP' } },
    ],
    metrics: { en: ['-80% time', '70+ daily users'], es: ['-80% de tiempo', '70+ usuarios diarios'] },
    tech: ['Angular', 'Laravel', 'SQL Server', 'AWS Textract'],
  },
  {
    slug: 'manifestacion-de-valor-electronica-vucem',
    company: 'LME Agent',
    content: {
      en: {
        title: 'Electronic Value Declaration Module (MVE – VUCEM)',
        summary:
          "A new regulatory requirement made electronic value-declaration filing with Mexico's VUCEM mandatory, previously only possible through costly third-party software billed per user and transaction. I built the bridge between our REST API and VUCEM's SOAP service, with automatic data preload and a reconciliation checker — cutting processing time by 80%.",
        tag: 'SOAP Integration',
      },
      es: {
        title: 'Módulo de Registro y Transmisión de la Manifestación de Valor Electrónica (MVE – VUCEM)',
        summary:
          'Una nueva obligación regulatoria exigía registrar la Manifestación de Valor ante VUCEM, antes solo posible con un software de terceros costoso por usuario y transacción. Construí el puente entre nuestra API REST y el servicio SOAP de VUCEM, con precarga automática de datos y un "glosador" de conciliación — 80% menos tiempo de proceso.',
        tag: 'Integración SOAP',
      },
    },
    flow: [
      { icon: 'download', label: { en: 'Auto data preload', es: 'Precarga automática' } },
      { icon: 'exchange', label: { en: 'REST → SOAP', es: 'REST → SOAP' } },
      { icon: 'send', label: { en: 'Sent to VUCEM', es: 'Envío a VUCEM' } },
      { icon: 'fileCheck', label: { en: 'PDF acknowledgment', es: 'Acuse en PDF' } },
    ],
    metrics: { en: ['-80% time', '50+ daily users'], es: ['-80% de tiempo', '50+ usuarios diarios'] },
    tech: ['Angular', 'Laravel', 'SQL Server'],
  },
];

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly language = inject(LanguageService);

  protected readonly lang = this.language.lang;
  protected readonly heading = computed(() => HEADING[this.lang()]);
  protected readonly projects = PROJECTS;
  protected readonly icons = ICONS;
}
