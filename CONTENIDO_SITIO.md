# CONTENIDO DEL SITIO — Tecnológico de Software
> Extracción completa de todo el texto visible del sitio web.
> Generado el 2026-05-08. Usar como referencia de copywriting.

---

## LAYOUT GLOBAL

### Header / Navegación
<!-- source: components/layout/Header.tsx -->

**Navegación principal (desktop)**
- Oferta educativa *(dropdown)*
- El Tecnológico
- Admisión *(dropdown)*
- Contacto
- IntraTec *(botón outline)*
- Más información *(botón primario)*

**Dropdown — Oferta educativa**
- Oferta educativa *(encabezado)*
- Desarrollo de Software y Negocios Digitales
- Marketing Digital, Comunicación y Diseño

**Dropdown — Admisión**
- Admisión *(encabezado)*
- Admisiones
- Becas y costos

**Menú móvil — secciones**
- Oferta educativa *(label de sección)*
  - Desarrollo de Software y Negocios Digitales
  - Marketing Digital, Comunicación y Diseño
- El Tecnológico
- Admisión *(label de sección)*
  - Admisiones
  - Becas y costos
- Contacto
- IntraTec *(botón outline)*
- Más información *(botón primario)*

**Aria labels**
- Abrir menú

---

### Footer
<!-- source: components/layout/Footer.tsx -->

**Tagline bajo logo**
Formación tecnológica de vanguardia con triple titulación, modelo dual y enfoque bilingüe.

**Columna Menú**
- Nosotros
- Oferta Educativa
- Becas
- Contáctanos

**Columna Oferta Educativa**
- Desarrollo de Software y Negocios Digitales
- Marketing Digital, Comunicación y Diseño

**Columna Contacto**
- Calle 18 #103 x 23 y 25 Col. México, Mérida, México.
- +52 999 286 6905
- +52 999 484 9242
- contacto@tecdesoftware.edu.mx

**Redes sociales (íconos con aria-label)**
- Facebook
- Instagram
- TikTok
- LinkedIn
- X

**Texto decorativo grande**
TECNOLÓGICO DE SOFTWARE

**Barra inferior**
- © 2026 Tecnológico de Software. Todos los derechos reservados.
- Aviso de privacidad
- Aviso de privacidad estudiantil

---

### Menú flotante (Floating Menu)
<!-- source: components/ui/FloatingMenu.tsx -->

**Tooltips de íconos flotantes**
- Contáctanos
- Facebook
- Instagram
- TikTok
- LinkedIn
- X

**Aria label del botón principal**
- Abrir menú de contacto

---

### Tarjeta de información de contacto (componente compartido)
<!-- source: components/ui/ContactInfoCard.tsx -->

**Encabezado**
Habla con nuestro
equipo de asesores

**Párrafo**
Estudia las carreras más demandadas y mejor pagadas en el Tecnológico de Software y haz realidad #ElFuturoQueSueñas.

**Datos de contacto**
| Label | Valor |
|-------|-------|
| Dirección | Calle 18 #103 x 23 y 25 Col. México, Mérida, Yuc. |
| Teléfono | 999 286 6905 |
| WhatsApp | 999 484 9242 |
| Correo | contacto@tecdesoftware.edu.mx |
| Horarios | Lun – Vie de 8:00 am a 6:00pm |

---

## PÁGINA: HOME (/)
<!-- source: app/page.tsx -->

---

### Sección Hero
<!-- source: components/home/Hero.tsx -->

**Chip / badge**
Educación tecnológica de vanguardia

**Encabezado H1**
Tu futuro en tecnología comienza aquí

**Párrafo**
Formación integral con triple titulación, inteligencia artificial transversal, inglés técnico y habilidades de negocio. Prepárate para liderar la transformación digital.

**Botones**
- Inscríbete ahora
- Conoce nuestra oferta

**Alt imagen**
Estudiantes Tecnológico de Software

---

### Sección ¿Por qué elegirnos? (WhyUs)
<!-- source: components/home/WhyUs.tsx -->

**Chip**
Tu carrera diseñada para el futuro

**Encabezado H2**
¿Por qué elegirnos?

**Párrafo**
Nuestro modelo educativo combina lo mejor de la tecnología, los idiomas y los negocios en un programa único.

**Tarjetas del carrusel**

| Título | Descripción |
|--------|-------------|
| Triple titulación | Obtén tres grados académicos a lo largo de tu formación, diseñados para desarrollar tus habilidades en tecnología y negocios digitales, acelerando tu inserción en el mundo profesional. |
| IA Transversal | Aprende a usar Inteligencia Artificial de alto nivel como herramienta clave para resolver problemas, automatizar procesos y mejorar tu desempeño desde el primer día. |
| Inglés para tecnología | Domina el inglés técnico que necesitas para trabajar en equipos internacionales y acceder a documentación y recursos globales. |
| Negocios & innovación Tecnológica | Combina negocio, emprendimiento e innovación tecnológica para crear soluciones, identificar oportunidades y desarrollar proyectos con impacto real en la industria. |
| Habilidades personales de alto desempeño | Fortalece habilidades como comunicación, liderazgo y trabajo en equipo, fundamentales para destacar en entornos profesionales y adaptarte a los retos de la industria. |

**Aria labels de botones de navegación**
- Anterior
- Siguiente

---

### Sección Carreras
<!-- source: components/home/Carreras.tsx -->

**Chip**
Nuestra oferta educativa

**Encabezado H2**
Elige tu camino profesional

**Párrafo**
Dos carreras diseñadas para los perfiles tech más demandados del mercado.

**Tarjeta 1**
- **Título:** Desarrollo de Software y Negocios Digitales
- **Descripción:** Domina los lenguajes y frameworks más demandados del mercado.
- **Duración:** 4 años y 4 meses
- **RVOE:** RVOE 299, 339, 340, 341 y 300
- **Botón:** Más información

**Tarjeta 2**
- **Título:** Marketing Digital, Comunicación y Diseño
- **Descripción:** Marketing basado en datos, automatización e inteligencia artificial.
- **Duración:** 4 años y 4 meses
- **RVOE:** RVOE ESY250004, ESY250005, ESY250006
- **Botón:** Más información

---

### Sección Becas
<!-- source: components/home/Becas.tsx -->

**Chip**
Programa de becas académicas y socioeconómicas

**Encabezado H2**
¡Becas de hasta el 60%!

**Párrafo**
Tenemos un lugar para ti, estudia con nosotros y haz realidad tus sueños.

**Hashtag**
#ElFuturoQueSueñas

**Botón**
Más información sobre las becas

**Alt imagen**
Estudiantes con becas

---

### Sección Quote
<!-- source: components/home/Quote.tsx -->

**Texto**
Haz realidad

**Hashtag animado**
#ElFuturoQueSueñas

---

### Sección Aliados
<!-- source: components/home/Aliados.tsx -->

**Chip**
Aliados estratégicos

**Encabezado H2**
Con el respaldo de gigantes tecnológicos

*Logos de aliados: Blue Ocean, eGob, HayaSoft, Cisco, Accenture, Deloitte, JALTI, Texas, AWS*

---

### Sección Medios
<!-- source: components/home/Medios.tsx -->

**Encabezado H2**
Tecnológico de software en los medios

**Párrafo**
Descubre nuestras últimas apariciones, entrevistas y mucho más...

**Citas por slide (9 slides)**
1. "Educación de vanguardia y oportunidades sin precedentes en la región"
2. "El Tecnológico de Software forma a los ingenieros que México necesita"
3. "Una propuesta educativa que rompe esquemas en el sector tecnológico"
4. "Innovación, idiomas e inteligencia artificial: la fórmula del futuro"
5. "Triple titulación que abre puertas en el mercado tecnológico global"
6. "La institución que prepara líderes tecnológicos para la transformación digital"
7. "Aprender haciendo: el modelo educativo que está cambiando las reglas"
8. "IA transversal en cada materia: así se forma al ingeniero del mañana"
9. "Una generación lista para liderar la revolución tecnológica de Latinoamérica"

**Botón en cada slide**
Ver entrevista

**Aria labels**
- Anterior
- Siguiente

---

### Sección Formulario de Contacto (Home)
<!-- source: components/home/ContactForm.tsx -->

**Chip**
Conviértete en un líder digital

**Encabezado H2**
Solicita información

**Párrafo**
Compártenos tus datos para recibir información detallada sobre costos, fechas de inicio, modelo educativo y formas de pago

**Campos del formulario**
| Label | Tipo | Requerido |
|-------|------|-----------|
| Nombre | texto | Sí |
| Apellidos | texto | Sí |
| Número de teléfono de WhatsApp | teléfono | Sí |
| Email | correo | Sí |
| Programa | selección | Sí |
| ¿Qué año de preparatoria estás cursando? | selección | Sí |

**Opciones del select Programa**
- Selecciona un programa *(opción vacía)*
- Desarrollo de Software y Negocios Digitales
- Marketing Digital, Comunicación y Diseño

**Opciones del select Año de preparatoria**
- Selecciona *(opción vacía)*
- 1er año
- 2do año
- 3er año
- Ya terminé la preparatoria

**Botón de envío**
- Enviar *(estado normal)*
- Enviando... *(estado cargando)*

**Mensajes de estado**
- Éxito: ¡Gracias! Nos pondremos en contacto contigo pronto.
- Error: Ocurrió un error. Por favor intenta de nuevo.

---

## PÁGINA: CARRERA DESARROLLO DE SOFTWARE (/carrera-desarrollo)
<!-- source: app/carrera-desarrollo/page.tsx -->

*Metadata — título SEO:* Desarrollo de Software y Negocios Digitales | Tecnológico de Software

---

### Hero — Desarrollo
<!-- source: components/carrera-desarrollo/HeroDesarrollo.tsx -->

**Chip**
Carrera 3 en 1

**Encabezado H1**
Desarrolla software y trabaja en tecnología antes de egresar

**Párrafo**
Carrera 3 en 1 con formación bilingüe, modelo dual y experiencia profesional para integrarte al sector tecnológico desde etapas tempranas.

**Botones**
- Solicita información
- Descarga el Plan de Estudios

**Alt imagen**
Estudiante desarrollando software

---

### ¿Por qué esta carrera? — Desarrollo
<!-- source: components/carrera-desarrollo/PorQueDesarrollo.tsx -->

**Chip**
Tu carrera diseñada para el futuro

**Encabezado H2**
¿Por qué esta carrera?

**Tarjetas**

| Título | Descripción |
|--------|-------------|
| Estudias y construyes experiencia | Desarrollas proyectos reales desde tu formación y te preparas para el mundo laboral con ventaja sobre modelos tradicionales. |
| Obtienes triple titulación | Avanzas por una ruta clara: TSU, Ingeniería y Especialidad. Cada etapa suma valor real a tu perfil profesional. |
| Te formas para el mercado actual | Aprendes desarrollo de software junto con nube, datos, inteligencia artificial, ciberseguridad y visión de negocio. |

---

### ¿Qué vas a aprender? — Desarrollo
<!-- source: components/carrera-desarrollo/QueAprendes.tsx -->

**Encabezado H2**
¿Qué vas a aprender?

**Párrafo**
Un programa diseñado para el mercado actual, que combina habilidades técnicas con visión de negocio y trabajo en equipo.

**Chips / etiquetas de materias**
- Programación y desarrollo
- Desarrollo web y aplicaciones
- Datos e inteligencia artificial
- Tecnologías en la nube
- Ciberseguridad
- Negocios digitales
- Liderazgo y comunicación

---

### Ruta de Titulación — Desarrollo
<!-- source: components/carrera-desarrollo/RutaTitulacion.tsx -->

**Encabezado H2**
Tu ruta de titulación

**Párrafo**
En 4 años y 4 meses cumplidos completas una trayectoria académica progresiva y estratégica

**Pasos**

| # | Duración | Título | Descripción |
|---|----------|--------|-------------|
| 01 | 2 años | TSU en Desarrollo e Innovación de Software | Primera credencial oficial y base para comenzar e integrarte profesionalmente al mercado tech. |
| 02 | +1 año y 4 meses | Ingeniería en Desarrollo de Software y Negocios Digitales | Fortaleces tu perfil técnico y de negocio para proyectos más complejos y de mayor responsabilidad. |
| 03 | +1 año | Especialidad en Desarrollo de Software en la nube | Te especializas en un área de alta demanda para diferenciarte aún más en el mercado laboral. |

---

### Mercado Laboral — Desarrollo
<!-- source: components/carrera-desarrollo/MercadoLaboral.tsx -->

**Encabezado H2**
¿En qué puedes trabajar?

**Subtítulo 1**
Puestos clave

**Puestos**
- Desarrollador de software
- Desarrollador web
- Desarrollador front-end
- Desarrollador back-end
- Desarrollador full stack
- Business analyst
- Ingeniero DevOps
- Desarrollador de software en la nube

**Subtítulo 2**
Sectores en los que te contratan

**Sectores**
- Empresas de tecnología
- Startups y negocios digitales
- Áreas de innovación y transformación digital
- Empresas de servicios y consultoría tecnológica
- Organizaciones que desarrollan productos o plataformas digitales

---

### Quote — Desarrollo
<!-- source: components/carrera-desarrollo/QuoteDesarrollo.tsx -->

**Línea 1**
Tu futuro no empieza al egresar.

**Línea 2 (gradiente)**
Empieza desde que entras al #TecDeSw

---

### Vida en el Tec — Desarrollo
<!-- source: components/carrera-desarrollo/VidaTec.tsx -->

**Chip**
Comunidad y modelo

**Encabezado H2**
Vida en el Tec de Software

**Párrafo**
Aquí no solo estudias una carrera: te integras a una comunidad enfocada en tecnología, innovación y crecimiento profesional. Aprendes en un entorno bilingüe, con modelo dual y cercanía con empresas aliadas, para que tu formación no se quede en la teoría. Empiezas a construir el perfil profesional que hoy sí necesita la industria.

**Características**

| Título | Descripción |
|--------|-------------|
| Modelo Dual | Combinas estudio con experiencia profesional real |
| Bilingüe | Inglés técnico integrado en tu formación |
| Aliados empresariales | Cisco, AWS, Accenture, Deloitte y más... |

---

### Testimoniales — Desarrollo
<!-- source: components/carrera-desarrollo/Testimoniales.tsx -->

**Chip**
Lo que dicen nuestros estudiantes

**Encabezado H2**
Historias reales del Tec

**Testimonios (fila 1)**

| Nombre | Carrera | Cita |
|--------|---------|------|
| Andrea M. | Desarrollo de Software y Negocios Digitales | "Yo buscaba una carrera donde pudiera aprender en serio y no esperar hasta el final para tener experiencia. Aquí entendí cómo convertir lo que me gusta en una ruta profesional real." |
| Carlos R. | Desarrollo de Software y Negocios Digitales | "Lo que más valoro es que no solo aprendí programación. También entendí cómo funciona la tecnología dentro de los negocios y eso me abrió otra visión de mi futuro." |
| Sofía L. | Marketing Digital, Comunicación y Diseño | "Nunca pensé que iba a entender de datos y automatización tan rápido. El modelo del Tec me hizo ver el marketing desde una perspectiva completamente diferente." |
| Diego T. | Desarrollo de Software y Negocios Digitales | "Desde el primer semestre empecé a trabajar en proyectos reales. Eso marca una diferencia enorme cuando buscas trabajo: ya tienes portfolio antes de egresar." |

**Testimonios (fila 2)**

| Nombre | Carrera | Cita |
|--------|---------|------|
| Valeria G. | Marketing Digital, Comunicación y Diseño | "Lo que me sorprendió fue lo práctico que es todo. No solo teoría: aprendemos herramientas que las empresas realmente usan y eso se nota cuando hablas con reclutadores." |
| Miguel A. | Desarrollo de Software y Negocios Digitales | "El inglés técnico integrado fue clave para mí. Hoy puedo leer documentación, participar en reuniones con clientes internacionales y eso ya me abrió puertas que antes ni consideraba." |
| Fernanda C. | Marketing Digital, Comunicación y Diseño | "Aquí aprendes a usar inteligencia artificial como parte de tu trabajo diario, no como algo del futuro. Eso me dio una ventaja enorme frente a egresados de otras universidades." |
| Rodrigo P. | Desarrollo de Software y Negocios Digitales | "El modelo dual hace que combines clases con práctica profesional real. Cuando llegué a mi primera entrevista, ya tenía experiencia que mostrar y eso hizo toda la diferencia." |

---

### CTA — Desarrollo
<!-- source: components/carrera-desarrollo/CTADesarrollo.tsx -->

**Línea 1**
Haz que tu perfil destaque desde ahora

**Línea 2**
Triple titulación, formación bilingüe y experiencia real en una sola trayectoria

**Botones**
- Quiero inscribirme
- Hablar con un asesor

---

### Ficha Técnica — Desarrollo
<!-- source: components/carrera-desarrollo/FichaTecnica.tsx -->

**Etiqueta sección**
Datos oficiales

**Encabezado H2**
Ficha técnica

**Datos de la ficha**

| Campo | Valor |
|-------|-------|
| Nombre oficial | Desarrollo de Software y Negocios Digitales |
| Ruta académica | TSU → Ingeniería → Especialidad |
| Duración total | 4 años 4 meses |
| Validez oficial | RVOE 299, 339, 340, 341 y 300 |
| Modalidad | Presencial dual · 7:00 a.m. – 2:00 p.m. |
| Idioma | Español + inglés (hasta nivel avanzado) |
| Becas | Académica y socioeconómica (hasta 60%) |
| Contacto | admisiones@tecdesoftware.edu.mx · +52 999 286 6905 |

**Etiqueta sección FAQ**
Preguntas frecuentes

**Encabezado H2**
FAQ

**Preguntas y respuestas**

**P:** ¿Puedo trabajar mientras estudio?
**R:** Sí. El modelo dual está diseñado para que combines formación académica con experiencia profesional desde etapas tempranas.

**P:** ¿Qué necesito para ingresar?
**R:** Bachillerato concluido y disposición para aprender. La institución te orientará sobre la documentación oficial de admisión.

**P:** ¿La titulación tiene validez oficial?
**R:** Sí. Cada nivel cuenta con RVOE (Reconocimiento de Validez Oficial de Estudios) emitido por la SEP.

**P:** ¿Hay modalidad virtual?
**R:** Contáctanos para conocer las opciones de modalidad disponibles en el período vigente.

---

## PÁGINA: CARRERA MARKETING DIGITAL (/carrera-marketing)
<!-- source: app/carrera-marketing/page.tsx -->

*Metadata — título SEO:* Marketing Digital, Comunicación y Diseño | Tecnológico de Software

---

### Hero — Marketing
<!-- source: components/carrera-marketing/HeroMarketing.tsx -->

**Chip**
Carrera 3 en 1

**Encabezado H1**
Aprende marketing digital y crea campañas que generen resultados reales

**Párrafo**
Carrera 3 en 1 con enfoque práctico, modelo dual y formación bilingüe para integrarte al mundo digital desde etapas tempranas.

**Botones**
- Solicita información
- Descarga el Plan de Estudios

**Alt imagen**
Estudiante de marketing digital

---

### ¿Por qué esta carrera? — Marketing
<!-- source: components/carrera-marketing/PorQueMarketing.tsx -->

**Chip**
Tu carrera diseñada para el futuro

**Encabezado H2**
¿Por qué esta carrera?

**Tarjetas**

| Título | Descripción |
|--------|-------------|
| Aprendes haciendo, no solo viendo teoría | Desde el inicio trabajas en proyectos reales de marketing, contenido y campañas digitales. |
| Combinas creatividad + negocio + tecnología | No solo diseñas: entiendes cómo vender, posicionar marcas y generar resultados. |
| Sales con una ruta profesional clara | Te preparas para roles concretos dentro del marketing digital, con experiencia desde tu formación. |

---

### ¿Qué vas a aprender? — Marketing
<!-- source: components/carrera-marketing/QueAprendesMarketing.tsx -->

**Encabezado H2**
¿Qué vas a aprender?

**Párrafo**
Un programa diseñado para el mercado actual, que combina creatividad, estrategia y tecnología para generar resultados medibles.

**Chips / etiquetas de materias**
- Estrategia de marketing digital
- Creación de contenido y campañas
- Publicidad digital (Ads)
- Diseño y comunicación visual
- Analítica y datos
- Negocios digitales
- Habilidades profesionales

---

### Ruta de Titulación — Marketing
<!-- source: components/carrera-marketing/RutaTitulacionMarketing.tsx -->

**Encabezado H2**
Tu ruta de titulación

**Párrafo**
En 4 años y 4 meses cumplidos completas una trayectoria académica progresiva y estratégica

**Pasos**

| # | Duración | Título | Descripción |
|---|----------|--------|-------------|
| 01 | 2 años | TSU en Creación de Contenidos y Campañas Digitales | Empiezas a trabajar en proyectos reales y construyes portafolio. |
| 02 | +1 año y 4 meses | Licenciatura en Marketing Digital, Comunicación y Diseño | Desarrollas visión estratégica y profesional. |
| 03 | +1 año | Especialidad en Pensamiento y Diseño Creativo para Negocios Digitales | Te especializas en creatividad aplicada a negocio. |

---

### Mercado Laboral — Marketing
<!-- source: components/carrera-marketing/MercadoLaboralMarketing.tsx -->

**Encabezado H2**
¿En qué puedes trabajar?

**Subtítulo 1**
Puestos clave

**Puestos**
- Especialista en marketing digital
- Social media manager
- Content creator
- Trafficker digital (Ads)
- Diseñador digital
- Estratega de marketing
- Brand manager
- Consultor en marketing digital

**Subtítulo 2**
Sectores en los que te contratan

**Sectores**
- Agencias de marketing
- Empresas digitales
- Startups
- Equipos de marketing internos
- Proyectos propios o emprendimientos

---

### Quote — Marketing
<!-- source: components/carrera-marketing/QuoteMarketing.tsx -->

**Línea 1**
Esto no es solo creatividad.

**Línea 2 (gradiente)**
Es una carrera para generar resultados reales

---

### Vida en el Tec — Marketing
<!-- source: components/carrera-marketing/VidaTecMarketing.tsx -->

**Chip**
Comunidad y modelo

**Encabezado H2**
Vida en el Tec de Software

**Párrafo**
Aquí no solo aprendes marketing: aprendes a crear, medir y mejorar resultados reales. Trabajas en proyectos, colaboras con otros perfiles y desarrollas habilidades que te permiten integrarte al mundo profesional antes de egresar.

**Características**

| Título | Descripción |
|--------|-------------|
| Modelo Dual | Combinas estudio con experiencia profesional real |
| Bilingüe | Inglés técnico integrado en tu formación |
| Aliados empresariales | Cisco, AWS, Accenture, Deloitte y más... |

---

### Testimonios — Marketing
<!-- source: components/carrera-marketing/TestimoniosMarketing.tsx -->

**Chip**
Lo que dicen nuestros estudiantes

**Encabezado H2**
Historias reales del Tec

**Testimonios (fila 1)**

| Nombre | Carrera | Cita |
|--------|---------|------|
| Mariana G. | Marketing Digital, Comunicación y Diseño | "Antes veía marketing como algo creativo, pero aquí entendí cómo generar resultados reales para una marca." |
| Luis P. | Marketing Digital, Comunicación y Diseño | "Lo que más me gustó es que no solo diseñamos, también aprendimos cómo vender y medir resultados." |
| Sofía L. | Marketing Digital, Comunicación y Diseño | "Nunca pensé que iba a entender de datos y automatización tan rápido. El modelo del Tec me hizo ver el marketing desde una perspectiva completamente diferente." |
| Andrea M. | Desarrollo de Software y Negocios Digitales | "Yo buscaba una carrera donde pudiera aprender en serio y no esperar hasta el final para tener experiencia. Aquí entendí cómo convertir lo que me gusta en una ruta profesional real." |

**Testimonios (fila 2)**

| Nombre | Carrera | Cita |
|--------|---------|------|
| Valeria G. | Marketing Digital, Comunicación y Diseño | "Lo que me sorprendió fue lo práctico que es todo. No solo teoría: aprendemos herramientas que las empresas realmente usan y eso se nota cuando hablas con reclutadores." |
| Fernanda C. | Marketing Digital, Comunicación y Diseño | "Aquí aprendes a usar inteligencia artificial como parte de tu trabajo diario, no como algo del futuro. Eso me dio una ventaja enorme frente a egresados de otras universidades." |
| Carlos R. | Desarrollo de Software y Negocios Digitales | "Lo que más valoro es que no solo aprendí programación. También entendí cómo funciona la tecnología dentro de los negocios y eso me abrió otra visión de mi futuro." |
| Rodrigo P. | Desarrollo de Software y Negocios Digitales | "El modelo dual hace que combines clases con práctica profesional real. Cuando llegué a mi primera entrevista, ya tenía experiencia que mostrar y eso hizo toda la diferencia." |

---

### CTA — Marketing
<!-- source: components/carrera-marketing/CTAMarketing.tsx -->

**Línea 1**
Convierte tu creatividad en una carrera profesional

**Línea 2**
Aprende marketing digital con enfoque real en negocio, estrategia y ejecución

**Botones**
- Quiero inscribirme
- Hablar con un asesor

---

### Ficha Técnica — Marketing
<!-- source: components/carrera-marketing/FichaTecnicaMarketing.tsx -->

**Etiqueta sección**
Datos oficiales

**Encabezado H2**
Ficha técnica

**Datos de la ficha**

| Campo | Valor |
|-------|-------|
| Nombre oficial | Marketing Digital, Comunicación y Diseño |
| Ruta académica | TSU → Licenciatura → Especialidad |
| Duración total | 4 años 4 meses |
| Validez oficial | RVOE ESY250004, ESY250005, ESY250006 |
| Modalidad | Presencial dual · 7:00 a.m. – 2:00 p.m. |
| Idioma | Español + inglés |
| Becas | Académica y socioeconómica (hasta 60%) |
| Contacto | admisiones@tecdesoftware.edu.mx · +52 999 286 6905 |

**Etiqueta sección FAQ**
Preguntas frecuentes

**Encabezado H2**
FAQ

**Preguntas y respuestas**

**P:** ¿Puedo trabajar mientras estudio?
**R:** Sí. El modelo dual está diseñado para que combines formación académica con experiencia profesional desde etapas tempranas.

**P:** ¿Qué necesito para ingresar?
**R:** Bachillerato concluido e interés por creatividad, comunicación y el entorno digital. La institución te orientará sobre la documentación oficial.

**P:** ¿La titulación tiene validez oficial?
**R:** Sí. Cada nivel cuenta con RVOE (Reconocimiento de Validez Oficial de Estudios) emitido por la SEP.

**P:** ¿Necesito saber diseño para entrar?
**R:** No es requisito. La carrera te forma desde cero en diseño, marketing y estrategia digital con un enfoque práctico.

---

## PÁGINA: EL TECNOLÓGICO (/el-tecnologico)
<!-- source: app/el-tecnologico/page.tsx -->

*Metadata — título SEO:* El Tecnológico | Tecnológico de Software

---

### Hero — El Tecnológico
<!-- source: components/el-tecnologico/HeroTec.tsx -->

**Encabezado H1**
Formamos talento en tecnología

**Subtítulo**
Con experiencia real desde el primer día

**Párrafo**
Carreras en desarrollo de software y negocios digitales con modelo dual, formación bilingüe y triple titulación.

**Botones**
- Conoce nuestro modelo
- Da el primer paso

**Alt imagen**
El Tecnológico de Software

---

### ¿Quiénes somos? (Enfoque)
<!-- source: components/el-tecnologico/EnfoqueTec.tsx -->

**Encabezado H2**
¿Quiénes somos?

**Párrafos**
Somos una institución privada de educación superior especializada en innovación, tecnología y negocios digitales que forma profesionales altamente especializados y alineados a las necesidades reales de la industria.

Integramos formación académica, experiencia profesional y desarrollo de habilidades clave con un Modelo Educativo único en su tipo para que nuestros estudiantes puedan integrarse al mundo laboral desde etapas tempranas.

**Alt imagen**
Comunidad Tecnológico de Software

---

### El problema del sector (ProblemaTec)
<!-- source: components/el-tecnologico/ProblemaTec.tsx -->

**Encabezado H2**
Hoy, estudiar una carrera en tecnología no garantiza estar listo para trabajar

**Párrafo**
Estos son los principales problemas a los que se enfrentan los estudiantes

**Tarjetas de problemas**
- Egresados sin experiencia profesional
- Programas desactualizados
- Desconexión con la industria
- Falta de habilidades prácticas y de negocio

---

### Nuestra solución (SolucionTec)
<!-- source: components/el-tecnologico/SolucionTec.tsx -->

**Encabezado H2**
Nuestra solución

**Tarjetas**

| Título | Descripción |
|--------|-------------|
| Modelo dual | Aprendes mientras participas en proyectos reales con empresas. |
| Formación integral | Tecnología + negocios digitales + habilidades profesionales. |
| Enfoque global | Programas bilingües alineados a la industria internacional. |

---

### Quote institucional
<!-- source: components/el-tecnologico/QuoteTec.tsx -->

**Cita (texto completo)**
"Formamos profesionales en tecnología y negocios digitales con experiencia profesional, visión de negocio y habilidades para integrarse al mercado laboral desde etapas tempranas."

---

### Misión, Visión y Valores
<!-- source: components/el-tecnologico/MisionVisionValores.tsx -->

**Encabezado misión**
Nuestra misión

**Texto de misión**
Formar profesionales en tecnología y negocios digitales con visión global, experiencia práctica y desarrollo integral.

**Encabezado visión**
Nuestra visión

**Texto de visión**
Ser referente en educación tecnológica por nuestra vinculación con la industria y la formación de talento que impacta el desarrollo económico y social.

**Encabezado valores**
Nuestros valores

**Valores (rotativos)**

| Valor | Hashtag |
|-------|---------|
| Colaboración | #SomosUno |
| Confianza | #CreoEnTi |
| Compromiso | #ElCómoSí |
| Integridad | #LoQueEsEs |
| Idealismo | #ElQueCreeCrea |
| Lealtad | #SomosTecDeSoftware |
| Resiliencia | #SiempreNosLevantamos |
| Pasión | #ConTodasNuestrasFuerzas |
| Comunicación con respeto | #LoCortésNoQuitaLoValiente |
| Liderazgo | #SomosGanadores |
| Alto desempeño | #HagámosloExtraordinario |
| Equilibrio | #HayTiempoParaTodo |

---

> **Nota:** El componente `MisionVision.tsx` también existe pero no es usado en la página actual de producción (la página usa `MisionVisionValores.tsx`). Se incluye su texto como referencia:

<!-- source: components/el-tecnologico/MisionVision.tsx (componente no activo en prod) -->

**Misión (texto largo)**
Transformar el futuro de las personas a través de la formación integral de profesionales bilingües, especializados y certificados en las carreras más demandadas y mejor pagadas. Bajo un modelo teórico–práctico orientado a la innovación, negocios, emprendimiento y desarrollo de habilidades sociales e intrapersonales, que les permitirá desarrollar todo su potencial y tener éxito tanto en su vida profesional como personal.

**Visión (texto largo)**
Ser una comunidad intelectual reconocida como el referente en educación superior especializada en innovación, tecnología y negocios digitales. Por nuestra contribución al desarrollo del talento tecnológico en la sociedad, comprometida con una cultura de innovación, emprendimiento y crecimiento sostenible. Así como formadora de profesionales líderes capaces de transformar su entorno económico-social y que contribuyan a la regeneración del tejido social dentro de nuestra sociedad.

---

### Equipo
<!-- source: components/el-tecnologico/EquipoTec.tsx -->

**Encabezado H2**
Profesionales que guían tu futuro

**Chip equipo administrativo**
Equipo administrativo

**Equipo administrativo**

| Nombre | Cargo |
|--------|-------|
| Dr. Eduardo Espadas | Director General |
| Dr. Paulina Carrillo | Dirección Académica |
| Ing. Laura Flores | Dirección Administrativa |
| Lic. Viviana Jiménez | Jefa Depto. Control Escolar |

**Chip equipo docente**
Equipo docente

**Equipo docente**

| Nombre | Materia |
|--------|---------|
| Dr. Julio Magaña | Probabilidad y Estadística |
| Mtro. Martínez Fernando | Arquitectura de Software |
| Lic. Didier Gamboa | Bases de Datos |
| Mtra. Yuly Denis | Ética Profesional y Tutora |

---

### Formulario de contacto — El Tecnológico
<!-- source: components/el-tecnologico/FormTec.tsx -->

**Chip**
Conviértete en un líder digital

**Encabezado H2**
Solicita información

**Párrafo**
Compártenos tus datos para recibir información detallada sobre costos, fechas de inicio, modelo educativo y formas de pago.

**Campos del formulario**
| Label | Tipo | Requerido |
|-------|------|-----------|
| Nombre | texto | Sí |
| Apellidos | texto | Sí |
| Número de WhatsApp | teléfono | Sí |
| Email | correo | Sí |
| Programa | selección | Sí |
| Escuela de procedencia | texto | Sí |
| Déjanos un mensaje | textarea | No |

**Opciones del select Programa**
- Selecciona un programa *(opción vacía)*
- Desarrollo de Software y Negocios Digitales
- Marketing Digital, Comunicación y Diseño

**Botón**
Enviar

---

## PÁGINA: ADMISIONES (/admisiones)
<!-- source: app/admisiones/page.tsx -->

*Metadata — título SEO:* Admisiones | Tecnológico de Software

---

### Hero — Admisiones
<!-- source: components/admisiones/HeroAdmisiones.tsx -->

**Chip**
Proceso de admisión

**Encabezado H1**
¡Asegura tu lugar en el Tecnológico de Software!

**Párrafo**
Debido a nuestro Modelo Educativo Innovador y Disruptivo, único en su tipo en México, nuestro cupo es limitado. Inscríbete ahora y aparta tu lugar.

**Botones**
- Solicita información
- Ver proceso de admisión

**Alt imagen**
Admisiones Tecnológico de Software

---

### Proceso de Admisión
<!-- source: components/admisiones/ProcesoAdmision.tsx -->

**Chip**
Proceso de admisión

**Encabezado H2**
Tu camino para ingresar al TecDeSw

**Párrafo**
Sigue estos 5 pasos para asegurar tu lugar en nuestra comunidad.

**Etapas del proceso (acordeón)**

---

**ETAPA 1 — Asegura tu lugar**
- *Resumen:* Inscríbete ahora y aparta tu lugar en el Tecnológico de Software.
- *Detalle:* Debido a nuestro Modelo Educativo Innovador y Disruptivo, único en su tipo en México, nuestro cupo es limitado. **Inscríbete ahora y aparta tu lugar.**

---

**ETAPA 2 — Regístrate al Examen de Diagnóstico**
- *Resumen:* Del 6 de enero al 25 de mayo. No se requiere puntaje mínimo.
- *Detalle:*
  - **¡No se requiere puntaje mínimo!** Su propósito es realizar un diagnóstico de los conocimientos en matemáticas e informática de los aspirantes.
  - **Periodo de registro:** Del 6 de enero al 25 de mayo.
  - **Documentación requerida:**
    1. Comprobante de depósito de derecho al examen de diagnóstico y proceso de matriculación por **$700.00 MXN**. Banco BANORTE, cuenta 1201021719, Clabe 072 910 012010217193 a nombre de CAPACITI SCP. (PDF, máx. 1MB)
    2. Certificado de estudios completos de bachillerato, o constancia de estudios con fotografía, firmada y sellada, con promedio general. (PDF, máx. 1MB)
    3. Fotografía a color con fondo blanco, acabado mate. Reciente, solo rostro de frente, cabeza descubierta, sin accesorios. Formato JPEG, 480×640 px, máx. 200 KB.
  - Recibirás la validación de documentos vía correo electrónico en un máximo de 3 días hábiles. Después de la validación, deberás ingresar al sistema para llenar el cuestionario socioeconómico y generar tu Ficha de Registro y Pase de acceso al examen.

---

**ETAPA 3 — Presenta el Examen de Diagnóstico**
- *Resumen:* Sábado 30 de mayo. Registrados del 6 de enero al 25 de mayo.
- *Detalle:*
  - Deberás presentar el examen en la fecha que corresponde al periodo de registro seleccionado en la Etapa 2.
  - **Fecha:** Sábado 30 de mayo (registrados del 6 de enero al 25 de mayo).
  - **Documentos que deberás llevar el día del examen:**
    - Ficha de registro (generada por el sistema)
    - Recibo de pago de derecho a examen de diagnóstico y proceso de matriculación
    - Pase al examen de diagnóstico (generado por el sistema)
    - Identificación oficial con fotografía: INE/IFE, Cartilla Militar, Pasaporte o credencial escolar
    - Lápiz del número 2 o 2½, borrador blanco y sacapuntas

---

**ETAPA 4 — Proceso de matriculación**
- *Resumen:* Nuestro Departamento de Admisiones te guiará para finalizar el proceso de ingreso.
- *Detalle:*
  - Nuestro Departamento de Admisiones y Control Escolar está listo para guiarte para finalizar el proceso de ingreso y te conviertas en estudiante del Tecnológico de Software.
  - **Documentación requerida (original y 2 copias):**
    - Certificado completo de bachillerato con legalización de firmas (o constancia si está en trámite)
    - Comprobante de depósito de inscripción anual — Banco BANORTE, cuenta 1201021719, Clabe 072 910 012010217193 a nombre de CAPACITI SCP
    - Comprobante de depósito por concepto de Seguro, pago anual de **$400.00 MXN**
    - Acta de nacimiento
    - CURP (descarga en consultas.curp.gob.mx)
    - Ficha de registro (generada por el sistema)
    - Copia de identificación oficial (INE/IFE, Pasaporte o Cartilla de Servicio Militar)
    - Formato de código de ética firmado
    - Formato de autorización para uso de imagen personal
  - *Nota: En caso de cancelación, la cuota pagada por inscripción es devolutiva: íntegra si se cancela con 2 meses de anticipación; menos el 30% por gastos administrativos si se cancela después.*

---

**ETAPA 5 — ¡Ya eres parte del Tecnológico de Software!**
- *Resumen:* Iniciamos ciclo escolar el 2 de septiembre 2024.
- *Detalle:*
  - ¡Felicidades! Ya eres parte del Tecnológico de Software.
  - Iniciamos ciclo escolar el **2 de septiembre 2024**.
  - Dudas sobre el proceso de admisión al correo: admisiones@tecdesoftware.edu.mx

---

### CTA Becas — Admisiones
<!-- source: components/admisiones/BecasCTAAdmisiones.tsx -->

**Chip**
Programa de Becas

**Encabezado H2**
PROGRAMA DE BECAS ACADÉMICAS Y SOCIOECONÓMICAS

**Párrafo**
¡Sé parte de la comunidad del **#TecDeSoftware**! Aprovecha nuestras becas Académicas y Socioeconómicas y da un gran paso hacia tu futuro. ¡Aplica ahora y asegura tu camino hacia el éxito!

**Botón**
Conoce nuestro programa de becas

---

### Formulario de contacto — Admisiones
<!-- source: components/admisiones/ContactoCTAAdmisiones.tsx -->

**Encabezado H2**
¡Estamos aquí para responder a todas tus preguntas!

**Párrafo**
Compártenos tus datos y a la brevedad uno de nuestros asesores educativos se pondrá en contacto contigo.

**Campos del formulario**
*(Idénticos al formulario de contacto estándar — ver sección Home > ContactForm)*

| Label | Placeholder |
|-------|-------------|
| Nombre | Juan |
| Apellido | García |
| WhatsApp | 999 000 0000 |
| Email | juan@email.com |
| Programa de interés | Selecciona un programa |
| ¿Qué año de preparatoria estás cursando? | Selecciona |

**Botones**
- Enviar solicitud *(estado normal)*
- Enviando... *(estado cargando)*

**Mensajes de estado**
- Éxito: ¡Mensaje recibido!
- Éxito (subtexto): Gracias por contactarnos. Uno de nuestros asesores se comunicará contigo pronto.
- Botón recuperación: Enviar otro mensaje
- Error: Ocurrió un error. Por favor intenta de nuevo.

**Texto legal bajo formulario**
Al enviar este formulario aceptas nuestro aviso de privacidad.

---

## PÁGINA: BECAS Y COSTOS (/becas)
<!-- source: app/becas/page.tsx -->

*Metadata — título SEO:* Becas y Costos | Tecnológico de Software

---

### Hero — Becas
<!-- source: components/becas/HeroBecas.tsx -->

**Chip**
Programa de Becas

**Encabezado H1**
Mereces el futuro que sueñas

**Párrafo**
Conoce nuestro programa de becas Académicas y Socioeconómicas y da el primer paso hacia tu carrera profesional.

**Botones (desktop)**
- ¡Aplica ahora para una beca!
- Ver costos 2025

**Botones (móvil)**
- ¡Aplica ahora!
- Ver costos 2025

**Alt imagen**
Becas y Costos Tecnológico de Software

---

### Tipos de Becas
<!-- source: components/becas/TiposBecas.tsx -->

**Chip**
¡NO PIERDAS TU LUGAR!

**Encabezado H2**
Becas que te permiten dar continuidad a tus estudios

**Párrafo intro**
Sabemos que las condiciones del entorno económico actual ejercen una presión significativa sobre la sociedad, limitando el acceso o la continuidad de estudios de nivel superior. Por ello, brindamos la oportunidad de estudiar las carreras más demandadas y mejor pagadas, otorgando becas para el financiamiento de tu carrera.

**Beca Académica**
- *Label:* Beca
- *Título:* Académica
- *Descripción:* Los alumnos de nuevo ingreso pueden solicitar esta beca si el promedio general de su último nivel de estudios es de 8.0 (o su equivalente). Para mantener esta beca deberán tener un promedio mínimo cuatrimestral de 8.0, ser estudiantes ejemplares y fungir como embajadores del Tecnológico de Software.
- *Requisito:* Promedio mínimo de 8.0 en tu último nivel de estudios.

**Beca Socioeconómica**
- *Label:* Beca
- *Título:* Socioeconómica
- *Descripción:* Esta beca está disponible para quienes comprueben estar en una condición socioeconómica adversa que les limite o impida cursar sus estudios de educación superior. Para mantener esta beca deberán tener un promedio mínimo cuatrimestral de 8.0, ser estudiantes ejemplares y fungir como embajadores del Tecnológico de Software.
- *Requisito:* Comprueba condición socioeconómica adversa.

**Sección condiciones**

**Encabezado H3**
Condiciones para solicitar una beca

**Lista de condiciones**
1. Contar con el proceso de admisión completo y tener el dictamen de ingreso al ciclo escolar respectivo.
2. Las becas mencionadas son exclusivas para estudiantes de nuevo ingreso.
3. El porcentaje de beca lo determinará el comité respectivo, considerando diferentes elementos según la beca correspondiente.
4. El porcentaje asignado y el número de becas brindadas dependerá de la disponibilidad presupuestaria del fondo de becas del Tecnológico de Software.

---

### Proceso de Solicitud de Beca
<!-- source: components/becas/ProcesoBeca.tsx -->

**Chip**
Proceso de solicitud

**Encabezado H2**
¿Cómo solicitar una beca?

**Pasos del proceso (acordeón)**

**01 — Pago de inscripción**
- *Resumen:* Completa el pago de inscripción y solicita el formato de beca.
- *Detalle:* Una vez que hayas realizado el pago de tu inscripción, asegúrate de completar la solicitud de beca con nuestro departamento de Control Escolar.

**02 — Entrega de documentación**
- *Resumen:* Entrega tu solicitud junto con todos los documentos requeridos.
- *Detalle:* Entrega la solicitud de beca junto con la documentación necesaria en el Tecnológico de Software. Revisa las especificaciones de la documentación aquí. *(enlace)*

**03 — Evaluación del Comité**
- *Resumen:* El Comité evalúa tu solicitud en un plazo de 5 días hábiles.
- *Detalle:* Los resultados a las solicitudes se darán a conocer **5 días hábiles** después de cada sesión del Comité, según la fecha en que entregaste la solicitud completa.

**04 — ¡Inicia con tu beca!**
- *Resumen:* Recibe el resultado y comienza tu ciclo escolar con apoyo económico.
- *Detalle:* ¡Inicia tu ciclo escolar con una beca! Aprovecha la oportunidad de estudiar las Carreras más demandadas y mejor pagadas en el Tecnológico de Software.

---

**Modal — Documentación para solicitud de Beca**

**Encabezado**
Documentación para solicitud de Beca

**Beca Académica**

**Título:** En caso de aplicar a Beca Académica:

- *Certificado de estudios:*
  - Certificado completo de estudios de bachillerato/licenciatura según sea el caso (para nuevo ingreso).
  - Certificado parcial de estudios del cuatrimestre anterior cursado del Tecnológico de Software (alumnos regulares del TSW).
- *En caso de no haber concluido aún los estudios:*
  - Constancia de estudios de bachillerato/licenciatura según sea el caso, con el promedio general acumulado (para nuevo ingreso).
- Comprobante de domicilio (recibo de luz o agua no mayor a tres meses).
- Copia de identificación oficial vigente con fotografía.

**Beca Socioeconómica**

**Título:** En caso de aplicar a Beca Socioeconómica:

- Comprobante de domicilio (recibo de luz o agua no mayor a tres meses).
- Copia de identificación oficial vigente con fotografía.
- *Comprobante de ingresos de todos los que aportan al ingreso familiar, considerando:*
  - Últimos tres recibos de nómina o;
  - Constancia laboral de ingresos mensuales membretada, firmada y sellada por la empresa.
  - Para el caso de trabajadores por cuenta propia, entregar un escrito libre, mínimo con los siguientes datos: fecha, nombre completo, parentesco con el solicitante de la beca, dirección, teléfono, correo personal, actividad, lugar donde realiza el trabajo e ingreso mensual aproximado, el escrito deberá firmarse bajo protesta de decir verdad.

**Aria label del botón cerrar**
Cerrar

---

### Formulario de contacto — Becas
<!-- source: components/becas/ContactoCTABecas.tsx -->

**Encabezado H2**
¡Solicita una beca ahora!

**Párrafo**
Completa el formulario y a la brevedad uno de nuestros asesores educativos se pondrá en contacto contigo.

**Campos, botones y mensajes de estado**
*(Idénticos al formulario estándar de admisiones — ver sección Admisiones > ContactoCTAAdmisiones)*

---

## PÁGINA: CONTACTO (/contacto)
<!-- source: app/contacto/page.tsx -->

*(El lado izquierdo usa ContactInfoCard — ver Layout Global > Tarjeta de información de contacto)*

---

### Formulario de contacto — Página Contacto

**Chip**
Conviértete en un líder digital

**Encabezado H2**
Solicita información

**Párrafo**
Compártenos tus datos y a la brevedad uno de nuestros asesores educativos se pondrá en contacto contigo.

**Campos del formulario**
| Label | Placeholder | Tipo | Requerido |
|-------|-------------|------|-----------|
| Nombre | Juan | texto | Sí |
| Apellido | García | texto | Sí |
| WhatsApp | 999 000 0000 | teléfono | Sí |
| Email | juan@email.com | correo | Sí |
| Programa de interés | Selecciona un programa | selección | Sí |
| ¿Qué año de preparatoria estás cursando? | Selecciona | selección | Sí |

**Opciones select Programa**
- Selecciona un programa *(vacío)*
- Desarrollo de Software y Negocios Digitales
- Marketing Digital, Comunicación y Diseño

**Opciones select Año de preparatoria**
- Selecciona *(vacío)*
- 1er año
- 2do año
- 3er año
- Ya terminé la preparatoria

**Botón de envío**
- Enviar solicitud *(normal)*
- Enviando... *(cargando)*

**Estado de éxito**
- Encabezado: ¡Mensaje recibido!
- Párrafo: Gracias por contactarnos. Uno de nuestros asesores se comunicará contigo pronto.
- Botón: Enviar otro mensaje

**Estado de error**
Ocurrió un error. Por favor intenta de nuevo.

**Texto legal bajo formulario**
Al enviar este formulario aceptas nuestro aviso de privacidad.

---

## PÁGINA: AVISO DE PRIVACIDAD (/aviso-de-privacidad)
<!-- source: app/aviso-de-privacidad/page.tsx -->

*Metadata — título:* Aviso de Privacidad | Tecnológico de Software

---

**Encabezado H1**
Aviso de Privacidad Integral

**Subtítulo**
Instituto Tecnológico de Software

---

**I. De la identidad y domicilio del responsable.**

CAPACITI S.C.P., comercialmente conocida como "INSTITUTO TECNOLÓGICO DE SOFTWARE" (el "Responsable" y/o "Instituto tecnológico de software"), será el encargado de tratar los datos personales que usted (el "Titular") nos proporcione. Para los efectos señalados en el presente Aviso de Privacidad, el Responsable señala como su domicilio el ubicado en la calle 18 número 103 planta baja entre calles 23 y 25 de la colonia México, de la ciudad de Mérida, Yucatán. C.P. 97125

---

**II. De los datos personales que serán sometidos a tratamiento.**

Los datos personales que el Titular proporcione a través del llenado y remisión física o electrónica, redes sociales, llamadas telefónicas, chat y/o cualquier otro medio, y que serán sometidos a tratamiento son: (i) nombre(s), apellido paterno y apellido materno; (ii) domicilio; (iii) correo electrónico; (iv) número de teléfono, celular y/o fax; (v) fotografía; (vi) información sobre grados académicos (vii) lo relativo a historial académico y laboral (empleos anteriores); (viii) y datos relativos a interés en puestos de trabajo; (ix) aptitudes y capacidades; y (x) pretensiones laborales (incluyendo sueldo) (los "Datos").

---

**III. De los datos personales sensibles.**

El Responsable no solicitará en forma alguna, y el Titular no proporcionará en ningún momento al Responsable, "datos personales sensibles", es decir, aquellos datos personales íntimos o cuya utilización indebida pueda dar origen a discriminación o conlleve un riesgo grave para el Titular. El Titular se obliga a no proporcionar al Responsable ninguna información relativa a su origen racial o étnico, creencias religiosas, filosóficas y/o morales, afiliación sindical, opiniones políticas y/o preferencia sexual. En caso de que el Titular proporcione datos sensibles a través de documentos entregados físicamente o vía correo electrónico, acepta y consiente que los mismos sean tratados conforme a los términos y condiciones del sitio web y a su Aviso de Privacidad, siendo obligación del Titular no proporcionar este tipo de datos a terceros.

---

**IV. Del uso a sus datos.**

Sus Datos serán tratados para las siguientes finalidades:

*Primarias.-*
- Para la cotización, seguimiento, actualización y confirmación en cuanto a productos y servicios por contratarse o ya contratadas.
- Para afiliar, bajo alguna de las diversas categorías, a los interesados en formalizar relaciones de negocios o educativas con Instituto tecnológico de software.
- Para evaluación y ponderación de selección de personal, así como para la formalización de contratación de servicios profesionales o laborales que requiera Instituto tecnológico de software, incluyendo: (i) Procesos de contratación laboral o de prestación de servicios; (ii) Entrega de referencias en caso de que otra persona o empresa solicite informes sobre posibles candidatos a un puesto, trabajo, cargo o comisión.
- Para el registro y atención de interesados en recibir información.
- Para el cumplimiento de cualquier obligación jurídica derivada de las relaciones entre el titular y Instituto tecnológico de software.

*Mercadotécnicas.-*
- Para el envío de promociones, ofertas y propaganda de Instituto Tecnológico de Software así como el ofrecimiento de nuevos productos y servicios mediante correo electrónico, WhatsApp y llamadas telefónicas.

*Accesorias.-*
- Para la evaluación de la calidad del servicio brindado; realizar estudios internos de calidad y de procesos.

---

**V. Del tratamiento de los datos y su negativa.**

Para poder cumplir con las finalidades de este Aviso de Privacidad, así como para poder tratar los Datos, es posible que el Responsable entregue todo o parte de los Datos a terceras personas, las que podrán ser físicas o morales, empresas filiales o subsidiarias, incluyendo proveedores de bienes o servicios de outsourcing laboral, que requieran conocer esta información, incluyendo servidores de almacenamiento de información, quienes quedarán obligados, por contrato, a mantener la confidencialidad de los Datos y conforme a este Aviso de Privacidad. Los terceros receptores, podrán ser, de forma enunciativa, más no limitativa, empresas industriales, comerciales y/o de servicios.

El Responsable se compromete a contar con las medidas legales y de seguridad suficientes y necesarias para garantizar que sus Datos permanezcan confidenciales y seguros.

El Titular no deberá añadir datos personales no requeridos o diferentes a aquellos solicitados por el Responsable en los campos designados para ello, ya que cualquier conducta contraria no garantiza la confidencialidad de dicha información.

A efecto de que el Titular pueda manifestar su negativa o revocar el consentimiento para el tratamiento de sus datos personales, deberá dirigirse al Responsable por medio del procedimiento establecido para el ejercicio de los Derechos ARCO (cuyo término se define más adelante), señalado en la Sección VI del presente Aviso de Privacidad.

---

**VI. Del ejercicio de los Derechos ARCO.**

El Titular tendrá derecho para solicitar al Responsable en cualquier momento el acceso, rectificación, cancelación u oposición respecto de sus Datos (los "Derechos ARCO"), para lo cual deberá enviar una solicitud al Responsable, a la siguiente dirección: Calle 18 número 103 entre calles 23 y 25, de la colonia México, Mérida, Yucatán, C.P. 97125, o al correo electrónico: contacto@tecdesoftware.edu.mx

La solicitud para ejercer los Derechos ARCO, o para revocar el consentimiento al tratamiento de los datos personales, deberá contener y estar acompañada de lo siguiente: (i) el nombre, apellido paterno y materno del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; (iv) la descripción clara y precisa de los Datos respecto de los que se busca ejercer alguno de los derechos antes mencionados; y (v) cualquier otro elemento o documento que facilite la localización de los Datos del Titular.

Una vez que el Responsable reciba el escrito del Titular referente al ejercicio de sus Derechos ARCO, el Responsable dentro de los 15 días hábiles tendrá que analizar, atender y enviar al Titular la respuesta correspondiente. El medio del envío de la respuesta podrá ser por la forma que indique el Titular o utilizando el mismo medio por el cual el Titular le hizo llegar el correspondiente escrito al Responsable.

---

**VII. De los mecanismos de comunicación.**

Cualquier comunicación que el Titular dirija al Responsable relacionada al presente Aviso de Privacidad, deberá realizarse a las direcciones proporcionadas para el ejercicio de los Derechos ARCO, mencionando de manera clara y precisa: (i) el nombre, apellido paterno y materno del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; y (iv) la descripción clara y precisa del objeto de su comunicación.

De la misma manera, el Responsable atenderá y responderá cualquier comunicación que le sea dirigida dentro de los 7 días hábiles al haber recibido dicho escrito, ya sea en la en la misma forma en el que le hicieron llegar la comunicación o en la forma en que hubiesen indicado.

---

**VIII. De las modificaciones al Aviso de Privacidad.**

El Responsable podrá modificar el presente Aviso de Privacidad tantas veces como considere necesario, tanto para guardar congruencia con los ordenamientos legales aplicables, a petición de las autoridades competentes y/o a nuestra propia conveniencia. En tanto el Responsable no modifique su identidad, se requieran del Titular más datos de los aquí mencionados, se modifique el fin del presente Aviso de Privacidad y/o cambien las condiciones de transferencia, el Titular está de acuerdo y conforme en que la forma de notificar cualquier cambio a este Aviso de Privacidad, será a través de la publicación correspondiente en la página de Internet https://tecdesoftware.edu.mx/aviso-de-privacidad/

Es obligación del Titular visitar periódicamente dicho sitio a fin de verificar la versión más actual del Aviso de Privacidad. Para los casos en que el consentimiento del Titular sea necesario por los cambios realizados al presente Aviso de Privacidad, el Responsable le hará llegar el aviso correspondiente a cualquiera de los medios de contacto que el Titular nos haya brindado; se entenderá que el Titular acepta dicho Aviso hasta que no recibamos cualquier comunicación en sentido contrario.

---

**IX. De la aceptación de los términos.**

Instituto Tecnológico de Software tratará su información y datos personales como confidenciales y mantendrá medidas preventivas dirigidas a protegerla contra pérdida, mal uso, acceso no autorizado, alteración o destrucción, no la divulgará para otro propósito que no sea el establecido en el presente Aviso de Privacidad, salvo que exista autorización expresa del titular para otro fin. Su información será tratada como confidencial y será administrada durante el tiempo necesario para lograr los fines mencionados en el presente Aviso de Privacidad, el cual podrá actualizarse para reflejar los cambios en nuestras prácticas para recabar información.

Al aceptar este Aviso de Privacidad y dar de alta sus datos personales sensibles, Usted reconoce que entiende y acepta la recopilación y transmisión de su información y datos personales por parte de Instituto Tecnológico de Software según se señala en el presente Aviso de Privacidad, en cumplimiento a lo dispuesto en la Ley Federal de Protección de Datos Personales en Posesión de Particulares.

La oposición a la aceptación del presente Aviso de Privacidad traerá como consecuencia la imposibilidad para finalizar el proceso de reclutamiento y selección del puesto solicitado.

---

**X. Autoridad.**

Si considera que han sido vulnerados sus derechos respecto de la protección de datos personales, tiene el derecho de acudir ante la autoridad competente.

---

**Última modificación:** 11 de Junio del 2025.

---

## PÁGINA: AVISO DE PRIVACIDAD ESTUDIANTIL (/aviso-de-privacidad-estudiantil)
<!-- source: app/aviso-de-privacidad-estudiantil/page.tsx -->

*Metadata — título:* Aviso de Privacidad Estudiantil | Tecnológico de Software

---

**Encabezado H1**
Aviso de Privacidad Integral

**Subtítulo**
Estudiantes del Instituto Tecnológico de Software

---

**I. Identidad y domicilio del responsable.**

CAPACITI S.C.P., comercialmente conocida como "INSTITUTO TECNOLÓGICO DE SOFTWARE" ("La Institución"), con domicilio en la calle 18 número 103 planta baja entre calles 23 y 25 de la colonia México, de la ciudad de Mérida, Yucatán, México C.P. 97125, es responsable del tratamiento de los datos personales que usted (el "Titular") nos proporcione, los cuales serán protegidos conforme a lo dispuesto por la Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados, y demás normatividad que resulte aplicable.

---

**II. Datos personales y datos personales sensibles.**

Para las finalidades posteriormente señaladas, se recaban los datos personales que el Titular proporciona a través del llenado y remisión física, medios electrónicos, redes sociales, llamadas telefónicas, chat y/o cualquier otro medio, y que serán sometidos a tratamiento son: (i) Datos de identificación tales como nombre completo, domicilio, CURP, lugar de nacimiento, rubrica y/o firma, sexo, biométricos; (ii) correo electrónico; (iii) número de teléfono fijo y/o celular; (iv) uso de imagen; (v) información académica (vi) en ocasiones la institución podrá solicitar datos sensibles tales como datos de salud, lengua indígena que habla, origen racial o étnico. (los "Datos").

La información proporcionada también se utilizará para fines estadísticos y se presentará disociada del titular de los datos personales, por lo que no será posible identificarlo.

---

**III. Finalidades del tratamiento de sus datos.**

*Primarias*
- Para crear un expediente de estudiante y asignarle una matrícula;
- Para la elaboración de diversos documentos académicos durante la estancia en la institución
- Para la elaboración de los recibos de pago de los diferentes servicios ofrecidos en esta Institución;
- Para evaluarle e informarle del desempeño académico;
- Para otorgarle becas en caso de cumplir con los requisitos establecidos;
- Para enviarle información sobre asuntos escolares, administrativos y financieros,
- Para tramitar el alta del Seguro Estudiantil Privado
- Para participar en programas de vinculación con instituciones públicas o privadas
- Para identificarle en la aplicación de exámenes,
- Para la asignación y/o selección de Servicio Social, prácticas profesionales y proyectos Dual en empresas
- Para la administración del acceso electrónico a los sistemas e infraestructuras tecnológicas del Instituto,
- Elaboración y registro de los documentos que acrediten sus estudios en este Instituto y ante las autoridades estatales y federales
- Para contactar a sus familiares o terceros en caso de emergencia,
- Para realizar reportes estadísticos trimestrales, cuatrimestrales y anuales, y
- Para realizar reportes financieros

*Secundarias*
- Para elaborar un perfil para la bolsa de trabajo
- Para envío de información con fines de mercadotecnia
- Para comunicarle sobre cursos, diplomados y eventos.
- Para aplicación de encuestas

---

**IV. Transferencia de datos personales y su negativa.**

Para poder cumplir con las finalidades de este Aviso de Privacidad, así como para poder tratar los Datos, es posible que La Institución, entregue todo o parte de los Datos a terceras personas, las que podrán ser físicas o morales, empresas filiales o subsidiarias, entidades gubernamentales que requieran conocer esta información, incluyendo servidores de almacenamiento de información, quienes quedarán obligados, por contrato, a mantener la confidencialidad de los Datos y conforme a este Aviso de Privacidad. Los terceros receptores, podrán ser, de forma enunciativa, más no limitativa, empresas, autoridades gubernamentales e instituciones Privadas.

La Institución, se compromete a contar con las medidas legales y de seguridad suficientes y necesarias para garantizar que sus Datos permanezcan confidenciales y seguros.

El Titular no deberá añadir datos personales no requeridos o diferentes a aquellos solicitados por La Institución en los campos designados para ello, ya que cualquier conducta contraria no garantiza la confidencialidad de dicha información.

Para manifestar su oposición para que La Institución transfiera y/o comparta sus datos personales, el titular deberá enviar un correo electrónico a la dirección contacto@tecdesoftware.edu.mx indicándonos en el cuerpo del correo su (i) el nombre completo del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; (iv) la descripción clara y precisa de los Datos respecto de los que se busca ejercer alguno de los derechos antes mencionados; y (v) cualquier otro elemento o documento que facilite la localización de los Datos del Titular, así como cumplir con el procedimiento establecido para el ejercicio de los Derechos ARCO (cuyo término se define más adelante), señalado en la Sección V del presente Aviso de Privacidad.

---

**V. ¿Dónde puedo ejercer mis Derechos ARCO?**

Usted podrá ejercer sus derechos de acceso, rectificación, cancelación u oposición (derechos ARCO) al tratamiento de sus datos personales, de conformidad con el artículo 16 párrafo segundo de la Constitución Política de los Estados Unidos Mexicanos, así como del Título Tercero, Capítulos I y II de la Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados.

El Titular tendrá derecho a solicitar a La Institución en cualquier momento el acceso, rectificación, cancelación u oposición respecto de sus Datos (los "Derechos ARCO"), para lo cual deberá presentar en la Institución ubicado en la calle 18 número 103 entre calles 23 y 25, de la colonia México, Mérida, Yucatán, C.P. 97125 o al correo electrónico: contacto@tecdesoftware.edu.mx su solicitud.

La solicitud para ejercer los Derechos ARCO, o para revocar el consentimiento al tratamiento de los datos personales, deberá contener y estar acompañada de lo siguiente: (i) el nombre completo del Titular; (ii) su domicilio y/o correo electrónico y/o cualquier otro medio para comunicarle la respuesta a su solicitud; (iii) los documentos oficiales que acrediten la identidad o, en su caso, la representación legal del Titular; (iv) la descripción clara y precisa de los Datos respecto de los que se busca ejercer alguno de los derechos antes mencionados; y (v) cualquier otro elemento o documento que facilite la localización de los Datos del Titular.

Una vez que La Institución reciba el escrito del Titular referente al ejercicio de sus Derechos ARCO, La Institución dentro de los 15 días hábiles analizará, atenderá y enviará al Titular la respuesta correspondiente. El medio del envío de la respuesta podrá ser por la forma que indique el Titular o utilizando el mismo medio por el cual el Titular le hizo llegar el correspondiente escrito a La Institución.

En caso de que el titular se sienta afectado y/o no conforme con la resolución emitida por La Institución, tiene disponible la acción de protección de derechos ante el Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales.

---

**VI. Modificaciones al Aviso de Privacidad.**

La Institución podrá modificar el presente Aviso de Privacidad tantas veces como considere necesario, tanto para guardar congruencia con los ordenamientos legales aplicables, a petición de las autoridades competentes y/o a nuestra propia conveniencia. En tanto La Institución no modifique su identidad, se requieran del Titular más datos de los aquí mencionados, se modifique el fin del presente Aviso de Privacidad y/o cambien las condiciones de transferencia, el Titular está de acuerdo y conforme en que la forma de notificar cualquier cambio a este Aviso de Privacidad será a través de la publicación correspondiente en la página de Internet www.tecdesoftware.edu.mx

Es obligación del Titular visitar periódicamente dicho sitio a fin de verificar la versión más actual del Aviso de Privacidad. Para los casos en que el consentimiento del Titular sea necesario por los cambios realizados al presente Aviso de Privacidad, La Institución le hará llegar el aviso correspondiente a cualquiera de los medios de contacto que el Titular nos haya brindado; se entenderá que el Titular acepta dicho Aviso hasta que no recibamos cualquier comunicación en sentido contrario.

---

**VII. De la aceptación de los términos.**

La Institución, tratará su información y datos personales como confidenciales y mantendrá medidas preventivas dirigidas a protegerla contra pérdida, mal uso, acceso no autorizado, alteración o destrucción, no la divulgará para otro propósito que no sea el establecido en el presente Aviso de Privacidad, salvo que exista autorización expresa del titular para otro fin. Su información será tratada como confidencial y será administrada durante el tiempo necesario para lograr los fines mencionados en el presente Aviso de Privacidad, el cual podrá actualizarse para reflejar los cambios en nuestras prácticas para recabar información.

Al aceptar este Aviso de Privacidad y dar de alta sus datos personales sensibles, Usted reconoce que entiende y acepta la recopilación y transmisión de su información y datos personales por parte de La Institución según se señala en el presente Aviso de Privacidad, en cumplimiento a lo dispuesto en la Ley Federal de Protección de Datos Personales en Posesión de Particulares.

La oposición a la aceptación del presente Aviso de Privacidad traerá como consecuencia sin responsabilidad para La Institución, la cancelación o suspensión de los servicios que La Institución le proporciona al Titular.

---

**Última fecha de actualización:** Mayo-2024

---

**Aviso de Privacidad Simplificado**
*Para el estudiantado del Instituto Tecnológico de Software*

En cumplimiento con lo establecido por la Ley Federal de Protección de Datos Personales en Posesión de Particulares y su Reglamento, CAPACITI S.C.P., comercialmente conocida como "INSTITUTO TECNOLÓGICO DE SOFTWARE" ("La Institución"), con domicilio en el predio marcado con el número 103 de la calle 18 por 23 y 25 de la Colonia México, de la ciudad de Mérida, Yucatán, con teléfono de atención 999-286-6905, hace de su conocimiento la política de Privacidad en el tratamiento de sus datos personales: Los datos personales del titular, incluyendo los sensibles que actualmente o en el futuro obren en nuestra bases de datos, serán tratados por La Institución, quien será responsable de su información personal con la finalidad de identificarlo; poder comunicarlo o contactarle; conocer las formalidades para desarrollar las actividades adecuadamente, entre otras actividades con las relacionadas con la relación educativa entre el alumno y La Institución, mismo que requieren de nuestros servicios.

Si desea conocer nuestro aviso de privacidad integral, lo podrá consultar en el portal www.tecdesoftware.edu.mx

---

*Fin del documento — CONTENIDO_SITIO.md*
