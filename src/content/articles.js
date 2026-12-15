'use strict';
/*
 * Artículos de la sección Recursos. Cada artículo tiene versión es y en (mismo «key» para hreflang).
 * Para añadir uno nuevo, copia un bloque, cambia key, fechas, slugs y textos. El más reciente, primero.
 */
module.exports = [
  {
    key: 'kpis',
    date: '2026-12-15',
    es: {
      slug: 'indicadores-hoteleros-adr-revpar-gop',
      title: 'ADR, RevPAR y GOP: los indicadores que todo propietario hotelero debería revisar cada mes',
      description: 'Qué miden el ADR, la ocupación, el RevPAR, el GOP y el GOPPAR, cómo se calculan y por qué un propietario de hotel, hostal o apartamentos turísticos debería exigirlos cada mes.',
      excerpt: 'Ocupación alta no siempre significa buen negocio. Estos cinco indicadores explican, en una página, si su establecimiento está rindiendo.',
      minutes: 6,
      html: `
<p>Muchos propietarios reciben cada mes un dato de ocupación y una transferencia. Con eso no basta para saber si el establecimiento rinde lo que podría. Una ocupación del 90% puede esconder precios demasiado bajos, y una buena facturación puede quedarse en nada si los costes no se controlan.</p>
<p>Estos son los indicadores que conviene revisar cada mes, sea un hotel, un hostal, un hostel o un edificio de apartamentos turísticos.</p>

<h2>1. Ocupación</h2>
<p>Porcentaje de unidades (habitaciones, camas o apartamentos) vendidas sobre las disponibles en el periodo.</p>
<p class="formula">Ocupación = unidades vendidas ÷ unidades disponibles</p>
<p>Es el indicador más conocido y, por sí solo, el más engañoso: se puede llenar un hotel bajando precios hasta perder dinero.</p>

<h2>2. ADR (tarifa media diaria)</h2>
<p>El ingreso medio por unidad vendida. Indica a qué precio se está vendiendo realmente, después de descuentos y promociones.</p>
<p class="formula">ADR = ingresos de alojamiento ÷ unidades vendidas</p>

<h2>3. RevPAR (ingreso por unidad disponible)</h2>
<p>Combina los dos anteriores y es la referencia para comparar periodos y competidores: premia vender bien, no solo vender mucho.</p>
<p class="formula">RevPAR = ingresos de alojamiento ÷ unidades disponibles = ADR × ocupación</p>
<p>Si la ocupación sube pero el RevPAR baja, se está comprando volumen con precio. Si el RevPAR sube, el establecimiento gana cuota de valor.</p>

<h2>4. GOP (beneficio bruto de explotación)</h2>
<p>Lo que queda de los ingresos totales después de los costes operativos: personal, limpieza, suministros, comisiones de canales, mantenimiento y gastos generales de explotación. Es la medida de si la gestión diaria es eficiente.</p>
<p class="formula">GOP = ingresos totales − costes operativos</p>

<h2>5. GOPPAR (GOP por unidad disponible)</h2>
<p>Permite comparar la rentabilidad operativa entre establecimientos de distinto tamaño y entre meses con distinto número de días.</p>
<p class="formula">GOPPAR = GOP ÷ unidades disponibles</p>

<h2>Qué debería incluir un buen informe mensual</h2>
<ul>
  <li>Los cinco indicadores del mes, comparados con el mismo mes del año anterior y con el presupuesto.</li>
  <li>El reparto de ventas por canal y el coste de cada canal (comisiones incluidas).</li>
  <li>La evolución de la reputación online: nota media, volumen de reseñas y temas recurrentes.</li>
  <li>Las acciones previstas para el mes siguiente y el resultado de las del mes anterior.</li>
</ul>
<p>En SPOTELIER entregamos este informe a todos los propietarios con los que trabajamos. Si quiere saber cómo están sus números, podemos revisarlos juntos en una primera reunión sin compromiso.</p>`
    },
    en: {
      slug: 'hotel-kpis-adr-revpar-gop',
      title: 'ADR, RevPAR and GOP: the KPIs every hotel owner should review each month',
      description: 'What ADR, occupancy, RevPAR, GOP and GOPPAR measure, how they are calculated and why owners of hotels, hostels and tourist apartments should ask for them every month.',
      excerpt: 'High occupancy does not always mean good business. These five indicators show, on a single page, whether your property is performing.',
      minutes: 6,
      html: `
<p>Many owners receive an occupancy figure and a bank transfer every month. That is not enough to know whether the property is performing as it could. 90% occupancy can hide rates that are too low, and strong revenue can vanish if costs are not controlled.</p>
<p>These are the indicators worth reviewing every month, whether you own a hotel, a hostal, a hostel or a tourist apartment building.</p>

<h2>1. Occupancy</h2>
<p>The share of units (rooms, beds or apartments) sold out of those available in the period.</p>
<p class="formula">Occupancy = units sold ÷ units available</p>
<p>It is the best-known indicator and, on its own, the most misleading: you can fill a hotel by cutting prices until you lose money.</p>

<h2>2. ADR (average daily rate)</h2>
<p>Average revenue per unit sold. It shows the price you are really selling at, after discounts and promotions.</p>
<p class="formula">ADR = rooms revenue ÷ units sold</p>

<h2>3. RevPAR (revenue per available unit)</h2>
<p>It combines the previous two and is the benchmark for comparing periods and competitors: it rewards selling well, not just selling a lot.</p>
<p class="formula">RevPAR = rooms revenue ÷ units available = ADR × occupancy</p>

<h2>4. GOP (gross operating profit)</h2>
<p>What remains of total revenue after operating costs: staff, housekeeping, utilities, channel commissions, maintenance and operating overheads. It tells you whether day-to-day management is efficient.</p>
<p class="formula">GOP = total revenue − operating costs</p>

<h2>5. GOPPAR (GOP per available unit)</h2>
<p>It lets you compare operating profitability across properties of different sizes and months of different lengths.</p>
<p class="formula">GOPPAR = GOP ÷ units available</p>

<h2>What a good monthly report should include</h2>
<ul>
  <li>The five indicators for the month, compared with the same month last year and with the budget.</li>
  <li>Sales by channel and the cost of each channel, commissions included.</li>
  <li>Online reputation trends: average score, review volume and recurring topics.</li>
  <li>Next month’s planned actions and the outcome of last month’s.</li>
</ul>
<p>At SPOTELIER every owner we work with receives this report. If you would like to know where your numbers stand, we can review them together in a first meeting with no commitment.</p>`
    }
  },
  {
    key: 'choose',
    date: '2026-12-15',
    es: {
      slug: 'como-elegir-empresa-gestion-hotelera-sevilla',
      title: 'Cómo elegir una empresa de gestión hotelera en Sevilla: 7 criterios',
      description: 'Siete preguntas para comparar empresas de gestión de hoteles, hostales, hostels y apartamentos turísticos en Sevilla antes de firmar un contrato.',
      excerpt: 'Delegar la explotación de un establecimiento es una decisión de años. Siete preguntas para comparar propuestas con criterio.',
      minutes: 5,
      html: `
<p>Delegar la explotación de un hotel, un hostal o un edificio de apartamentos turísticos es una decisión que se nota durante años en la cuenta de resultados. Antes de firmar, conviene comparar las propuestas con las mismas preguntas.</p>

<h2>1. ¿Conoce de verdad el mercado de Sevilla?</h2>
<p>La demanda de Sevilla tiene un calendario propio: Semana Santa, Feria, congresos, el verano, los puentes. Además, cada barrio tiene su cliente y su nivel de precio. Pida ejemplos concretos de cómo ajustaría los precios de su establecimiento en esas fechas.</p>

<h2>2. ¿Cómo se calculan sus honorarios?</h2>
<p>Desconfíe de modelos en los que el gestor gana igual tanto si el establecimiento va bien como si va mal. Una combinación de parte fija y parte variable ligada a resultados alinea los intereses.</p>

<h2>3. ¿Qué informes recibirá y con qué frecuencia?</h2>
<p>Como mínimo, un informe mensual con ocupación, ADR, RevPAR, resultado de explotación, ventas por canal y reputación. Pida un ejemplo real (anonimizado) antes de decidir.</p>

<h2>4. ¿Quién es el dueño de los datos y de las cuentas?</h2>
<p>Las cuentas en plataformas de reserva, la web, la base de datos de clientes y las reseñas deberían quedar a nombre del establecimiento. Si algún día cambia de gestor, no debería empezar de cero.</p>

<h2>5. ¿Cómo gestiona la normativa?</h2>
<p>Registro de viajeros, inscripción en el Registro de Turismo de Andalucía, hojas de reclamaciones, inspecciones, prevención de riesgos y protección de datos. Un error aquí puede costar más que un mal mes.</p>

<h2>6. ¿Cuál es su plan para el personal y los proveedores?</h2>
<p>Pregunte cómo organizará la limpieza, el mantenimiento y la atención al huésped, y qué parte hará con personal propio o subcontratado.</p>

<h2>7. ¿Qué pasa si no funciona?</h2>
<p>Revise la duración del contrato, los objetivos mínimos y las condiciones de salida. Un buen gestor no necesita cláusulas que le blinden: confía en sus resultados.</p>

<p>Si está valorando opciones, podemos hacerle un diagnóstico inicial de su establecimiento y una propuesta por escrito, sin compromiso.</p>`
    },
    en: {
      slug: 'how-to-choose-hotel-management-company-seville',
      title: 'How to choose a hotel management company in Seville: 7 criteria',
      description: 'Seven questions to compare management companies for hotels, hostels and tourist apartments in Seville, Spain, before signing a contract.',
      excerpt: 'Handing over the operation of a property is a decision that lasts years. Seven questions to compare proposals with judgement.',
      minutes: 5,
      html: `
<p>Handing over the operation of a hotel, a hostal or a tourist apartment building is a decision you will feel in your P&amp;L for years. Before signing, compare proposals using the same questions.</p>

<h2>1. Does the company really know the Seville market?</h2>
<p>Seville has its own demand calendar: Holy Week, the April Fair, conferences, summer, long weekends. Each neighbourhood also has its own guest profile and price level. Ask for concrete examples of how they would price your property on those dates.</p>

<h2>2. How are fees calculated?</h2>
<p>Be wary of models where the operator earns the same whether the property does well or badly. A fixed fee plus a performance-based component aligns interests.</p>

<h2>3. Which reports will you receive, and how often?</h2>
<p>At least a monthly report with occupancy, ADR, RevPAR, operating profit, sales by channel and reputation. Ask for a real (anonymised) example.</p>

<h2>4. Who owns the data and the accounts?</h2>
<p>Booking platform accounts, the website, the guest database and reviews should belong to the property. If you ever change operator, you should not start from scratch.</p>

<h2>5. How is compliance handled?</h2>
<p>Guest registration, entry in the Andalusian Tourism Register, complaint forms, inspections, health and safety and data protection. A mistake here can cost more than a bad month.</p>

<h2>6. What is the plan for staff and suppliers?</h2>
<p>Ask how housekeeping, maintenance and guest service will be organised, and what will be done in-house or outsourced.</p>

<h2>7. What if it does not work?</h2>
<p>Check the contract term, minimum targets and exit conditions. A good operator does not need protective clauses: it relies on its results.</p>

<p>If you are weighing options, we can carry out an initial diagnosis of your property and send you a written proposal, with no commitment.</p>`
    }
  }
];
