# Implementación de Analytics - OIT Campaña Beneficios

## Resumen

Se ha implementado un sistema completo de analítica web utilizando **Google Analytics 4 (GA4)** y **Meta Pixel (Facebook Pixel)** para rastrear interacciones de usuarios y medir el rendimiento de la campaña.

---

## 🆔 Identificadores Configurados

- **Google Analytics 4 (GA4)**: `G-QFX1N688SC`
- **Meta Pixel ID**: `1237318465070805`

---

## 📁 Archivos Creados

### 1. **src/lib/analytics.ts**
Utilidades centralizadas de tracking:
- Configuración de IDs de GA4 y Meta Pixel
- Definiciones de tipos TypeScript para eventos
- Funciones de tracking para page views y eventos personalizados
- 8 funciones específicas para rastrear interacciones clave

### 2. **src/lib/GoogleAnalytics.tsx**
Componente que inyecta los scripts de Google Analytics 4:
- Carga de gtag.js
- Inicialización de GA4
- Configuración de tracking automático de rutas

### 3. **src/lib/MetaPixel.tsx**
Componente que inyecta los scripts de Meta Pixel:
- Carga de Facebook Pixel SDK
- Inicialización del pixel
- Fallback noscript para navegadores sin JavaScript

### 4. **src/lib/AnalyticsPageViewTracker.tsx**
Componente client-side que rastrea cambios de ruta:
- Utiliza `usePathname` y `useSearchParams` de Next.js
- Envía page views automáticamente a GA4 y Meta Pixel en cada cambio de ruta

---

## 📝 Archivos Modificados

### 1. **src/app/layout.tsx**
- ✅ Importados componentes de analytics: `GoogleAnalytics`, `MetaPixel`, `AnalyticsPageViewTracker`
- ✅ Scripts de GA4 y Meta Pixel inyectados en `<head>`
- ✅ Page view tracker agregado con `<Suspense>` para optimizar SSR

### 2. **src/components/Hero/Hero.tsx**
- ✅ Evento `hero_cta_click` agregado al botón principal "Registrar ahora"

### 3. **src/components/BenefitsCarousel/BenefitsCarousel.tsx**
- ✅ Evento `benefit_card_interaction` agregado a cada tarjeta de beneficio
- ✅ Parámetro: `benefit_title` (nombre del beneficio clickeado)

### 4. **src/components/RegistrationGuide/RegistrationGuide.tsx**
- ✅ Evento `guide_section_view` disparado cuando la sección entra en viewport
- ✅ Utiliza hook `useRevealOnScroll` para detección de visibilidad

### 5. **src/components/CalculatorSection/CalculatorSection.tsx**
- ✅ Evento `calculator_calculate` disparado al calcular costo
- ✅ Parámetros: `hours` (horas ingresadas), `result` (costo calculado), `coffees` (equivalente en cafés)
- ✅ Evento `calculator_external_link_click` en link a calculadora SACRA

### 6. **src/components/FinalCTA/FinalCTA.tsx**
- ✅ Evento `final_cta_click` agregado al botón "Ir al portal de ARCA"

### 7. **src/components/MythsSection/MythsSection.tsx**
- ✅ Evento `myth_flip` disparado al voltear una tarjeta de mito
- ✅ Parámetros: `myth_id` (ID del mito), `myth_front` (texto del mito)
- ✅ Evento `external_link_click` en link a ARCA dentro del mito 4

### 8. **src/components/StickyCTA/StickyCTA.tsx**
- ✅ Evento `external_link_click` agregado al botón sticky de CTA
- ✅ Parámetros: `url` (destino), `link_text` (descripción: "Sticky CTA")

---

## 🎯 Eventos Disponibles

| Evento | Descripción | Parámetros | Componente |
|--------|-------------|------------|------------|
| **PageView** | Vista de página automática | `page_path`, `page_title` | Layout (auto) |
| **hero_cta_click** | Click en botón principal del hero | ninguno | Hero |
| **benefit_card_interaction** | Click en tarjeta de beneficio | `benefit_title` | BenefitsCarousel |
| **guide_section_view** | Vista de sección de guía de registro | ninguno | RegistrationGuide |
| **calculator_calculate** | Cálculo realizado en estimador | `hours`, `result`, `coffees` | CalculatorSection |
| **calculator_external_link_click** | Click en link a calculadora SACRA | ninguno | CalculatorSection |
| **final_cta_click** | Click en botón final CTA | ninguno | FinalCTA |
| **myth_flip** | Volteo de tarjeta de mito | `myth_id`, `myth_front` | MythsSection |
| **external_link_click** | Click en cualquier link externo | `url`, `link_text` | Múltiples |

---

## ✅ Cómo Verificar los Eventos

### **Google Analytics 4**

#### Opción 1: Tiempo Real (más rápido)
1. Ir a Google Analytics → **Informes** → **Tiempo real**
2. Realizar acciones en el sitio (clics, cálculos, navegación)
3. Verificar en panel de "Eventos en tiempo real"
4. Los eventos aparecen con nombres: `hero_cta_click`, `calculator_calculate`, etc.

#### Opción 2: DebugView (más detallado)
1. Instalar extensión [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna)
2. Activar extensión y navegar por el sitio
3. Ir a GA4 → **Configurar** → **DebugView**
4. Ver eventos en tiempo real con todos sus parámetros

#### Opción 3: Consola del Navegador
1. Abrir DevTools (F12)
2. Ir a pestaña **Console**
3. Ejecutar: `dataLayer` (verás array con todos los eventos enviados a GA4)
4. Buscar eventos como: `{event: "calculator_calculate", hours: 20, result: 37571.05}`

---

### **Meta Pixel (Facebook Pixel)**

#### Opción 1: Meta Pixel Helper (más fácil)
1. Instalar extensión [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
2. Navegar por el sitio
3. Hacer clic en ícono de extensión
4. Ver eventos capturados: PageView, Custom Events

#### Opción 2: Events Manager
1. Ir a [Facebook Events Manager](https://business.facebook.com/events_manager2/)
2. Seleccionar Pixel ID `1237318465070805`
3. Ir a pestaña **Test Events**
4. En el sitio, abrir DevTools → Console → ejecutar: `fbq('track', 'ViewContent')`
5. Verificar que el evento aparezca en Test Events

#### Opción 3: Consola del Navegador
1. Abrir DevTools (F12)
2. Ir a pestaña **Network**
3. Filtrar por "facebook" o "tr"
4. Realizar acciones en el sitio
5. Ver requests a `facebook.com/tr?id=1237318465070805&ev=...` con nombres de eventos

---

## 🧪 Comandos de Prueba (Consola del Navegador)

Puedes probar manualmente los eventos desde la consola:

```javascript
// Test GA4 event
gtag('event', 'hero_cta_click', {});

// Test Meta Pixel event
fbq('trackCustom', 'hero_cta_click', {});

// Test calculator event
gtag('event', 'calculator_calculate', {
  hours: 20,
  result: 37571.05,
  coffees: 5.96
});

// Ver todos los eventos enviados a GA4
dataLayer;
```

---

## 📊 Tipos de Datos Rastreados

### **Page Views**
- Ruta de página
- Título de página
- Plataforma (GA4 y Meta Pixel)

### **User Interactions**
- Clicks en CTAs (Hero, Final, Sticky)
- Interacciones con beneficios
- Cálculos de costos
- Volteos de tarjetas de mitos
- Clicks en links externos

### **Calculator Metrics**
- Horas semanales ingresadas
- Costo mensual calculado
- Equivalente en cafés
- Clicks en calculadora externa

---

## 🔐 Consideraciones de Privacidad

- **No se rastrea información personal identificable (PII)**
- **No se capturan datos de formularios sensibles**
- **Cookies de terceros**: GA4 y Meta Pixel utilizan cookies para tracking
- **Consentimiento**: Considerar implementar banner de cookies según legislación vigente (GDPR, LOPD)

---

## 🚀 Próximos Pasos Recomendados

1. **Configurar Goals/Conversiones en GA4**:
   - Marcar `hero_cta_click` como conversión principal
   - Marcar `final_cta_click` como conversión secundaria
   - Marcar `calculator_calculate` como micro-conversión

2. **Configurar Eventos Personalizados en Meta**:
   - Crear Custom Conversions basadas en eventos existentes
   - Configurar audiencias para retargeting

3. **Implementar Consent Management** (opcional pero recomendado):
   - Integrar con biblioteca como `@consent-management-platform/cookie-consent`
   - Cargar scripts de analytics solo tras consentimiento

4. **Monitorear Métricas Clave**:
   - Tasa de conversión de Hero CTA
   - Uso del calculador
   - Engagement con mitos
   - Tasa de clicks en CTA final

---

## 📋 Checklist de Verificación Post-Deploy

- [ ] Verificar que GA4 aparezca en Google Analytics (Tiempo Real)
- [ ] Verificar que Meta Pixel aparezca en Events Manager
- [ ] Testear evento `hero_cta_click` desde Hero
- [ ] Testear evento `calculator_calculate` con diferentes valores
- [ ] Testear evento `myth_flip` en sección de mitos
- [ ] Verificar eventos en dispositivos móviles
- [ ] Configurar alertas de anomalías en GA4
- [ ] Documentar dashboard de métricas clave

---

## 🛠️ Soporte y Troubleshooting

### Eventos no aparecen en GA4:
1. Verificar que ID `G-QFX1N688SC` sea correcto en GA4 admin
2. Comprobar en Network tab que requests a `google-analytics.com/g/collect` se envíen
3. Verificar que no haya bloqueadores de ads activos
4. Esperar hasta 24 horas para ver datos en reportes (Tiempo Real es instantáneo)

### Eventos no aparecen en Meta Pixel:
1. Verificar que Pixel ID `1237318465070805` sea correcto en Business Manager
2. Comprobar en Network tab que requests a `facebook.com/tr` se envíen
3. Usar Meta Pixel Helper para diagnosticar errores
4. Verificar que dominio esté agregado en configuración de Pixel

### Scripts no cargan:
1. Verificar Content Security Policy (CSP) del servidor
2. Comprobar que no haya errores de CORS
3. Verificar que scripts se carguen con `strategy="afterInteractive"`

---

**Fecha de implementación**: 2025-01-XX  
**Versión**: 1.0  
**Autor**: GitHub Copilot (Claude Sonnet 4.5)
