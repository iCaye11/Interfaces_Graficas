# Mi Lista de Compra

Aplicación web para gestionar una lista de la compra, desarrollada como proyecto
de interfaces gráficas.

## Tecnologías

- **React 18** con hooks
- **Vite** como bundler
- **Tailwind CSS** para los estilos
- **lucide-react** para los iconos

## Cómo arrancar

```bash
cd LaLista
npm install
npm run dev
```

Luego abre la URL que te indique la terminal (normalmente http://localhost:5173).

## Estructura del proyecto

```
LaLista/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                    · punto de entrada
    ├── App.jsx                     · componente raíz, compone la UI
    ├── index.css                   · Tailwind + animaciones
    ├── hooks/
    │   └── useListaCompra.js       · TODA la lógica (añadir, eliminar, filtros, estadísticas…)
    └── components/
        ├── Cabecera.jsx            · título y subtítulo
        ├── FormularioAñadir.jsx    · input + botón para añadir
        ├── MensajeFeedback.jsx     · avisos (error / éxito / info)
        ├── BarraEstadisticas.jsx   · contador total, barra de progreso, botón vaciar
        ├── FiltrosLista.jsx        · Todos / Pendientes / Comprados
        ├── ListaProductos.jsx      · renderiza la lista o el estado vacío
        ├── ItemProducto.jsx        · cada producto individual
        └── EstadoVacio.jsx         · mensaje cuando no hay productos
```

La clave del diseño del código está en separar **lógica** de **vista**:
todo el comportamiento está en el hook `useListaCompra`, y los componentes son
puramente visuales. Esto hace el código más legible y fácil de mantener.

## Funcionalidades

### Obligatorias
- Añadir productos desde un campo de texto (botón o tecla Enter)
- Ver todos los productos en una lista
- Eliminar un producto seleccionado

### Opcionales 
- Marcar productos como comprados (se tachan)
- Vaciar toda la lista con confirmación
- Contador total + pendientes + comprados + barra de progreso %
- Validación: no permite productos vacíos ni repetidos
- Filtros: Todos / Pendientes / Comprados
- Diseño cuidado con tipografía Fraunces (serif) + Inter (sans)

## Datos

Los datos se guardan **en memoria** (estado de React). Al recargar la página
se reinicia la lista a los productos de ejemplo, tal como permite el enunciado.
