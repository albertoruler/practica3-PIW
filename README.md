# ANEBRIJAZON - Práctica 3 PIW - Alberto OG

Tienda online hecha con React para gestionar productos, favoritos y carrito de compra. Una app moderna con buscador en tiempo real y estado global usando Context API.

## ¿Qué hace la app?

- **Catálogo de productos**: Muestra todos los productos en un grid responsive
- **Búsqueda instantánea**: Busca por nombre mientras escribes
- **Favoritos**: Guarda los productos que te gustan
- **Carrito**: Añade productos al carrito y controla cantidades
- **Ver detalles**: Entra en cada producto para ver toda la información
- **Contador en navbar**: Suma automática de favoritos y carrito
- **Responsive**: Funciona en móvil, tablet y desktop

## Quick Start

### Instalación

```bash
cd practica3-PIW
npm install
```

### Ejecutar en local

```bash
npm run dev
```

Se abre automáticamente en `http://localhost:5173`

### Build para producción

```bash
npm run build
```

## Cómo funciona

### Las Páginas

**Home** - El catálogo  
Ves todos los productos, buscas lo que quieres, añades a favoritos o ves más detalles.

**Favoritos** - Tus productos guardados  
Todos los artículos que marcaste con el corazón. De aquí puedes ver detalles o meterlos al carrito directamente.

**Carrito** - Compras pendientes  
Ajusta cantidades, elimina productos o vacía todo. Ve el total en la parte de abajo.

**Detalle** - Vista completa de un producto  
Foto grande, descripción, marca, stock disponible y dos botones para guardar en favoritos o compartir en carrito.

### El Navbar

En la barra superior ves:
- Nombre de la tienda
- Botones para navegar entre secciones
- Contador de favoritos y carrito
- Badge con el número total de items

## Estructura de carpetas

```
src/
├── pages/          # Las 4 páginas principales
├── components/     # Navbar, ProductCard, etc
├── context/        # ProductContext y CartContext
├── services/       # Llamadas a la API
├── styles/         # Estilos CSS
└── App.tsx         # Componente raíz
```

## Lo técnico (pero explicado)

### Context API para el estado global

Hay dos contextos:
- **ProductContext**: Maneja los favoritos
- **CartContext**: Maneja el carrito

Así evitamos pasar props por toda la app. Simplemente usamos `useProductContext()` o `useCartContext()` donde necesitemos.

### ProductCard reutilizable

El mismo componente se usa en Home, Favoritos y Detalle. Solo recibe el producto y los callbacks que necesita. Mucho más limpio.

### Llamadas a la API

Usamos DummyJSON (es gratis y tiene bastantes productos). El servicio de API centraliza todas las consultas en un mismo sitio.

## Stack

- **React 18**: La librería principal
- **TypeScript**: Para no liarnos con tipos
- **Vite**: Para que vaya rapidísimo
- **CSS vanilla**: Nada de frameworks, CSS puro
- **DummyJSON**: API de productos

## Colores

- 🔴 **Rojo** (#dc2626): Botones de acción importantes (eliminar, etc)
- 🔵 **Azul** (#2563eb): Precios, categorías, navegación
- 🟢 **Verde** (#10b981): "Añadir al carrito"
- 🟠 **Naranja** (#f59e0b): "Añadir a favoritos"

## API

Todos los datos vienen de https://dummyjson.com:
- `/products` - Todos los productos
- `/products/search?q=` - Búsqueda
- `/products/{id}` - Detalles de un producto
