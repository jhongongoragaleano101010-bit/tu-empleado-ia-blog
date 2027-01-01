---
title: "Fórmulas de Excel con ChatGPT: 8 prompts para tu negocio (2027)"
description: Pide fórmulas de Excel a ChatGPT gratis y que te salgan bien a la primera. 8 prompts para inventario, fiados, precios y caja, con ejemplos y errores comunes.
date: 2027-01-01
keywords: formulas de excel con chatgpt, chatgpt para excel, formulas de excel para negocio, prompts para excel, excel con inteligencia artificial
pin_titulo: "Fórmulas de Excel con ChatGPT para tu negocio"
pin_descripcion: "8 prompts para copiar y pedirle a ChatGPT fórmulas de inventario, fiados, precios y cuadre de caja en Excel, con ejemplos en pesos."
---

Para que ChatGPT te dé una fórmula de Excel que funcione a la primera, dile tres cosas: **que tu Excel está en español**, **en qué columnas están tus datos** (con una fila de ejemplo) y **en qué celda quieres el resultado**. Sin eso te responde con funciones en inglés o con comas donde tu Excel pide punto y coma, y te sale error. Abajo tienes el prompt base, 8 prompts listos para un negocio pequeño, ejemplos resueltos con números y los errores que más se repiten.

## Qué puedes hacer gratis (y qué no)

Con la cuenta gratis de ChatGPT puedes pedir fórmulas escribiendo en el chat todas las veces que quieras, dentro de los límites normales del plan. También puedes **subir el archivo**: según el centro de ayuda de OpenAI, el plan gratis permite hasta 3 archivos al día (menos en horas de mucha demanda) y hojas de cálculo de hasta unos 50 MB.

OpenAI también tiene **ChatGPT para Excel y Google Sheets**, una barra lateral dentro de la hoja que crea plantillas, explica fórmulas y corrige errores. Su página de ayuda dice que está disponible en el plan gratis y en Go, con límites de uso, y que las macros (VBA) no son del todo compatibles.

Si no quieres subir tu archivo, no pasa nada: para pedir una fórmula basta con describir las columnas. Además es lo más seguro, porque **no deberías pegar cédulas, teléfonos ni deudas con nombre propio** de tus clientes en ningún chat. Cambia los nombres por "Cliente 1", "Cliente 2".

## El prompt base que sirve para cualquier fórmula

Copia esto, llena los corchetes y úsalo cada vez:

```
Tengo Excel en español (Colombia), así que usa los nombres de las funciones en español y separa los argumentos con punto y coma.
Mis datos están en la hoja [nombre de la hoja], desde la fila 2 hasta la fila [última fila].
Columnas: A = [qué hay], B = [qué hay], C = [qué hay].
Ejemplo de una fila: [A2 = ..., B2 = ..., C2 = ...].
Quiero en la celda [celda] una fórmula que [lo que quieres saber, en palabras normales].
Dame solo la fórmula, explícame en 3 líneas qué hace cada parte y dime qué pasa si una celda está vacía.
```

Lo de "qué pasa si una celda está vacía" evita la mitad de los errores: ChatGPT suele añadir un SI.ERROR o un SI(A2="";"";...) para que la hoja no se llene de #N/D.

Si tu Excel es en inglés, cambia la primera línea por "Tengo Excel en inglés". Y si al pegar la fórmula te sale error de inmediato, prueba cambiar los punto y coma por comas: depende de la configuración regional de tu computador, así que verifica en el tuyo.

## 8 prompts listos para un negocio pequeño

Son los cálculos que más se hacen a mano en una tienda, un emprendimiento de comida o un negocio de servicios. Cambia las letras de columna por las tuyas.

### 1. Alerta de inventario bajo

```
[Prompt base] Columnas: A = producto, B = unidades en existencia, C = mínimo que debo tener.
Quiero en D2 una fórmula que diga "PEDIR" si B2 es menor que C2 y "OK" si no, y que la pueda arrastrar hacia abajo.
```

Lo que deberías recibir: `=SI(B2<C2;"PEDIR";"OK")`. Si tienes 3 paquetes de arroz y el mínimo es 5, sale **PEDIR**.

### 2. Cuántos productos hay que pedir

```
[Prompt base] Con la misma tabla, quiero en F1 una fórmula que cuente cuántas filas dicen "PEDIR" en la columna D.
```

Respuesta esperada: `=CONTAR.SI(D2:D200;"PEDIR")`.

### 3. Precio de venta con el margen que quieres ganar

```
[Prompt base] Columnas: A = producto, B = costo unitario en pesos, C = margen que quiero ganar sobre el precio de venta (por ejemplo 30 %).
Quiero en D2 el precio de venta redondeado hacia arriba a la centena más cercana.
```

Respuesta esperada: `=REDONDEAR.MAS(B2/(1-C2);-2)`.

**Ejemplo resuelto:** una empanada te cuesta $2.000 y quieres ganar el 30 % del precio. 2.000 ÷ 0,70 = $2.857, que redondeado da **$2.900**. De esos $2.900, te quedan $900 (31 %).

Ojo con el error más común aquí: multiplicar el costo por 1,3. Eso da $2.600, y tu ganancia real es $600 de $2.600, o sea **23 %, no 30 %**. Si ya te pasó, revisa tus precios; en el artículo sobre [cómo llevar las cuentas de un negocio pequeño](/tu-empleado-ia-blog/blog/cuentas-de-un-negocio-pequeno/) está el paso a paso para saber si de verdad estás ganando.

### 4. Días que lleva un fiado sin pagar

```
[Prompt base] Columnas: A = cliente, B = fecha en que fió, C = valor, D = "SÍ" si ya pagó.
Quiero en E2 los días que lleva sin pagar contados hasta hoy, y que quede vacío si en D dice "SÍ".
```

Respuesta esperada: `=SI(D2="SÍ";"";HOY()-B2)`. Si la columna sale con una fecha rara en vez de un número, ponle formato "Número" a la columna E.

**Ejemplo:** alguien te fió $45.000 el 10 de diciembre de 2026. Al 1 de enero de 2027 lleva **22 días**.

### 5. Total que te deben los clientes atrasados

```
[Prompt base] Con la tabla de fiados, quiero en G1 la suma de la columna C solo para los que llevan más de 15 días sin pagar.
```

Respuesta esperada: `=SUMAR.SI(E2:E300;">15";C2:C300)`.

### 6. Traer el precio de una lista sin buscarlo a mano

```
[Prompt base] En la hoja "Precios" tengo A = código y B = precio. En la hoja "Ventas" escribo el código en A2.
Quiero en B2 de "Ventas" el precio de ese código. Si no existe, que diga "NO ESTÁ". Dime si conviene BUSCARX o BUSCARV según la versión de Excel.
```

Respuesta esperada: `=BUSCARX(A2;Precios!A:A;Precios!B:B;"NO ESTÁ")`. BUSCARX existe en Excel 2021, Microsoft 365, Excel para la web y Google Sheets; en versiones más viejas ChatGPT te dará la versión con BUSCARV y SI.ERROR.

### 7. Ventas de un producto en un mes

```
[Prompt base] Columnas: A = fecha, B = producto, C = valor vendido.
Quiero en F2 el total vendido del producto que escriba en E2, solo en el mes de enero de 2027.
```

Respuesta esperada: `=SUMAR.SI.CONJUNTO(C:C;B:B;E2;A:A;">="&FECHA(2027;1;1);A:A;"<"&FECHA(2027;2;1))`. Fíjate en el último criterio: "menor que el 1 de febrero" incluye las ventas del 31 de enero a cualquier hora.

### 8. Cuadre de caja del día

```
[Prompt base] Columnas: A = fecha, B = tipo ("ENTRADA" o "SALIDA"), C = valor.
En F1 está la base con la que abrí la caja y en F2 la fecha del día.
Quiero en F3 cuánta plata debería haber en la caja al cierre de ese día.
```

Respuesta esperada: `=F1+SUMAR.SI.CONJUNTO(C:C;A:A;F2;B:B;"ENTRADA")-SUMAR.SI.CONJUNTO(C:C;A:A;F2;B:B;"SALIDA")`. Cuentas los billetes, comparas con F3 y la diferencia es tu faltante o sobrante.

## Errores comunes y cómo arreglarlos

| Lo que ves | Por qué pasa | Qué hacer |
|---|---|---|
| #¿NOMBRE? | La fórmula vino con funciones en inglés (IF, SUMIF) o con un nombre mal escrito | Repite el prompt diciendo "Excel en español" |
| Excel dice que hay un problema con la fórmula apenas la pegas | Separador equivocado (coma o punto y coma) | Cambia todos los ; por , o al revés |
| #N/D al buscar un precio | El código tiene espacios de más o está guardado como texto | Pídele a ChatGPT la fórmula con ESPACIOS() o que convierta el texto a número |
| Al arrastrar, los resultados se dañan | El rango se movió porque le faltan los signos $ | Pide "con referencias absolutas en el rango de búsqueda" |
| La suma da 0 | Los valores se pegaron como texto (se ven alineados a la izquierda) | Selecciona la columna y usa "Convertir en número" |
| La fórmula funciona, pero el resultado no cuadra | ChatGPT entendió otra cosa | Haz el cálculo a mano en 2 filas y compáralo antes de confiar |

Cuando algo falle, no empieces de cero. Pégale a ChatGPT la fórmula y el error exacto: "Esta fórmula me da #N/D en la fila 8, donde el código es 0045. ¿Qué la causa?". Casi siempre lo arregla en el segundo intento.

## Cómo sacarle más provecho

- **Pídele que te explique, no solo que te dé.** "Explícame la fórmula como si nunca hubiera usado Excel". En dos o tres semanas ya escribes las sencillas tú solo.
- **Pídele la tabla completa.** "Hazme una tabla de inventario con estas columnas y dime qué fórmula va en cada una". Te ahorra armarla desde cero, igual que con una [plantilla de cotización](/tu-empleado-ia-blog/blog/como-hacer-una-cotizacion/).
- **Prueba siempre en una copia.** Guarda el archivo con otro nombre antes de pegar fórmulas que cambian muchas filas.
- **Si no sabes qué plan te conviene**, en la comparación de [ChatGPT gratis, Go o Plus](/tu-empleado-ia-blog/blog/chatgpt-gratis-go-o-plus/) verás qué cambia entre uno y otro. Para fórmulas del día a día, el gratis alcanza.

Empieza hoy con una sola hoja: la de fiados o la de inventario. Copia el prompt base, describe tus columnas y pega la primera fórmula. Cuando veas que funciona, sigue con la siguiente.

## Preguntas frecuentes

### ¿ChatGPT gratis sirve para hacer fórmulas de Excel?

Sí. Para pedir fórmulas solo tienes que escribir en el chat, y eso entra en el plan gratis. Si quieres subir tu archivo, el plan gratis permite hasta 3 archivos al día.

### ¿Por qué ChatGPT me da fórmulas que no funcionan en mi Excel?

Casi siempre es porque vienen en inglés o con el separador equivocado. Dile desde el principio que tu Excel está en español y que use punto y coma. Si aun así falla, cambia los ; por ,.

### ¿Sirve también para Google Sheets?

Sí. Cambia "Excel" por "Google Sheets en español" en el prompt. La mayoría de funciones se llaman igual (SI, CONTAR.SI, SUMAR.SI.CONJUNTO, BUSCARX).

### ¿Es seguro subir mi archivo de ventas a ChatGPT?

Sube solo lo necesario y quita antes los datos personales de tus clientes (nombres, cédulas, teléfonos). Para la mayoría de fórmulas basta con describir las columnas y dar una fila de ejemplo inventada.

### ¿Qué hago si no sé qué función necesito?

No hace falta saberlo. Describe lo que quieres en palabras normales ("quiero saber cuánto me deben los que llevan más de 15 días") y pídele que te diga qué función usó y por qué.
