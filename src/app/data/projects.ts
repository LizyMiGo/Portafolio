import { Lang } from '../services/language';

export type IconName = 'users' | 'check' | 'database' | 'file' | 'upload' | 'scan' | 'sync' | 'download' | 'exchange' | 'send' | 'fileCheck';

export interface FlowStep {
  icon: IconName;
  label: Record<Lang, string>;
}

export interface ProjectContent {
  title: string;
  summary: string;
  tag: string;
}

export interface SolutionBlock {
  title: string;
  text: string;
}

export interface ResultItem {
  value: string;
  label: string;
}

/** Case-study content shown on /projects/:slug (STAR: Situation/Task → Action → Result). */
export interface ProjectDetailContent {
  context: Record<Lang, string>;
  role: Record<Lang, string>;
  challenge: Record<Lang, readonly string[]>;
  solution: Record<Lang, readonly SolutionBlock[]>;
  /** Optional separate section for work outside the main flow. */
  extra?: Record<Lang, SolutionBlock>;
  results: Record<Lang, readonly ResultItem[]>;
}

export interface Project {
  slug: string;
  company: string;
  content: Record<Lang, ProjectContent>;
  /** Illustrative flow shown in the card's right panel (no real screenshots needed). */
  flow: readonly FlowStep[];
  metrics: Record<Lang, readonly string[]>;
  tech: readonly string[];
  detail: ProjectDetailContent;
}

// Stroke icons (24x24 viewBox, Lucide-style paths) used by the flow diagram.
export const ICONS: Record<IconName, readonly string[]> = {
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

export const PROJECTS: readonly Project[] = [
  {
    slug: 'unificacion-masiva-de-tarifas',
    company: 'LME Agent',
    content: {
      en: {
        title: 'Bulk Rate Management & Unification Module',
        summary:
          'The sales team captured rates one by one and retyped them into Excel to send quotes, duplicating work and inviting errors. I built an Angular form that groups N clients under one rate scheme and syncs everything through atomic SQL transactions. Capture time dropped by 60%.',
        tag: 'Automation',
      },
      es: {
        title: 'Módulo de Gestión y Unificación Masiva de Tarifas',
        summary:
          'El equipo comercial capturaba tarifas una por una y las transcribía a Excel para cotizar, duplicando el trabajo y abriendo la puerta a errores. Diseñé un formulario en Angular que agrupa N clientes en un mismo esquema y sincroniza todo con transacciones SQL atómicas. El tiempo de captura bajó 60%.',
        tag: 'Automatización',
      },
    },
    flow: [
      { icon: 'users', label: { en: 'Rates for N clients', es: 'Tarifas para N clientes' } },
      { icon: 'check', label: { en: 'Atomic transaction', es: 'Transacción atómica' } },
      { icon: 'database', label: { en: 'Customs system sync', es: 'Sync con pedimentos' } },
      { icon: 'file', label: { en: 'Quote PDF', es: 'PDF de cotización' } },
    ],
    metrics: { en: ['60% less capture time', '100% data consistency'], es: ['60% menos tiempo de captura', '100% consistencia'] },
    tech: ['Angular', 'Laravel', 'SQL Server'],
    detail: {
      context: { en: 'Internal logistics & customs ERP', es: 'ERP interno de logística y aduanas' },
      role: { en: 'Fullstack Developer', es: 'Desarrolladora Fullstack' },
      challenge: {
        en: [
          'The sales team negotiated rates with many clients and had to enter each one by hand into the customs-operations system, then retype them into Excel to build PDF quotes. The manual flow duplicated the work, consumed a lot of operating time, and invited typos between the quote sent to the client and what was stored in the system.',
          'The existing database logic of the customs system made it harder: the new form had to be simple and intuitive, yet produce exactly the data and format that database expects, and stay editable from both the ERP and the customs system without ever deleting data by accident.',
        ],
        es: [
          'El equipo comercial negociaba tarifas con muchos clientes y debía capturarlas una por una en el sistema de pedimentos, para luego transcribirlas a Excel y generar cotizaciones en PDF. Ese flujo manual duplicaba el trabajo, consumía mucho tiempo operativo y abría la puerta a errores de dedo entre la cotización enviada al cliente y lo registrado en el sistema.',
          'La lógica existente de la base de datos del sistema de pedimentos lo complicaba: el formulario nuevo tenía que ser sencillo e intuitivo, pero cumplir con los datos y el formato que esa base espera, y poder editarse tanto desde el ERP como desde el sistema de pedimentos sin eliminar datos por accidente.',
        ],
      },
      solution: {
        en: [
          { title: 'Dynamic form (Angular)', text: 'Associates N clients with a single rate scheme in one operation, grouping concepts and prices by customs offices and branches (one-to-many).' },
          { title: 'Atomic transactions (Laravel & SQL Server)', text: 'Bulk inserts across several related tables run inside SQL transactions with rollback: if one record fails, nothing is saved.' },
          { title: 'One-way cross-database sync', text: 'The ERP is the single source of truth and writes straight into the customs system’s database through stored procedures.' },
          { title: 'Safe edits', text: 'Updates work on the base ID: secondary relations are cleared and reinserted, avoiding orphaned or inconsistent data.' },
          { title: 'Automatic PDF', text: 'The commercial proposal PDF is generated by the backend and downloaded right away, replacing the manual Excel step.' },
        ],
        es: [
          { title: 'Formulario dinámico (Angular)', text: 'Asocia N clientes a un mismo esquema de tarifas en una sola operación, agrupando conceptos y precios por aduanas y sucursales (uno a muchos).' },
          { title: 'Transacciones atómicas (Laravel y SQL Server)', text: 'La inserción masiva en varias tablas relacionales corre dentro de transacciones SQL con rollback: si falla un registro, nada se guarda.' },
          { title: 'Sincronización unidireccional entre bases', text: 'El ERP es la fuente única de verdad y escribe directo en la base del sistema de pedimentos mediante procedimientos almacenados.' },
          { title: 'Ediciones seguras', text: 'Las actualizaciones se aplican sobre el ID base: se limpian y reinsertan las relaciones secundarias, evitando datos huérfanos o inconsistentes.' },
          { title: 'PDF automático', text: 'El PDF de la propuesta comercial se genera en el backend y se descarga al instante, sin el paso manual en Excel.' },
        ],
      },
      results: {
        en: [
          { value: '60%', label: 'less capture time for daily rates in the sales department' },
          { value: '100%', label: 'data consistency between the ERP, the customs system and the PDFs sent to clients' },
          { value: '0', label: 'data-integrity losses thanks to atomic transactions' },
        ],
        es: [
          { value: '60%', label: 'menos tiempo de captura de tarifas diarias en el departamento comercial' },
          { value: '100%', label: 'de consistencia entre el ERP, el sistema de pedimentos y los PDF enviados a clientes' },
          { value: '0', label: 'pérdidas de integridad de datos gracias a las transacciones atómicas' },
        ],
      },
    },
  },
  {
    slug: 'extraccion-de-datos-de-facturas',
    company: 'LME Agent',
    content: {
      en: {
        title: 'Smart Invoice Data Extraction Module',
        summary:
          'Creating fund requests meant capturing invoice data by hand and attaching files one by one, risking links to the wrong client. I built a drag-and-drop screen that uses Amazon Textract (OCR) to extract key data and validate it automatically. Operational time dropped by 80%, and 70+ people use it daily.',
        tag: 'AWS Textract',
      },
      es: {
        title: 'Módulo Inteligente de Extracción de Datos de Facturas',
        summary:
          'Crear solicitudes de fondo exigía capturar facturas a mano y adjuntar archivos uno por uno, con riesgo de vincularlos al cliente equivocado. Diseñé una pantalla drag-and-drop que usa Amazon Textract (OCR) para extraer los datos clave y validarlos automáticamente. El tiempo operativo bajó 80% y la usan a diario más de 70 personas.',
        tag: 'AWS Textract',
      },
    },
    flow: [
      { icon: 'upload', label: { en: 'Drop PDF + XML', es: 'Arrastrar PDF + XML' } },
      { icon: 'scan', label: { en: 'Textract OCR + XML', es: 'OCR Textract + XML' } },
      { icon: 'check', label: { en: 'Fund request or proof', es: 'Solicitud o comprobación' } },
      { icon: 'sync', label: { en: 'FTP sync', es: 'Sync por FTP' } },
    ],
    metrics: { en: ['80% less time', '70+ daily users'], es: ['80% menos tiempo', '70+ usuarios diarios'] },
    tech: ['Angular', 'Laravel', 'SQL Server', 'AWS Textract'],
    detail: {
      context: { en: 'Internal logistics & customs ERP', es: 'ERP interno de logística y aduanas' },
      role: { en: 'Fullstack Developer', es: 'Desarrolladora Fullstack' },
      challenge: {
        en: [
          'Creating fund requests and proofs of payment for client operations meant that traffic and treasury executives captured invoice data by hand, attached PDF and XML files to the digital file (eFile) and checked amounts against earlier payments. The repetitive flow ate operating time and carried a high risk of human error, such as linking an invoice to the wrong client or supplier.',
        ],
        es: [
          'Crear solicitudes de fondo y comprobaciones de pago para las maniobras exigía que los ejecutivos de tráfico y tesorería capturaran a mano los datos de las facturas, adjuntaran PDF y XML en el expediente digital (eFile) y verificaran los montos contra pagos previos. Era un flujo repetitivo que consumía tiempo operativo y con alto riesgo de error humano, como ligar una factura al cliente o proveedor equivocado.',
        ],
      },
      solution: {
        en: [
          { title: 'Bulk drag & drop ingestion (Angular)', text: 'Users drop any number of invoices as PDF + XML pairs in one go.' },
          { title: 'Batch processing', text: 'The backend receives packages of 8 invoices (16 files) at a time, so large uploads (20+ invoices) don’t saturate the server and AWS calls stay efficient.' },
          { title: 'Amazon Textract OCR + XML parsing', text: 'Textract reads the unstructured PDF to extract the UUID, customs references and containers; the rest comes from the XML, which also validates the fiscal structure.' },
          { title: 'Hybrid extraction engine', text: 'A generic pattern-based function links PDF and XML through the UUID, backed by custom functions per supplier template where accuracy needs it.' },
          { title: 'Matching rules and live alerts', text: 'The system detects whether an invoice is a new fund request or the proof of an advance payment (same reference, supplier and amount), and warns the user to prevent client or business-name mismatches.' },
          { title: 'FTP sync between servers', text: 'The ERP and the customs system live on different servers, so an automated FTP routine keeps the digital files in sync.' },
        ],
        es: [
          { title: 'Ingesta masiva drag & drop (Angular)', text: 'El usuario arrastra n facturas como pares PDF + XML en una sola operación.' },
          { title: 'Procesamiento por lotes', text: 'El backend recibe paquetes de 8 facturas (16 archivos), así que las cargas grandes (20+ facturas) no saturan el servidor y las llamadas a AWS se mantienen eficientes.' },
          { title: 'OCR con Amazon Textract + parser XML', text: 'Textract lee el PDF no estructurado para extraer UUID, referencias aduanales y contenedores; el resto sale del XML, que además valida la estructura fiscal.' },
          { title: 'Motor de extracción híbrido', text: 'Una función genérica por patrones liga PDF y XML mediante el UUID, apoyada en funciones personalizadas por plantilla de proveedor donde se necesita precisión.' },
          { title: 'Reglas de coincidencia y alertas', text: 'El sistema detecta si una factura es una solicitud de fondo nueva o la comprobación de un pago anticipado (misma referencia, proveedor y monto), y avisa al usuario para evitar inconsistencias de cliente o razón social.' },
          { title: 'Sincronización por FTP', text: 'El ERP y el sistema de pedimentos viven en servidores distintos, así que una rutina FTP automatizada mantiene sincronizados los expedientes digitales.' },
        ],
      },
      results: {
        en: [
          { value: '80%', label: 'less operating time spent on proofs and fund requests for Traffic, Empties and Treasury' },
          { value: '70+', label: 'people use it every day, as a critical tool' },
          { value: '0', label: 'human errors assigning invoices to the wrong client or supplier' },
        ],
        es: [
          { value: '80%', label: 'menos tiempo operativo en comprobaciones y solicitudes de fondo para Tráfico, Vacíos y Tesorería' },
          { value: '70+', label: 'personas lo usan a diario como herramienta crítica' },
          { value: '0', label: 'errores humanos al asignar facturas a clientes o proveedores equivocados' },
        ],
      },
    },
  },
  {
    slug: 'manifestacion-de-valor-electronica-vucem',
    company: 'LME Agent',
    content: {
      en: {
        title: 'Electronic Value Declaration Module (MVE – VUCEM)',
        summary:
          "A new regulatory requirement made electronic value-declaration filing with Mexico's VUCEM mandatory, previously only possible through costly third-party software billed per user and transaction. I built the bridge between our REST API and VUCEM's SOAP service, with automatic data preload and a reconciliation checker. Processing time dropped by 80%.",
        tag: 'SOAP Integration',
      },
      es: {
        title: 'Módulo de Registro y Transmisión de la Manifestación de Valor Electrónica (MVE – VUCEM)',
        summary:
          'Una nueva obligación regulatoria exigía registrar la Manifestación de Valor ante VUCEM, antes solo posible con un software de terceros costoso por usuario y transacción. Construí el puente entre nuestra API REST y el servicio SOAP de VUCEM, con precarga automática de datos y un "glosador" de conciliación. El tiempo de proceso bajó 80%.',
        tag: 'Integración SOAP',
      },
    },
    flow: [
      { icon: 'download', label: { en: 'Auto data preload', es: 'Precarga automática' } },
      { icon: 'exchange', label: { en: 'REST → SOAP', es: 'REST → SOAP' } },
      { icon: 'send', label: { en: 'Sent to VUCEM', es: 'Envío a VUCEM' } },
      { icon: 'fileCheck', label: { en: 'PDF acknowledgment', es: 'Acuse en PDF' } },
    ],
    metrics: { en: ['80% less time', '50+ daily users'], es: ['80% menos tiempo', '50+ usuarios diarios'] },
    tech: ['Angular', 'Laravel', 'SQL Server'],
    detail: {
      context: { en: 'Internal logistics & customs ERP', es: 'ERP interno de logística y aduanas' },
      role: { en: 'Fullstack Developer', es: 'Desarrolladora Fullstack' },
      challenge: {
        en: [
          'Mexico’s VUCEM made electronic filing of the Value Declaration (MVE) mandatory. Until then the company relied on costly third-party software that charged per active user and per transaction, and filing by hand there took critical time from executives and caused capture errors right before customs clearance.',
        ],
        es: [
          'VUCEM volvió obligatorio registrar la Manifestación de Valor de forma electrónica (MVE). Hasta entonces la empresa dependía de un software de terceros costoso que cobraba por usuario activo y por transacción, y el registro manual ahí consumía tiempo crítico de los ejecutivos y generaba errores de captura justo antes del despacho aduanero.',
        ],
      },
      solution: {
        en: [
          { title: 'REST to SOAP/XML bridge', text: 'A Laravel backend sits between the frontend (REST/JSON) and VUCEM’s government web services (SOAP/XML): it builds signed XML requests, parses SOAP responses, stores acknowledgments and triggers automatic document digitization.' },
          { title: 'Automatic preload and M3 files', text: 'The form pulls the operation data from the customs system by reference, so executives barely edit anything. An extractor can also parse M3 customs-format files to fill the MVE without relying only on the ERP.' },
          { title: 'Audit trail', text: 'Every change an executive makes to an MVE before sending is recorded in a change history.' },
          { title: 'Defensive error logging', text: 'VUCEM can be unpredictable, so failures and outages of its API are intercepted, classified and logged in a reviewable record that notifies the team.' },
          { title: 'PDF acknowledgment as evidence', text: 'A PDF is built from VUCEM’s success response and kept as the documentation the authority asks for when the operation is presented.' },
        ],
        es: [
          { title: 'Puente REST a SOAP/XML', text: 'Un backend en Laravel conecta el frontend (REST/JSON) con los servicios web de VUCEM (SOAP/XML): construye peticiones XML firmadas, procesa las respuestas SOAP, guarda los acuses e invoca la digitalización automática de documentos.' },
          { title: 'Precarga automática y archivos M3', text: 'El formulario jala los datos de la operación del sistema de pedimentos por referencia, así que el ejecutivo apenas edita. Un extractor también puede leer archivos aduanales M3 para llenar la MVE sin depender solo del ERP.' },
          { title: 'Historial de cambios', text: 'Cada modificación que hace un ejecutivo en la MVE antes del envío queda registrada en un historial.' },
          { title: 'Bitácora defensiva de errores', text: 'VUCEM puede ser impredecible, así que los fallos e interrupciones de su API se interceptan, clasifican y registran en una bitácora revisable que avisa al equipo.' },
          { title: 'Acuse en PDF como evidencia', text: 'Con la respuesta exitosa de VUCEM se genera un PDF que se conserva como la documentación que pide la autoridad al presentar la operación.' },
        ],
      },
      extra: {
        en: {
          title: 'Reconciliation tool (“glosador”) for client MVEs',
          text: 'Separate from the daily flow: when clients send MVEs filed with their own provider, the glosador reads the original string from the PDF acknowledgment and compares it in real time against what VUCEM has registered (through its query API) and against the customs system’s data, so the glosa department can validate them quickly.',
        },
        es: {
          title: 'Herramienta de glosa (“glosador”) para MVE de clientes',
          text: 'Aparte del flujo diario: cuando los clientes mandan MVE registradas con su propio proveedor, el glosador lee la cadena original del acuse en PDF y la compara en tiempo real contra lo que VUCEM tiene registrado (por su API de consulta) y contra los datos del sistema de pedimentos, para que el departamento de glosa las valide con rapidez.',
        },
      },
      results: {
        en: [
          { value: '80%', label: 'less processing and filing time per operation' },
          { value: '50+', label: 'traffic executives use it every day' },
          { value: '0', label: 'per-user or per-transaction fees paid to third-party software' },
          { value: '0', label: 'fines or delays from MVE discrepancies, thanks to the reconciliation tool' },
        ],
        es: [
          { value: '80%', label: 'menos tiempo de procesamiento y registro por operación' },
          { value: '50+', label: 'ejecutivos de tráfico lo usan a diario' },
          { value: '0', label: 'pagos por usuario o por transacción a software de terceros' },
          { value: '0', label: 'multas o retrasos por discrepancias en la MVE, gracias a la herramienta de conciliación' },
        ],
      },
    },
  },
];

