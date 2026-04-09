# Technical Challenge: The Stock Market Dashboard (Senior React JS)

Bienvenido a la prueba técnica de **Senior React Developer**. En este reto deberás refactorizar y extender una aplicación de monitoreo de acciones que actualmente presenta diversos problemas de arquitectura y rendimiento.

## 🕒 Tiempo Estimado: 30-40 Minutos

---

## 🛠️ Escenario Actual
La aplicación 'Market Intelligence' funciona, pero ha sido desarrollada por un desarrollador junior. Tenemos los siguientes problemas detectados:
1. **Fuga de Memoria**: La aplicación consume cada vez más recursos cuanto más tiempo está abierta.
2. **Código Espagueti**: La lógica de simulación de datos está mezclada directamente en el componente visual `Dashboard.jsx`.
3. **Rendimiento Pobre**: El dashboard se renderiza por completo con cada actualización de precio, incluso si las métricas no han cambiado.

---

## 🚀 Tareas a Realizar

### Tarea 1: Refactorización a Custom Hook (Modernización)
Extrae toda la lógica de simulación de precios y manejo del estado de las acciones del componente `Dashboard.jsx` hacia un Custom Hook llamado `src/hooks/useMarketData.js`.
- El hook debe devolver la lista de stocks y cualquier metadato necesario.
- **Crítico**: Debes identificar y corregir el **Memory Leak** causado por el `setInterval`.

### Tarea 2: Feature Request - Volatility Alert
Crea un nuevo componente funcional llamado `src/components/VolatilityAlert.jsx`.
- Debe recibir la lista de `stocks` por props.
- El componente debe mostrar un banner de alerta (diseño libre con Tailwind, color rojo/ámbar) **solo si** al menos una acción ha tenido un cambio de precio (subida o bajada) mayor al **5%** en la última actualización.
- Si no hay alertas, el componente no debe renderizar nada o renderizar un estado vacío discreto.

### Tarea 3: Optimización de Rendimiento (Punto Senior)
- Utiliza `React.memo` en el componente `VolatilityAlert` para asegurar que el banner no se re-renderice innecesariamente a menos que la condición de alerta cambie.
- Identifica cálculos costosos en el cuerpo de `Dashboard.jsx` y optimízalos usando `useMemo`.

---

## 🎯 ¿Qué evaluamos?
- **Domain Knowledge**: Uso correcto de hooks (`useEffect`, `useMemo`, `useCallback`).
- **Arquitectura**: Capacidad para separar lógica de negocio de la UI.
- **Atención al Detalle**: Resolución del memory leak (limpieza de intervalos).
- **Clean Code**: Nombramiento de variables y estructura de archivos.
- **Aesthetics**: Uso de Tailwind CSS para mantener la consistencia visual del dashboard.

---

## 🏁 Instrucciones de Ejecución
1. Instala dependencias: `npm install`
2. Inicia el servidor de desarrollo: `npm run dev`
3. Abre la consola del navegador para observar los logs de renderizado.

¡Mucho éxito!
