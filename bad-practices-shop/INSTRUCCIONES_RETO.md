# Reto: Refactorización con Patrones de Diseño

## 1) Contexto del ejercicio
La aplicación `Neon Shop` **funciona** (login, catálogo, carrito, checkout y administración básica), pero fue construida con **malas prácticas intencionales**.

El objetivo no es “hacerla más bonita”, sino **mejorar su diseño interno** para que sea más mantenible, extensible y fácil de probar.

---

## 2) Objetivo de aprendizaje
Al terminar, debes ser capaz de identificar problemas reales de diseño y justificar decisiones como:

- “Aquí conviene aplicar `Strategy` porque hay reglas de negocio variables.”
- “Aquí conviene aplicar `Factory` para evitar creación acoplada.”
- “Aquí conviene aplicar `Repository` o `Facade` para separar UI e infraestructura.”

---

## 3) Qué debes hacer (paso a paso)
Sigue este flujo de trabajo:

1. Ejecuta el proyecto y entiende su comportamiento actual.
2. Identifica problemas de diseño en el código.
3. Selecciona patrones de diseño adecuados para resolver esos problemas.
4. Refactoriza por pasos pequeños, verificando que todo siga funcionando.
5. Entrega código + documento técnico con justificación.

---

## 4) Problemas mínimos que debes detectar
Debes encontrar, como mínimo, estos síntomas:

- Componente demasiado grande con muchas responsabilidades.
- Estado global mutable fuera del flujo normal de React.
- Lógica duplicada (por ejemplo, descuentos y envíos).
- Condicionales extensos (`if/else`) para reglas de negocio.
- Alto acoplamiento entre interfaz, lógica y datos.
- Validaciones dispersas e inconsistentes.

---

## 5) Reglas obligatorias del reto
Para que la entrega sea válida:

1. **No rompas funcionalidades existentes.**
2. **Mantén el mismo comportamiento funcional visible** para el usuario final.
3. **No hagas reescritura total desde cero**: se evalúa refactorización, no reemplazo completo.
4. Cada cambio debe tener propósito técnico claro (no cambios cosméticos sin mejora real).

---

## 6) Patrones sugeridos (guía, no obligación)
Puedes usar uno o varios de estos patrones:

- **Strategy**: cálculo de descuentos y/o envío.
- **Factory (o Simple Factory)**: creación de reglas o servicios según tipo.
- **Repository**: encapsular acceso a datos.
- **Facade**: simplificar el acceso de la UI a casos de uso.
- **Observer / enfoque orientado a eventos**: sincronización entre carrito, stock y auditoría.

> Puedes usar otros patrones si justificas bien su elección.

---

## 7) Entregables obligatorios
Debes entregar **dos cosas**:

1. **Código refactorizado** que siga funcionando.
2. **Documento técnico breve** (1 a 2 páginas) con:
   - Problema identificado.
   - Patrón aplicado.
   - Cambio realizado.
   - Beneficio obtenido (mantenibilidad, extensibilidad, testabilidad).

Además, incluye evidencia de ejecución (capturas o breve registro de pruebas manuales).

---

## 8) Criterios mínimos de calidad técnica
Tu solución debe mostrar:

- Menor duplicación de lógica.
- Menor acoplamiento entre módulos.
- Mejor separación de responsabilidades.
- Código más legible y modular.
- Facilidad para agregar una nueva regla sin romper otras.

---

## 9) Recomendación de orden para refactorizar
Si no sabes por dónde empezar, usa este orden:

1. Extraer lógica de descuentos.
2. Extraer lógica de envío.
3. Crear capa de servicios/casos de uso.
4. Separar UI de lógica de dominio.
5. Mejorar manejo de estado compartido.
6. Limpiar y nombrar mejor módulos y funciones.
