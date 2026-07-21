# INSTRUCCIONES DE DEPLOY - Exportación Estática

## ✅ Carpeta `out/` Generada Exitosamente

La exportación estática se ha completado. Todos los archivos están listos en:

```
OIT-Campa-a/out/
```

## 📦 Contenido de la Exportación

```
out/
├── index.html              (28.44 KB)  - Página principal
├── 404.html                (10.53 KB)  - Página de error
├── robots.txt              (0.27 KB)   - SEO
├── sitemap.xml             (0.27 KB)   - SEO
├── index.txt               (6.92 KB)   - Metadata
├── _next/                              - JavaScript y CSS optimizados
│   └── static/
│       ├── chunks/
│       └── css/
└── images/                             - Todas las imágenes
    ├── benefits/                       - Íconos de beneficios
    │   ├── Bajo-costo.svg
    │   ├── Cobertura-accidentes.svg
    │   ├── Descuento-ganancias.svg
    │   ├── Dos-cafes.svg
    │   ├── Marco-claro.svg
    │   ├── Marco-legal.svg
    │   ├── Rapido-online.svg
    │   ├── Sin-intermediarios.svg
    │   ├── Sin-minimos-horas.svg
    │   └── Tranquilidad.svg
    ├── hero/
    │   └── hero-background.jpg         - Imagen de fondo
    └── Cafe.svg                        - Ícono de café

```

## 🚀 Pasos para Subir al Hosting

### 1. Conectar por FTP

Usar tu cliente FTP favorito (FileZilla, WinSCP, etc.) y conectar a tu hosting.

### 2. Navegar a la Carpeta Destino

```
/public_html/oit-casasparticulares/
```

### 3. Subir el Contenido de `out/`

**IMPORTANTE**: Subir el **CONTENIDO** de la carpeta `out/`, NO la carpeta en sí.

Es decir, subir:
```
✅ index.html
✅ 404.html
✅ robots.txt
✅ sitemap.xml
✅ index.txt
✅ _next/       (carpeta completa)
✅ images/      (carpeta completa)
```

La estructura final en el servidor debe ser:
```
/public_html/oit-casasparticulares/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── _next/
└── images/
```

### 4. Verificar URLs

Una vez subido, el sitio estará disponible en:

```
https://tu-dominio.com/oit-casasparticulares/
```

## ⚙️ Configuración .htaccess (Opcional)

Si tu hosting usa Apache, puedes crear un archivo `.htaccess` en:

```
/public_html/oit-casasparticulares/.htaccess
```

Con el siguiente contenido para mejorar la configuración:

```apache
# Habilitar compresión GZIP
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/x-javascript application/json
</IfModule>

# Headers de seguridad
<IfModule mod_headers.c>
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "origin-when-cross-origin"
</IfModule>

# Cache para archivos estáticos
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Redirección 404 personalizada
ErrorDocument 404 /oit-casasparticulares/404.html

# Forzar HTTPS (si tu hosting tiene SSL)
# RewriteEngine On
# RewriteCond %{HTTPS} off
# RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 🔍 Verificación Post-Deploy

Después de subir los archivos, verifica:

1. **Página principal**: `https://tu-dominio.com/oit-casasparticulares/`
2. **Imágenes**: Verifica que las imágenes carguen correctamente
3. **Formulario calculadora**: Prueba el calculador de costos
4. **Responsive**: Verifica en mobile, tablet y desktop
5. **Links externos**: Verifica que el botón "Registrar ahora" funcione
6. **SEO**: Verifica `robots.txt` y `sitemap.xml`

## 📊 Tamaño Total de la Exportación

- **Tamaño aproximado**: ~2-3 MB
- **Archivos HTML**: ~40 KB
- **JavaScript**: ~103 KB (First Load)
- **Imágenes**: ~1-2 MB
- **CSS**: Incluido en _next/

## ✅ Checklist de Deploy

- [ ] Carpeta `out/` generada correctamente
- [ ] Contenido subido a `/public_html/oit-casasparticulares/`
- [ ] Verificado que index.html carga correctamente
- [ ] Imágenes funcionando
- [ ] Calculadora funcional
- [ ] Botones CTA funcionando
- [ ] robots.txt y sitemap.xml accesibles
- [ ] Probado en mobile y desktop
- [ ] (Opcional) .htaccess configurado

## 🆘 Problemas Comunes

### Las imágenes no cargan
- Verificar que la carpeta `images/` se subió completamente
- Verificar permisos de carpetas (755 para directorios, 644 para archivos)

### Errores 404 en archivos _next/
- Verificar que la carpeta `_next/` se subió completamente
- Verificar que la estructura de carpetas está intacta

### CSS no se aplica
- Verificar que los archivos en `_next/static/css/` existen
- Limpiar caché del navegador (Ctrl + Shift + R)

### El sitio no se ve en subdirectorio
- Verificar que todos los archivos están en `/oit-casasparticulares/`
- Verificar que no hay archivos en subcarpetas adicionales

## 📝 Notas Importantes

1. **Sin Node.js requerido**: Los archivos son HTML estático puro, no necesitas Node.js en el servidor
2. **Compatible con cualquier hosting**: Funciona en Apache, Nginx, hosting compartido, etc.
3. **Sin base de datos**: Todo es estático, no necesitas MySQL ni otras bases de datos
4. **Ligero y rápido**: Optimizado para carga rápida
5. **SEO-friendly**: Todos los metadatos incluidos

---

**✅ Deploy Ready**: La carpeta `out/` está lista para subir al hosting.

**Ubicación**: `OIT-Campa-a/out/`

**Destino en servidor**: `/public_html/oit-casasparticulares/`
