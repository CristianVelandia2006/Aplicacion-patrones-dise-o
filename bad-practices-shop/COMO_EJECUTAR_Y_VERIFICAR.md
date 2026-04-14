# Como ejecutar y verificar el proyecto

## Requisitos
- Node.js 20+ recomendado
- npm (incluido con Node)

## Instalacion
Desde la carpeta del proyecto:

```bash
npm install
```

## Ejecutar en modo desarrollo

```bash
npm run dev
```

Luego abre la URL que muestra Vite (normalmente `http://localhost:5173`).

## Flujo de verificacion funcional
Verifica manualmente estos casos:

1. **Login cliente**
   - Usa un email normal (ej. `alumno@mail.com`) y password cualquiera.
   - Debe cambiar el rol a `customer`.

2. **Login admin**
   - Usa email que incluya `admin` (ej. `admin@mail.com`).
   - Debe cambiar el rol a `admin`.

3. **Catalogo y carrito**
   - Agrega productos al carrito.
   - Debe bajar el stock.
   - Remueve una unidad y valida que el stock suba.

4. **Cupones**
   - Prueba `PROMO10`, `PROMO20`, `FREESHIP`, `BOOK5`.
   - Verifica cambios en descuento/envio/total.

5. **Checkout**
   - Con carrito no vacio, presiona `Place order`.
   - Debe vaciar el carrito y mostrar total de orden.

6. **Admin crear producto**
   - Solo con rol admin debe permitir crear producto.
   - El nuevo producto debe aparecer en el catalogo.

7. **Audit log**
   - Verifica que se registren acciones recientes.

## Comandos utiles adicionales
- Compilar para produccion:

```bash
npm run build
```

- Previsualizar build:

```bash
npm run preview
```

## Nota
El proyecto esta construido para funcionar con malas practicas intencionales. Si ustedes refactorizan correctamente, el comportamiento funcional debe mantenerse pero con mejor estructura interna. (OSEA SIEMPRE DEBE CORRER)
