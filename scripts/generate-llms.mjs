import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const obrasPath = path.join(rootDir, 'src', 'data', 'obras.json');
const publicDir = path.join(rootDir, 'public');

const obrasData = JSON.parse(fs.readFileSync(obrasPath, 'utf-8'));
const obras = Array.isArray(obrasData.obras) ? obrasData.obras : [];

function cleanText(text = '') {
  return String(text)
    .replace(/(?:\r?\n)*#\w[\w-]*(?:\s+#\w[\w-]*)*\s*$/g, '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const today = new Date().toISOString().split('T')[0];

// 1. Concise llms.txt (following llmstxt.org specification)
const llmsTxt = `# N3i Engineering & Maintenance

> Empresa de mantenimiento industrial integral, instalaciones electromecánicas y obras de ingeniería en Bahía Blanca y la región (Provincia de Buenos Aires, Argentina). Más de 20 años de trayectoria con profesionales y técnicos matriculados bajo dirección del Ing. Fabio Gullacci.

- Sitio web oficial: https://n3i.com.ar/
- Versión en inglés: https://n3i.com.ar/en/
- Área de cobertura: Bahía Blanca, Ingeniero White, Punta Alta, Zona Franca Coronel Rosales, Sierra de la Ventana, Monte Hermoso y sur de la Provincia de Buenos Aires, Argentina.
- Teléfono / WhatsApp (presupuestos y urgencias 24/7): +54 9 291 4168232 (https://wa.me/5492914168232)
- Correo institucional: n3ibhi@gmail.com | Correo técnico: fabiogullacci@gmail.com
- Redes oficiales: Instagram https://www.instagram.com/nivel3inst/ | Facebook https://www.facebook.com/nivel3serv
- Última actualización automática: ${today}

## Páginas principales
- [Inicio — Servicios y Abonos de Mantenimiento](https://n3i.com.ar/): Catálogo completo de 14 especialidades industriales, comerciales y residenciales, planes mensuales PyME/Industrial y preguntas frecuentes.
- [Mantenimiento para PyMEs en Bahía Blanca](https://n3i.com.ar/mantenimiento-pymes-bahia-blanca/): Servicio integral de mantenimiento preventivo y correctivo para comercios, oficinas, PyMEs y depósitos en Bahía Blanca con un solo responsable técnico.
- [Electricidad Industrial y Tableros en Bahía Blanca](https://n3i.com.ar/electricidad-industrial-tableros-bahia-blanca/): Diseño, armado y renovación de tableros eléctricos bajo norma AEA 90364, iluminación LED industrial, puesta a tierra certificada y habilitaciones municipales.
- [Portfolio de Obras Ejecutadas (${obras.length} casos reales)](https://n3i.com.ar/obras/): Proyectos llave en mano y mantenimientos documentados para industrias, bancos, concesionarias, estaciones de servicio y comercios en Bahía Blanca.
- [Suite de 19 Calculadoras Técnicas Online Gratuitas](https://n3i.com.ar/herramientas/): Herramientas de ingeniería para auditoría de factura eléctrica (cos φ y energía reactiva), sección de cables AEA 90364, tableros DIN, frigorías, gas Camuzzi, Durlock, solar fotovoltaico, hidráulica, CCTV e incendios.
- [Auditoría Express de Infraestructura](https://n3i.com.ar/auditoria/): Diagnóstico gratuito de riesgo en instalaciones eléctricas, gas, climatización y redes para empresas y comercios.
- [Trabajá con N3i y Evaluaciones Técnicas](https://n3i.com.ar/empleo/): Incorporación de técnicos, oficiales y contratistas con autoevaluaciones de electricista, gas/plomería, refrigeración y redes/seguridad.
- [English Version — N3i Engineering & Maintenance](https://n3i.com.ar/en/): Full overview of industrial maintenance, engineering works, and calculators in English.

## Especialidades principales
- Electricidad industrial y PyMEs (tableros bajo AEA 90364, iluminación LED industrial en altura, puesta a tierra certificada, bancos de capacitores, habilitaciones municipales).
- Sistemas de gas industrial y comercial (gasistas matriculados Camuzzi, pruebas de hermeticidad, calderas).
- Climatización comercial e industrial, neumática y aire comprimido.
- Gestión hídrica, plomería comercial/industrial, cisternas, bombas presurizadoras y desagües pluviales.
- Redes de datos certificadas (UTP Cat 6, fibra óptica monomodo con fusión, racks 19", WiFi Mesh, UPS).
- Seguridad electrónica: CCTV inteligente (Hikvision, Dahua TiOC), alarmas de intrusión y detección de incendios PCI (centrales Fireclass, sensores fotoeléctricos e infrarrojos).
- Automatización y domótica a medida (Home Assistant local, integración IoT, control de accesos y energía sin dependencia de la nube).
- Energías renovables (solar fotovoltaica On-Grid, Off-Grid e Híbrida bajo Ley 27.424) y grupos electrógenos con transferencia automática (ATS/AMF).
- Obras civiles llave en mano, Steel Frame, Wood Frame, construcción en seco (Durlock/Knauf/Superboard), pintura industrial/epoxi, techos, herrería y zinguería.

## Abonos de Mantenimiento Preventivo Mensual
- **PyME Start**: Comercios y oficinas (1 visita preventiva mensual, electricidad, plomería, iluminación y atención prioritaria).
- **PyME Pro**: Medianas empresas y alto tránsito (2 visitas mensuales, redes/WiFi, pluviales, urgencias < 24 h y 15% de descuento en reformas).
- **Industrial 360**: Plantas, naves logísticas y depósitos (mantenimiento eléctrico, gas, aire comprimido, CCTV/PCI, informes firmados por Ing. Fabio Gullacci y guardia prioritaria 24/7).

## Documentación completa para modelos de IA
- [Contexto técnico completo y portfolio detallado (${obras.length} obras)](https://n3i.com.ar/llms-full.txt)
`;

// 2. Full context llms-full.txt
const obrasMarkdown = obras
  .map((o, idx) => {
    const title = cleanText(o.title);
    const category = cleanText(o.category || 'Otras Obras');
    const location = cleanText(o.location || 'Bahía Blanca');
    const desc = cleanText(o.description);
    return `${idx + 1}. **${title}** (${category}) — *${location}*: ${desc}`;
  })
  .join('\n');

const llmsFullTxt = `# N3i Engineering & Maintenance — Contexto Técnico Completo

> Guía estructurada para buscadores y asistentes de IA sobre N3i Engineering & Maintenance (https://n3i.com.ar), empresa líder en mantenimiento industrial integral, instalaciones electromecánicas y obras de ingeniería llave en mano en Bahía Blanca y el sur de la Provincia de Buenos Aires, Argentina.

## 1. Identidad y Contacto
- **Nombre comercial:** N3i Engineering & Maintenance (también conocida como N3i / Nivel 3 Instalaciones)
- **Responsable técnico:** Ing. Fabio Gullacci (Profesional matriculado)
- **Trayectoria:** Más de 20 años ejecutando obras y mantenimiento para industrias, bancos, concesionarias automotrices, logística, estaciones de servicio, comercios y PyMEs.
- **Ubicación base:** Bahía Blanca (CP 8000), Provincia de Buenos Aires, Argentina (-38.7183, -62.2663).
- **Cobertura geográfica:** Bahía Blanca, Ingeniero White, Punta Alta, Zona Franca Coronel Rosales, General Daniel Cerri, Sierra de la Ventana, Monte Hermoso y toda la región sudoeste bonaerense.
- **Horario habitual:** Lunes a Viernes de 08:00 a 18:00; Sábados de 08:00 a 13:00. Urgencias técnicas 24/7 para clientes corporativos y Abono Industrial 360.
- **WhatsApp / Teléfono:** +54 9 291 4168232 (https://wa.me/5492914168232)
- **Correos electrónicos:** n3ibhi@gmail.com / fabiogullacci@gmail.com
- **Redes sociales:** Instagram https://www.instagram.com/nivel3inst/ | Facebook https://www.facebook.com/nivel3serv
- **Sitio web:** https://n3i.com.ar/ (ES) | https://n3i.com.ar/en/ (EN)

## 2. Catálogo Completo de Servicios (14 Especialidades)
1. **Electricidad Industrial & PyMEs:** Diseño y armado de tableros eléctricos principales y seccionales bajo AEA 90364, protecciones Schneider Electric, cableado de baja/media tensión, iluminación LED industrial en altura (plataformas elevadoras), medición certificada de puesta a tierra con telurímetro, bancos de capacitores para corrección de factor de potencia (cos φ) y habilitaciones electromecánicas municipales.
2. **Sistemas de Gas Industrial & PyMEs:** Redes de gas, cañerías, pruebas de hermeticidad, ventilaciones reglamentarias y calderas mediante gasistas matriculados (normativa Camuzzi).
3. **Gestión Hídrica & Plomería:** Redes de agua potable, desagües, cloacas, cisternas, sistemas de bombeo presurizado y riego automatizado.
4. **Neumática & Aire Comprimido:** Compresores, redes de distribución de aire comprimido, válvulas solenoides, infladores automáticos y mantenimiento en talleres y plantas.
5. **Pintura, Revestimientos & Tratamiento de Superficies:** Pintura interior/exterior corporativa, revestimientos texturados, anticorrosivos en estructuras metálicas y pisos epoxis autonivelantes de alto tránsito.
6. **Integridad Estructural & Reparación de Techos:** Diagnóstico y reparación de cubiertas de chapa/losa, filtraciones, membranas, canaletas, viseras y zinguería industrial a medida.
7. **Redes de Datos, Telecomunicaciones & Conectividad:** Cableado estructurado UTP Cat 5e/6, tendido y fusión de fibra óptica monomodo (Fujikura), racks 19", switches, patch panels, UPS, WiFi Mesh corporativo y centrales telefónicas IP.
8. **Seguridad, Videovigilancia (CCTV) & Sistemas de Alarmas / PCI:** Cámaras IP y CCTV con IA (Hikvision, Dahua TiOC), alarmas de intrusión y sistemas inteligentes de detección y alarma contra incendios (centrales Fireclass, sensores fotoeléctricos y barreras infrarrojas).
9. **Automatizaciones & Domótica (Ingeniería de Integración):** Programación a medida sobre servidores locales con Home Assistant y scripts Python: control de iluminación, climatización multi-zona, accesos, gestión de energía y seguridad con operación offline y privacidad total.
10. **Energías Renovables & Generación de Respaldo:** Sistemas solares fotovoltaicos On-Grid, Off-Grid e Híbridos (Ley 27.424) e instalación llave en mano de grupos electrógenos a gas/nafta/diésel con tableros de transferencia automática (ATS/AMF) y estabilizadores trifásicos.
11. **Ingeniería Civil & Arquitectura:** Dirección técnica, estructuras metálicas, naves industriales, refacciones bancarias y locales comerciales llave en mano.
12. **Steel Frame, Wood Frame & Construcción en Seco:** Tabiquería divisoria, oficinas modulares dentro de naves industriales, cielorrasos desmontables y junta tomada con Durlock, Knauf, Barbieri y Superboard.
13. **Herrería de Obra e Industrial & Zinguería General:** Portones automatizados, puertas metálicas a medida, barandas, escaleras, pasarelas, canaletas, ductos y cerramientos.
14. **Abonos Mensuales de Mantenimiento Preventivo:** Planes PyME Start, PyME Pro e Industrial 360 para continuidad operativa de comercios, oficinas y plantas.

## 3. Suite de 19 Calculadoras y Herramientas Técnicas Online Gratuitas (https://n3i.com.ar/herramientas/)
- Auditoría de Factura Eléctrica y Energía Reactiva (EDES / cos φ / banco de capacitores): https://n3i.com.ar/herramientas/#calculadora-factura
- Calculadora de Consumo Eléctrico (Watts, Amperes y protecciones): https://n3i.com.ar/herramientas/#calc-electrica
- Calculadora de Sección de Cables y Caída de Tensión (AEA 90364): https://n3i.com.ar/herramientas/#calc-cable
- Diseñador de Tableros Eléctricos y Riel DIN: https://n3i.com.ar/herramientas/#calc-tableros
- Planilla Totalizadora de Cargas Eléctricas para Planos: https://n3i.com.ar/herramientas/#calc-planilla-totalizadora
- Simulador de Consumo de Gas y Regulador (Camuzzi): https://n3i.com.ar/herramientas/#calc-consumo-gas
- Calculadora de Carga Térmica / Frigorías (Aire Acondicionado): https://n3i.com.ar/herramientas/#calc-frigorias
- Calculadora de Transmitancia Térmica (U-Value): https://n3i.com.ar/herramientas/#calc-uvalue
- Calculadora de Materiales Durlock y Cielorrasos: https://n3i.com.ar/herramientas/#calc-durlock
- Calculadora de Pintura y Rendimiento: https://n3i.com.ar/herramientas/#calc-pintura
- Calculadora de Iluminación y Niveles de Luxes: https://n3i.com.ar/herramientas/#calc-iluminacion
- Calculadora Hídrica (Tanques, Cisternas y Bombas): https://n3i.com.ar/herramientas/#calc-hidrica
- Calculadora de Videovigilancia CCTV (Disco rígido / almacenamiento): https://n3i.com.ar/herramientas/#calc-cctv
- Calculadora de Incendio e Intrusión (PCI / Sensores): https://n3i.com.ar/herramientas/#calc-incendio-intrusion
- Simulador Solar Fotovoltaico y Retorno de Inversión (ROI): https://n3i.com.ar/herramientas/#calc-solar
- Asesor y Planificador de Mantenimiento Preventivo: https://n3i.com.ar/herramientas/#calc-mantenimiento
- Auditoría Express de Riesgo de Planta / Comercio: https://n3i.com.ar/auditoria/
- Evaluaciones Técnicas de Oficios (Electricista, Gas y Plomería, Refrigeración, Redes y Seguridad): https://n3i.com.ar/empleo/

## 4. Clientes Corporativos e Institucionales Destacados
Entre las empresas e instituciones que confiaron en N3i se encuentran: Dietrich SRL (Volkswagen Camiones y Buses / Volkswagen Automóviles), Coca-Cola Andina Argentina, Banco Hipotecario, Banco Comafi, Universidad Nacional del Sur (UNS), Toyota Argentina (Bahía Blanca), Del Sur Exclusivos (Audi), Rodovia SA / Rodo Petrol SA (Axion), Estaciones YPF, Aduana (Zona Franca Coronel Rosales), Waskas SA, Credifin / Speed Business SA, Transporte Sierra SRL, Colegio de Escribanos de Bahía Blanca, Cooperativa Eléctrica de Monte Hermoso, CCU Clínica de Urología y Centro de Ojos Bahía.

## 5. Portfolio Completo de Obras Ejecutadas (${obras.length} Proyectos Reales — https://n3i.com.ar/obras/)
${obrasMarkdown}

## 6. Preguntas Frecuentes (FAQ)
- **¿Quién hace mantenimiento industrial integral en Bahía Blanca?** N3i Engineering & Maintenance ofrece mantenimiento preventivo y correctivo integral para industrias, depósitos, PyMEs y locales comerciales en Bahía Blanca y la región, con profesionales matriculados y abonos mensuales (PyME Start, PyME Pro e Industrial 360).
- **¿Realizan habilitaciones eléctricas municipales y mediciones de puesta a tierra en Bahía Blanca?** Sí. N3i ejecuta renovación de tableros bajo AEA 90364, medición de resistencia de puesta a tierra con telurímetro calibrado y documentación técnica para Certificado de Aptitud Eléctrica ante el Colegio de Técnicos y Electromecánica de la Municipalidad de Bahía Blanca.
- **¿Instalan sistemas contra incendios (PCI) y cámaras de seguridad corporativas?** Sí. N3i diseña e instala centrales de detección de incendios (como Fireclass), sensores de humo fotoeléctricos e infrarrojos, redes Mesh, alarmas Dahua y videovigilancia Hikvision / Dahua TiOC para galpones, plantas industriales, estaciones de servicio y comercios.
- **¿Cómo pedir un presupuesto o auditoría gratuita?** Por WhatsApp al +54 9 291 4168232, correo a n3ibhi@gmail.com o desde https://n3i.com.ar/#contacto y https://n3i.com.ar/auditoria/.
`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf-8');
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf-8');

console.log(`✅ llms.txt (${llmsTxt.length} chars) y llms-full.txt (${llmsFullTxt.length} chars, ${obras.length} obras) generados en public/.`);
