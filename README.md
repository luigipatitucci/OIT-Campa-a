# Campaña de Formalización - OIT Argentina

Landing page para la campaña de formalización de trabajadoras de casas particulares.

## 🚀 Stack Tecnológico

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: CSS Modules
- **Fonts**: Google Fonts (Overpass + Noto Sans)
- **Optimización**: next/image, next/font

## 📋 Requisitos Previos

- Node.js 18.17 o superior
- npm o yarn

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local

# Editar .env.local con tu URL de producción
# NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

## 💻 Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# Abrir http://localhost:3000
```

## 🏗️ Build de Producción

```bash
# Generar build optimizado
npm run build

# Iniciar servidor de producción
npm start
```

## 📦 Deployment

### Vercel (Recomendado)

1. Conectar repositorio en [vercel.com](https://vercel.com)
2. Configurar variable de entorno: `NEXT_PUBLIC_SITE_URL`
3. Deploy automático

### Otros Proveedores

```bash
# Build
npm run build

# Los archivos estáticos están en .next/
# Servir con cualquier servidor Node.js
```

## 🎨 Estructura del Proyecto

```
src/
├── app/              # App Router (Next.js 15)
│   ├── layout.tsx   # Layout principal + SEO
│   ├── page.tsx     # Página principal
│   └── globals.css  # Estilos globales
├── components/       # Componentes React
│   ├── Hero/
│   ├── BenefitsCarousel/
│   ├── CalculatorSection/
│   ├── RegistrationGuide/
│   ├── FinalCTA/
│   ├── Footer/
│   └── StickyCTA/
├── content/         # Contenido centralizado
│   └── landingContent.ts
├── types/           # TypeScript types
├── hooks/           # Custom React hooks
└── utils/           # Utilidades

public/
├── images/          # Imágenes optimizadas
├── robots.txt       # SEO
└── sitemap.xml      # SEO
```

## 🔧 Configuración

### Variables de Entorno

Ver `.env.example` para la lista completa.

**Requeridas para producción:**
- `NEXT_PUBLIC_SITE_URL`: URL del sitio (para SEO y Open Graph)

### SEO

- Metadatos configurados en `src/app/layout.tsx`
- Open Graph y Twitter Cards
- Sitemap en `/sitemap.xml`
- Robots.txt en `/robots.txt`

### Performance

- Imágenes optimizadas con next/image (WebP/AVIF)
- Fuentes optimizadas con next/font
- Compresión activada
- Headers de seguridad configurados

## 🌐 Navegadores Soportados

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)

## 📱 Responsive

- Mobile: 320px - 576px
- Tablet: 577px - 768px
- Desktop: 769px+

## ♿ Accesibilidad

- Jerarquía semántica de headings (H1-H3)
- Labels en formularios
- Atributos ARIA
- Navegación por teclado
- Contraste WCAG AA

## 📄 Licencia

© 2026 OIT Argentina. Todos los derechos reservados.

## 🤝 Soporte

Para preguntas o soporte, contactar al equipo de desarrollo.