# Grúas Tobar — Landing page de conversión

Sitio nuevo para [gruastobar.cl](https://gruastobar.cl), construido en **Astro** para desplegar en **Vercel**.
Diseñado 100% para campañas de **Google Ads**: la prioridad es que la persona que llega desde el
anuncio encuentre el teléfono o WhatsApp en menos de 1 segundo, en cualquier dispositivo.

## Qué incluye

- **Cero JavaScript de framework**: Astro genera HTML/CSS puro. Lo único que carga en el
  navegador es el script de medición (gtag) cuando lo configures, y un widget liviano de
  Vercel Analytics.
- **Botón flotante de WhatsApp** en móvil (donde llega el 90%+ del tráfico de búsqueda de
  emergencias), siempre visible sin importar dónde esté la persona en la página.
- **Medición de conversiones lista para Google Ads**: clics en "Llamar" y clics en "WhatsApp",
  cada uno como una conversión separada (ver abajo). No hay formulario de contacto — el cliente
  quiere que todo el contacto sea por llamada o WhatsApp, así que no hay una tercera conversión
  que mantener.
- **SEO técnico**: datos estructurados (`TowTruckService`), sitemap automático, metadatos Open
  Graph, `robots.txt`.
- **Pensado para 100/100 en PageSpeed Insights**: sin imágenes pesadas, una sola solicitud de
  fuentes con `font-display: swap`, CSS crítico inline, sin librerías de UI innecesarias.

## Estructura

```
src/
  data/business.ts       ← Teléfono, WhatsApp, email, cobertura, servicios (edita solo aquí)
  layouts/Layout.astro   ← SEO, fuentes, JSON-LD, analítica
  components/            ← Header, Hero, Services, ContactAndCoverage, Footer, FloatingActions
  pages/index.astro      ← Página principal (única página del sitio)
```

**Para actualizar teléfono, WhatsApp, horarios o comunas de cobertura**, edita únicamente
`src/data/business.ts`. Se propaga automáticamente a botones, JSON-LD, footer, etc.

## Cómo correr en local

```bash
npm install
npm run dev
```

## Cómo desplegar en Vercel

1. Sube este proyecto a un repositorio de GitHub/GitLab.
2. En vercel.com, "Add New Project" → importa el repo. Vercel detecta Astro automáticamente
   (no necesitas configurar nada del build).
3. Antes del primer deploy (o después, y vuelves a desplegar), configura las variables de
   entorno del paso siguiente.
4. Conecta el dominio `gruastobar.cl` en Project Settings → Domains.

## Configurar la medición para Google Ads (importante)

Agrega estas variables en **Vercel → Project Settings → Environment Variables**:

| Variable | Dónde se obtiene |
|---|---|
| `PUBLIC_GA_ID` | Google Analytics 4 → Administrar → Flujos de datos → tu flujo web (`G-XXXXXXX`) — opcional, complementa a Ads |
| `PUBLIC_GOOGLE_ADS_ID` | Google Ads → Herramientas → Vinculación de cuentas, o cualquier snippet de conversión (`AW-XXXXXXX`) |
| `PUBLIC_GOOGLE_ADS_LABEL_CALL` | Google Ads → Conversiones → crea una acción "Llamada desde el sitio" → Configuración → Etiqueta |
| `PUBLIC_GOOGLE_ADS_LABEL_WHATSAPP` | Igual que arriba, crea una acción de conversión "WhatsApp" |

**No necesitas instalar Google Tag Manager.** El sitio ya inyecta `gtag.js` directamente, que es
más liviano y más rápido para PageSpeed. Si el equipo de marketing insiste en usar GTM más
adelante, considera que cada tag adicional dentro de GTM sí puede bajar el puntaje de
performance — ya lo advertimos por si preguntan.

### Cómo se miden las 2 conversiones

El sitio no tiene formulario de contacto — el cliente quiere que todo el contacto sea por
llamada o WhatsApp, así que solo hay dos conversiones que medir:

- **Llamar**: cualquier botón con el teléfono dispara el evento al hacer clic (header, hero,
  botón flotante, sección de cobertura y contacto).
- **WhatsApp**: mismo mecanismo en los botones de WhatsApp.

Ambos eventos usan `transport_type: "beacon"` para que el hit de conversión no se pierda cuando
el teléfono abre la app de Llamadas o WhatsApp inmediatamente después del clic.

## Después de lanzar

- Verifica las conversiones en Google Ads → Conversiones → columna "Estado" (debe decir
  "Registrando conversiones" después de unos clics de prueba).
- Corre PageSpeed Insights (pagespeed.web.dev) sobre la URL de producción, no sobre
  `localhost` — los resultados en producción (con CDN de Vercel) suelen ser mejores.
- Considera pedir al cliente 3–5 reseñas reales de Google para agregar más adelante como prueba
  social (no se incluyeron testimonios inventados en este sitio).
