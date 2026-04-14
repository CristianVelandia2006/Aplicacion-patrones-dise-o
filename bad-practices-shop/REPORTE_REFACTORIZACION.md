# Reporte de Refactorización: Neon Shop

## 1. Problemas Identificados

En la versión original (`App.tsx`), el código presentaba un alto nivel de acoplamiento, baja testabilidad, y múltiples responsabilidades agrupadas en el componente principal de la interfaz visual. Se localizaron puntualmente los siguientes defectos de diseño:

- **Componente Gigante (God Object):** `App.tsx` manejaba simultáneamente estado, cálculos de negocio, manipulación de datos en memoria y renderizado de la UI.
- **Estado Mutado Globalmente:** Variables como `GLOBAL_CART`, `GLOBAL_AUDIT`, y `FAKE_DB` se encontraban flotando y eran mutadas directamente fuera del ciclo de React, creando posibles problemas de concurrencia e inestabilidad en visualizaciones.
- **Lógica Duplicada o Compleja:** Reglas de negocio para descuentos y costos de despachos se calculaban idénticamente en varias funciones (`calculateDiscount`, `placeOrder`, etc.), en ambos casos con sentencias de extensos bloques `if/else`.
- **Acoplamiento Fuerte:** No existía interposición de capas entre el acceso a los datos, los "casos de negocio" de uso y la Interfaz de UI.

## 2. Patrones Implementados y Soluciones Aplicadas

Para mantener la base de código mantenible, se incorporaron varios patrones de diseño orientados a organizar las reglas y el estado de la aplicación.

### **2.1 Pattern: Repository y Observer (Manejo de Estado Compartido)**
- **Ubicación:** `src/domain/repositories/StoreRepository.ts` y `src/presentation/hooks/useStore.ts`
- **Cambio:** Se eliminaron las variables globales mudables y se introdujo un `StoreRepository`. Todas las operaciones de datos transitan mediante este repositorio. 
- **Beneficio:** Al incorporar la habilidad de agregar `listeners` u observadores, el repositorio actualiza automáticamente a React provocando un re-render predecible cada que la orden de compra cambia o el inventario cambia.

### **2.2 Pattern: Strategy y Simple Factory (Cálculos Dinámicos)**
- **Ubicación:** `src/domain/strategies/DiscountStrategy.ts` y `src/domain/strategies/ShippingStrategy.ts`
- **Cambio:** Se segregaron los enormes bloques `if/else` en estrategias funcionales intercambiables. Por ejemplo, `Promo10Strategy`, `FreeShippingStrategy`. Se usa un _Simple Factory_ para asignar la estrategia al vuelo de acuerdo al string seleccionado en la interfaz. 
- **Beneficio:** Principio de Abierto/Cerrado (Open/Closed Principle). Para lanzar un nuevo tipo de descuento mañana, solo se necesita crear una clase paralela que implemente `DiscountStrategy` en lugar de alterar condiciones. Se elimina enteramente la duplicidad.

### **2.3 Pattern: Facade (Casos de Uso / Servicios)**
- **Ubicación:** `src/application/services/ShopFacade.ts`
- **Cambio:** Se agrupó la lógica y los casos de uso principales en un "Facade". Toda intención del usuario (ex: agregar al carro, verificar el checkout, crear productos) invoca los respectivos métodos en esta fachada en vez de enmarañarse en el click handling de React.
- **Beneficio:** Desacopla la lógica de negocio imperativa del componente de React. Hace muy sencilla la prueba de caja blanca mediante Unit Tests para esta fachada en particular, con independencia de frameworks gráficos. `App.tsx` ahora es tan solo un cliente del servicio.

## 3. Conclusión de Refactorización

Refactorizamos completamente pasando de un script de más de 400 líneas aglomerado, a un ecosistema de Clean Architecture e Inyección de dependencias funcional. El comportamiento final sigue la premisa original del demo para el usuario final pero garantiza el crecimiento escalable del propio equipo de ingeniería. No se requiere "copiar y pegar" en adiciones de reglas subsecuentes; en tanto un nuevo módulo mantenga la firma del interfaz será posible acoplarlo con facilidad.
