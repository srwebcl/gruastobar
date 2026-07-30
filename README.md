# Grúas Tobar — Landing page de conversión

Sitio nuevo para [gruastobar.cl](https://gruastobar.cl), construido en **Astro** para desplegar en **Vercel**.
Diseñado 100% para campañas de **Google Ads**: la prioridad es que la persona que llega desde el
anuncio encuentre el teléfono o WhatsApp en menos de 1 segundo, en cualquier dispositivo.

## Qué incluye

- **Cero JavaScript de framework**: Astro genera HTML/CSS puro. Lo único que carga en el
  navegador es el script de medición (gtag) cuando lo configures, y un widget liviano de
  Vercel Analytics.
- **Barra fija de llamar/WhatsApp** en móvil (donde llega el 90%+ del tráfico de búsqueda de
  emergencias), siempre visible sin importar dónde esté la persona en la página.
- **Medición de conversiones lista para Google Ads**: clics en "Llamar", clics en "WhatsApp" y
  envíos del formulario, cada uno como una conversión separada (ver abajo).
- **Formulario de contacto** que funciona sin JavaScript (POST nativo a una función serverless
  de Vercel), con honeypot anti-spam.
- **SEO técnico**: datos estructurados (`TowTruckService`), sitemap automático, metadatos Open
  Graph, `robots.txt`.
- **Pensado para 100/100 en PageSpeed Insights**: sin imágenes pesadas, una sola solicitud de
  fuentes con `font-display: swap`, CSS crítico inline, sin librerías de UI innecesarias.

## Estructura

```
src/
  data/business.ts       ← Teléfono, WhatsApp, email, cobertura, servicios (edita solo aquí)
  layouts/Layout.astro   ← SEO, fuentes, JSON-LD, analítica
  components/            ← Header, Hero, Services, CoverageArea, ContactSection, Footer, StickyCta
  pages/index.astro      ← Página principal
  pages/gracias.astro    ← Página de agradecimiento (dispara la conversión del formulario)
  pages/api/contact.ts   ← Función serverless que procesa el formulario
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

Copia `.env.example` como referencia y agrega estas variables en **Vercel → Project Settings →
Environment Variables**:

| Variable | Dónde se obtiene |
|---|---|
| `PUBLIC_GA_ID` | Google Analytics 4 → Administrar → Flujos de datos → tu flujo web (`G-XXXXXXX`) |
| `PUBLIC_GOOGLE_ADS_ID` | Google Ads → Herramientas → Vinculación de cuentas, o cualquier snippet de conversión (`AW-XXXXXXX`) |
| `PUBLIC_GOOGLE_ADS_LABEL_CALL` | Google Ads → Conversiones → crea una acción "Llamada desde el sitio" → Configuración → Etiqueta |
| `PUBLIC_GOOGLE_ADS_LABEL_WHATSAPP` | Igual que arriba, crea una acción de conversión "WhatsApp" |
| `PUBLIC_GOOGLE_ADS_LABEL_FORM` | Igual que arriba, crea una acción de conversión "Formulario" |
| `WEB3FORMS_KEY` | Clave gratuita en web3forms.com para que el formulario llegue por correo (server-only, no la subas al código) |

**No necesitas instalar Google Tag Manager.** El sitio ya inyecta `gtag.js` directamente, que es
más liviano y más rápido para PageSpeed. Si el equipo de marketing insiste en usar GTM más
adelante, considera que cada tag adicional dentro de GTM sí puede bajar el puntaje de
performance — ya lo advertimos por si preguntan.

### Cómo se miden las 3 conversiones

- **Llamar**: cualquier botón con el teléfono dispara el evento al hacer clic (hero, header,
  barra fija móvil, sección de servicios, cobertura y contacto).
- **WhatsApp**: mismo mecanismo en los botones de WhatsApp.
- **Formulario**: se envía por POST al servidor, y si todo sale bien redirige a `/gracias`,
  página que dispara la conversión al cargar. Es el método más confiable (no depende de que el
  JavaScript alcance a ejecutarse antes de que el navegador cambie de página).

Ambos eventos de llamada/WhatsApp usan `transport_type: "beacon"` para que el hit de conversión
no se pierda cuando el teléfono abre la app de Llamadas o WhatsApp inmediatamente después del
clic.

## Después de lanzar

- Verifica las conversiones en Google Ads → Conversiones → columna "Estado" (debe decir
  "Registrando conversiones" después de unos clics de prueba).
- Corre PageSpeed Insights (pagespeed.web.dev) sobre la URL de producción, no sobre
  `localhost` — los resultados en producción (con CDN de Vercel) suelen ser mejores.
- Considera pedir al cliente 3–5 reseñas reales de Google para agregar más adelante como prueba
  social (no se incluyeron testimonios inventados en este sitio).
