# TecDeSw — Tec Vibecoded

Sitio web institucional del **Tecnológico de Software**, desarrollado por Vid Ventures.
Este documento es el punto de entrada para Claude Code — léelo completo antes de tocar cualquier archivo.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 3 |
| Componentes | Radix UI, Lucide React, clsx, tailwind-merge |
| Animación | GSAP 3, Three.js |
| Deploy | Cloudflare via OpenNext (`@opennextjs/cloudflare`) |
| Formularios | HubSpot Forms API v3 |

---

## Comandos

```bash
npm install        # instalar dependencias (primera vez o después de un pull)
npm run dev        # servidor de desarrollo local → http://localhost:3000
npm run build      # build de Next.js (verifica errores de TypeScript)
npm run preview    # build OpenNext + preview local (simula Cloudflare)
npm run deploy     # build OpenNext + deploy a Cloudflare Workers
```

---

## Páginas existentes

| Ruta | Archivo | Descripción |
|------|---------|-------------|
| `/` | `app/page.tsx` | Home principal |
| `/carrera-desarrollo` | `app/carrera-desarrollo/page.tsx` | Carrera Desarrollo de Software |
| `/carrera-marketing` | `app/carrera-marketing/page.tsx` | Carrera Marketing Digital |
| `/educacion-continua` | `app/educacion-continua/page.tsx` | Cursos y diplomados de educación continua |
| `/el-tecnologico` | `app/el-tecnologico/page.tsx` | Página institucional |
| `/admisiones` | `app/admisiones/page.tsx` | Proceso de admisión |
| `/becas-y-costos` | `app/becas-y-costos/page.tsx` | Becas y costos |
| `/carreras` | `app/carreras/page.tsx` | Oferta educativa (placeholder) |
| `/nosotros` | `app/nosotros/page.tsx` | Institucional (placeholder) |
| `/noticias` | `app/noticias/page.tsx` | Blog de noticias (placeholder) |
| `/eventos` | `app/eventos/page.tsx` | Listado de eventos del Tec (placeholder) |
| `/contacto` | `app/contacto/page.tsx` | Formulario de contacto |
| `/aviso-de-privacidad` | `app/aviso-de-privacidad/page.tsx` | Aviso legal (no indexada) |
| `/aviso-de-privacidad-estudiantil` | `app/aviso-de-privacidad-estudiantil/page.tsx` | Aviso legal estudiantil (no indexada) |
| `/carrera-desarrollo-landing` | `app/carrera-desarrollo-landing/page.tsx` | Landing de campaña — Desarrollo (no indexada) |
| `/carrera-marketing-landing` | `app/carrera-marketing-landing/page.tsx` | Landing de campaña — Marketing (no indexada) |
| `/open` | `app/open/page.tsx` | Landing Open House (no indexada) |

---

## Arquitectura de componentes

```
components/
├── layout/
│   ├── Header.tsx          # Navegación fija con dropdowns y menú móvil
│   └── Footer.tsx          # Footer con nav, carreras, contacto y redes
├── ui/
│   ├── FadeIn.tsx          # Wrapper de animación de entrada (IntersectionObserver)
│   ├── ScrollReveal.tsx    # Animación reveal al hacer scroll
│   ├── ColorBends.tsx      # Fondo animado con Three.js (blob de colores)
│   ├── ContactInfoCard.tsx # Tarjeta de info de contacto (reutilizable)
│   ├── FloatingMenu.tsx    # Botón flotante de WhatsApp/contacto
│   ├── Modal.tsx           # Modal genérico
│   ├── button.tsx          # Componente base de botón
│   └── carousel.tsx        # Carrusel genérico
├── shared/                 # Secciones/bloques reutilizables entre carreras y landings
│   ├── CTACarrera.tsx
│   ├── ContactoCarrera.tsx
│   ├── ContactoInfoForm.tsx
│   ├── DescargaPlanModal.tsx
│   ├── Duracion.tsx
│   ├── FichaTecnica.tsx
│   ├── MercadoLaboral.tsx
│   ├── PorQueCarrera.tsx
│   ├── QueAprendes.tsx
│   ├── QuoteCarrera.tsx
│   ├── Testimoniales.tsx
│   ├── Testimonios.tsx      # Carrusel de testimonios genérico (recibe data como prop)
│   ├── TestimonioCard.tsx
│   ├── TestimoniosHeader.tsx
│   └── VidaTec.tsx
├── home/                   # Secciones exclusivas de la home
│   ├── Hero.tsx
│   ├── WhyUs.tsx
│   ├── Carreras.tsx
│   ├── Becas.tsx           # Reutilizado también en /admisiones y /open
│   ├── Quote.tsx
│   ├── Aliados.tsx         # Reutilizado también en /open
│   ├── Medios.tsx          # Reutilizado también en /open
│   ├── ContactForm.tsx     # Reutilizado también en landings de campaña
│   └── DeformedStage.tsx   # Fondo 3D del hero
├── carrera-desarrollo/     # Secciones de la carrera de Desarrollo (incluye variantes *Landing.tsx y testimoniosData.ts)
├── carrera-marketing/      # Secciones de la carrera de Marketing (incluye variantes *Landing.tsx y testimoniosData.ts)
├── el-tecnologico/         # Secciones de la página institucional
├── admisiones/             # Secciones de admisiones
├── becas/                  # Secciones de becas y costos
└── open-house/             # Secciones de la landing de Open House (incluye eventConfig.ts y testimoniosData.ts)
```

**Testimonios:** el patrón compartido es `components/shared/Testimonios.tsx` + `TestimonioCard.tsx` + `TestimoniosHeader.tsx`, alimentado por un archivo `testimoniosData.ts` propio de cada sección (`carrera-desarrollo/`, `carrera-marketing/`, `open-house/`). No crear carruseles de testimonios nuevos — reutilizar este patrón y solo agregar el `testimoniosData.ts` correspondiente.

**Patrón de página:** cada `app/[ruta]/page.tsx` importa `Header`, sus componentes de sección en orden vertical, y `Footer`. Los componentes de sección viven en `components/[ruta]/`.

---

## Convenciones de código

### Componentes
- Todos los componentes son `.tsx` con `"use client"` si usan hooks o eventos.
- Los componentes de sección son `export default function NombreSeccion()`.
- Animaciones de entrada: envolver en `<FadeIn>` — ya tiene IntersectionObserver.
- No usar `min-h-screen` en móvil para secciones (rompe el espaciado).

### Estilos
- Solo Tailwind CSS — no CSS Modules, no styled-components.
- Espaciado vertical entre secciones: `py-[100px]` estándar.
- Contenedor máximo: `max-w-[1320px] mx-auto px-6`.
- Tipografía responsive: `text-[clamp(Xpx, Yvw, Zpx)]`.

### Colores de marca
| Token | Valor | Uso |
|-------|-------|-----|
| Navy (primario) | `#01072a` | Fondos oscuros, textos principales |
| Navy hover | `#033568` | Hover de botones navy |
| Cyan (acento) | `#00aeea` | CTAs, links, highlights |
| Amarillo | `#ffc000` | Chips/badges, acentos secundarios |
| Gris claro | `#f0f0f0` / `#eeeeee` | Fondos de sección |
| Texto principal | `#212121` | Párrafos |
| Texto secundario | `#616161` | Subtextos |

### Imágenes y assets
- Assets en `public/` organizados por página: `public/home/`, `public/carrera-desarrollo/`, etc.
- Assets compartidos (logo, etc.) en `public/shared/`.
- Formato preferido: `.webp` para fotos, `.png` para logos con transparencia.
- Referenciar imágenes con rutas absolutas desde `public/`: `/home/hero.png`.

### Formularios HubSpot
- Portal ID: `23547754`
- Form ID: `16cf9c42-c6cd-4bc0-a070-06ae989a7202`
- Endpoint: `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`
- Campos estándar: `firstname`, `lastname`, `phone`, `email`, `carrera_de_interes`, `que_ano_de_preparatoria_estas_cursando_`

### Páginas nuevas — checklist
Al crear una nueva landing page o sección:
1. Crear `app/[ruta]/page.tsx` con `Header` y `Footer`.
2. Crear carpeta `components/[ruta]/` para sus secciones.
3. Si tiene hero con clip-path animado, copiar el patrón de `HeroAdmisiones.tsx` o `HeroBecas.tsx`.
4. Agregar la ruta al `Header.tsx` si debe aparecer en navegación.
5. Agregar la ruta al `Footer.tsx` si aplica.
6. Si la página no debe indexarse (avisos legales, páginas de campaña), agregar en el `page.tsx`:
   ```ts
   export const metadata = { robots: { index: false, follow: false } };
   ```

---

## Contenido del sitio

El archivo `CONTENIDO_SITIO.md` en la raíz del proyecto contiene **todo el texto del sitio** organizado por página y sección, con referencias al componente fuente. Úsalo como referencia para copiar textos o entender qué dice cada sección sin tener que abrir todos los archivos.

---

## Git — Manual de trabajo en equipo

### Primera vez (clonar y configurar)

```bash
# 1. Clonar el repositorio
git clone https://github.com/AngelChan-Vid/TecDeSoftClaude.git
cd TecDeSoftClaude

# 2. Instalar dependencias
npm install

# 3. Verificar que el dev server corre
npm run dev
# → Abrir http://localhost:3000
```

### Flujo de trabajo diario

```bash
# Antes de empezar a trabajar — siempre traer los últimos cambios
git pull origin main

# Ver qué archivos modificaste
git status

# Ver los cambios en detalle
git diff
```

### Guardar y subir cambios

```bash
# 1. Agregar los archivos que modificaste (ser específico, no usar git add .)
git add app/nueva-pagina/page.tsx components/nueva-pagina/HeroNuevo.tsx

# 2. Crear el commit con mensaje descriptivo en español o inglés
git commit -m "Add landing page para campaña de verano"

# 3. Subir al repositorio
git push origin main
```

### Si hay conflictos al hacer pull

```bash
# Traer cambios del remoto
git pull origin main

# Si Git reporta conflictos, abre los archivos marcados con <<<<<<<
# Resuelve manualmente, luego:
git add archivo-resuelto.tsx
git commit -m "Resolve merge conflict in archivo-resuelto.tsx"
git push origin main
```

### Ramas (para cambios grandes o experimentales)

```bash
# Crear una rama nueva para tu feature
git checkout -b feature/landing-verano

# Trabajar normalmente, hacer commits...

# Subir la rama
git push origin feature/landing-verano

# Cuando esté listo, hacer merge a main (pedir revisión primero)
git checkout main
git pull origin main
git merge feature/landing-verano
git push origin main
```

### Comandos de referencia rápida

| Acción | Comando |
|--------|---------|
| Ver estado | `git status` |
| Ver cambios | `git diff` |
| Traer cambios | `git pull origin main` |
| Agregar archivo | `git add ruta/archivo.tsx` |
| Crear commit | `git commit -m "mensaje"` |
| Subir cambios | `git push origin main` |
| Ver historial | `git log --oneline -10` |
| Deshacer cambios sin commit | `git restore nombre-archivo.tsx` |
| Ver ramas | `git branch` |
| Cambiar de rama | `git checkout nombre-rama` |

---

## Notas importantes

- **No hacer `git add .` ni `git add -A`** — puede incluir archivos generados (`tsconfig.tsbuildinfo`, `.next/`, etc.) o credenciales. Agregar siempre archivos específicos por nombre.
- **No modificar `wrangler.jsonc`** sin coordinarlo con Angel — controla el deploy a Cloudflare.
- **No hacer `npm run deploy`** a menos que se haya coordinado — despliega directo a producción.
- `tsconfig.tsbuildinfo` y `package-lock.json` se generan automáticamente — no hace falta agregarlos al commit manualmente.
- El `.gitignore` ya excluye `.next/`, `node_modules/`, `.wrangler/`.
