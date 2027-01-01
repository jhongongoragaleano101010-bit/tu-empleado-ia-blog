---
title: "Cómo llevar las cuentas de un negocio pequeño: 4 plantillas"
description: Cómo llevar las cuentas de un negocio pequeño sin ser contador: cuaderno de caja, costo por producto, flujo de caja y fiados, con fórmulas de Excel.
date: 2026-12-19
keywords: como llevar las cuentas de un negocio, flujo de caja negocio pequeño, cuaderno de caja, plantilla de cuentas para negocio
producto: Deja de enredarte con las cuentas del negocio
precio: $14.900
producto_resumen: 7 plantillas con fórmulas para caja diaria, costos y precios, inventario con alerta, flujo de caja de 4 semanas, fiados y cierre del mes.
---

Para llevar las cuentas de un negocio pequeño necesitas tres cosas: separar la plata del negocio de la de la casa, anotar todos los días lo que entra y lo que sale en un cuaderno de caja, y saber cuánto te cuesta cada producto. Con eso ya sabes si ganas o pierdes. Después sumas un flujo de caja para ver venir los pagos grandes.

No es contabilidad formal ni asesoría de impuestos: es la organización básica que te dice cómo va tu negocio. Para facturación electrónica o impuestos, consulta con un contador o con la DIAN.

## 1. Separa la plata y ponte un sueldo

El error más común es pagar el mercado con la plata de la caja y luego no saber si el negocio dio. La solución es tratar al negocio como otra persona: tiene su plata y te paga un sueldo a ti.

- Abre una cuenta, un bolsillo en tu billetera digital o una caja física solo para el negocio.
- Ponte un sueldo fijo y págatelo siempre el mismo día.
- Si sacas plata para algo de la casa, anótalo como "retiro del dueño".

Para calcular cuánto te puedes pagar, haz esta cuenta (números de ejemplo):

| Concepto | Valor |
|---|---|
| Ventas del mes | $4.800.000 |
| Costo de lo vendido | − $2.400.000 |
| Gastos fijos (arriendo, servicios, transporte) | − $900.000 |
| Lo que queda | $1.500.000 |
| Imprevistos (10%) | − $150.000 |
| **Sueldo posible al mes** | **$1.350.000** |

Si ese sueldo te da muy bajo, ya sabes dónde está el problema: el precio o los gastos fijos.

## 2. El cuaderno de caja diario

Si solo vas a llevar una cosa, que sea esta. Cinco minutos al cerrar y sabes exactamente cuánta plata hay.

| Fecha | Concepto | Entra | Sale | Saldo |
|---|---|---|---|---|
| 01-ene | Saldo inicial | | | $200.000 |
| 01-ene | Ventas (efectivo) | $185.000 | | $385.000 |
| 01-ene | Ventas (Nequi) | $96.000 | | $481.000 |
| 01-ene | Compra a proveedor | | $140.000 | $341.000 |
| 02-ene | Retiro del dueño | | $50.000 | $291.000 |

En Excel o Google Sheets, con fecha en A, concepto en B, entradas en C, salidas en D y saldo en E:

```
E3: =E2+C3-D3        (arrástrala hacia abajo)
Total del mes que entró: =SUMA(C:C)
Total del mes que salió: =SUMA(D:D)
Retiros del dueño: =SUMAR.SI(B:B;"Retiro del dueño";D:D)
```

En Colombia Excel y Sheets suelen separar con punto y coma. Si la fórmula te sale con error, cambia los `;` por comas. Si necesitas otra fórmula (inventario, fiados atrasados, precios), aquí tienes [8 prompts para pedir fórmulas de Excel con ChatGPT](/tu-empleado-ia-blog/blog/formulas-de-excel-con-chatgpt/).

Tres reglas para que cuadre:

- Anota el mismo día. Al tercer día ya no te acuerdas.
- Separa efectivo y transferencias en renglones distintos, así cuadras cada uno por aparte.
- Escribe siempre igual el mismo concepto ("Compra a proveedor", no a veces "pago a don Luis"), para que las sumas por concepto funcionen.

Al cerrar, cuenta el efectivo y compáralo con el saldo. Si hay un faltante pequeño todos los días, casi siempre es un fiado o una compra sin anotar.

## 3. Cuánto te cuesta cada producto

Si no sabes el costo de lo que vendes, puedes vender mucho y ganar poco. Ejemplo resuelto con una empanada (precios de ejemplo, pon los tuyos):

| Insumo | Compra | Por empanada | Costo |
|---|---|---|---|
| Masa | $5.000 por 1.000 g | 40 g | $200 |
| Relleno | $24.000 por 1.500 g | 50 g | $800 |
| Aceite | $12.000 por 3.000 ml | 15 ml | $60 |
| Servilleta y bolsa | $10.000 por 200 | 1 | $50 |
| **Total** | | | **$1.110** |

Para poner el precio con un margen real, divide el costo entre (1 − margen):

```
Precio = costo ÷ (1 − margen)
Con margen de 60%: $1.110 ÷ 0,40 = $2.775 → cobras $2.800 o $3.000
En Excel: =B6/(1-0,6)
```

¿Por qué no sumarle 60% al costo? Porque $1.110 + 60% = $1.776, y ahí tu ganancia es apenas 37% de lo que cobras.

Y para saber cuántas necesitas vender: **gastos fijos ÷ ganancia por unidad**. Con $900.000 de gastos fijos y $1.890 de ganancia por empanada (vendida a $3.000), necesitas 476 al mes, unas 16 al día. Todo lo que pase de ahí es ganancia. Si quieres profundizar en precios para clientes, mira [cómo hacer una cotización](/tu-empleado-ia-blog/blog/como-hacer-una-cotizacion/).

## 4. Flujo de caja: ver venir el arriendo

El cuaderno mira hacia atrás; el flujo de caja, hacia adelante. Es clave en meses flojos como enero, cuando bajan las ventas pero el arriendo no espera.

| Concepto | Semana 1 | Semana 2 | Semana 3 |
|---|---|---|---|
| Saldo al empezar | $600.000 | $530.000 | −$30.000 |
| + Ventas esperadas | $900.000 | $950.000 | $1.050.000 |
| + Cobros de fiados | $50.000 | $40.000 | $0 |
| − Proveedores | $520.000 | $500.000 | $550.000 |
| − Arriendo y servicios | $0 | $700.000 | $0 |
| − Sueldo del dueño | $300.000 | $300.000 | $300.000 |
| − Otros gastos | $200.000 | $50.000 | $0 |
| **= Saldo al terminar** | **$530.000** | **−$30.000** | **$170.000** |

La semana 2 queda en rojo porque coinciden arriendo y proveedores. Verlo con anticipación te deja reaccionar: pagar el arriendo en dos partes, pedir unos días más al proveedor o comprar menos inventario la semana anterior. Para enero, también te sirven estas [promociones para vender en enero](/tu-empleado-ia-blog/blog/promociones-para-vender-en-enero/).

Fórmula del saldo final, si las filas van de la 2 a la 9: `=B2+B3+B4-B5-B6-B7-B8`. Y una alerta: `=SI(B9<0;"OJO: falta plata";"OK")`.

## Los fiados también son cuentas

Lleva una lista con cliente, fecha, valor, abonos y lo que debe. Reglas que evitan peleas:

- Tope por cliente y plazo fijo (8 o 15 días).
- Nadie saca fiado nuevo con uno vencido.
- Manda un mensaje con el valor en el momento de fiar.

Mensaje de cobro amable, listo para copiar:

```
¡Hola, [nombre]! Te recuerdo con cariño el saldo de $[valor] de la compra del [fecha]. Puedes pagar por [medio de pago] o pasar por la tienda. ¡Gracias por ser cliente!
```

## Preguntas frecuentes

### ¿Cómo llevar las cuentas de un negocio pequeño en un cuaderno?

Haz cinco columnas: fecha, concepto, entra, sale y saldo. Anota cada movimiento el mismo día y al cerrar compara el saldo con el efectivo que cuentas. Es lo mismo que en Excel, solo que sumas a mano.

### ¿Qué es el flujo de caja de un negocio?

Es una tabla que proyecta, semana a semana, cuánta plata vas a tener según las ventas que esperas y los pagos que vienen. Sirve para ver con anticipación si te va a faltar para el arriendo o los proveedores.

### ¿Cuánto me debo pagar como dueño de un negocio?

Lo que quede después de restar a las ventas el costo de lo vendido, los gastos fijos y un colchón para imprevistos. Si con eso el sueldo te da muy bajo, revisa precios y gastos antes de subirlo.

### ¿Cómo calculo el precio de venta de un producto?

Saca el costo directo (insumos y empaque por unidad) y divídelo entre (1 − el margen que quieres). Con un costo de $1.110 y margen de 60%, el precio es $2.775.

### ¿Necesito contador para llevar las cuentas?

Para el día a día no: con un cuaderno o una hoja de cálculo basta. Para impuestos, facturación electrónica o temas legales sí conviene un contador.

Empieza hoy con el cuaderno de caja y no hagas nada más durante dos semanas. Cuando ya sea costumbre, saca el costo de tus cinco productos principales y arma el flujo de las próximas cuatro semanas.

Si quieres guardar una parte de la ganancia cada semana, el [reto de ahorro de 52 semanas en pesos colombianos](/tu-empleado-ia-blog/blog/reto-de-ahorro-52-semanas-2027/) te da montos y fechas para todo 2027.
