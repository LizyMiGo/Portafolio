import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, LanguageService } from '../../services/language';

interface ProjectContent {
  title: string;
  summary: string;
  tag: string;
}

interface Project {
  slug: string;
  company: string;
  year: string;
  content: Record<Lang, ProjectContent>;
}

const HEADING: Record<Lang, string> = {
  en: 'Featured Projects',
  es: 'Proyectos Destacados',
};

const PROJECTS: readonly Project[] = [
  {
    slug: 'unificacion-masiva-de-tarifas',
    company: 'LME Agent',
    year: '—',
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
  },
  {
    slug: 'extraccion-de-datos-de-facturas',
    company: 'LME Agent',
    year: '—',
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
  },
  {
    slug: 'manifestacion-de-valor-electronica-vucem',
    company: 'LME Agent',
    year: '—',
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
}
