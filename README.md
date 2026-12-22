# Nexo Gestión

Prototipo interactivo de gestión comercial para un negocio argentino ficticio. Diseñado para escritorio y móvil con HTML, CSS y JavaScript, sin dependencias externas.

![Panel de Nexo con indicadores de ingresos, distribución de ventas y últimas operaciones](preview.png)

## Probar la demo

Abrí `index.html` en el navegador. No necesitás instalar paquetes, iniciar un servidor ni crear una cuenta.

1. Elegí **Nueva venta** y registrá una unidad de Auriculares Nova.
2. Comprobá el cambio en los ingresos y abrí el detalle desde el número de venta.
3. En **Productos**, verificá que el stock pasó de 24 a 23.
4. Buscá un cliente con **Ctrl K** o **⌘ K**. En **Reportes**, cambiá el período y exportá los movimientos en CSV.

La demo usa datos ficticios en pesos argentinos. Las ventas se guardan solo en memoria hasta recargar la página. El acceso desde el avatar **VM** es una muestra visual, no un sistema de autenticación. No se procesan pagos.

## Decisiones de diseño

- **Venta desde el resumen:** el formulario muestra disponibilidad y total sin abandonar la pantalla.
- **Lectura en móvil:** las tablas se convierten en fichas con etiquetas. El menú se pliega para priorizar los datos.
- **Comparación temporal:** los ingresos y el ticket promedio solo incluyen ventas pagadas; las cantidades incluyen también las pendientes.
- **Consistencia:** la sección **Guía de estilos** muestra la paleta, la tipografía y los estados de los componentes.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura, navegación y diálogos |
| `styles.css` | Variables visuales, componentes y adaptación responsive |
| `app.js` | Datos de ejemplo, vistas, gráficos SVG, filtros y flujo de venta |

Para publicar como sitio estático, conservá estos archivos en el mismo directorio, con `index.html` en la raíz del sitio.
