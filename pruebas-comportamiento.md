# Pruebas de comportamiento — M&R Taller

| # | Prueba | Resultado esperado | Resultado obtenido |
|---|--------|-------------------|--------------------|
| 1 | Enviar el formulario de reserva de cita vacío | Bloqueo del envío y campos obligatorios marcados en rojo | Correcto |
| 2 | Enviar el formulario de acceso de empleados con usuario y contraseña correctos | Ocultación del formulario y visualización del panel de citas del día | Correcto |
| 3 | Hacer clic en el filtro "Carnet A2" en la página de motos nuevas | Solo se muestran las tarjetas con `data-cat="a2"` | Correcto |
| 4 | Hacer clic en una categoría (ej. "Guantes") en la página de accesorios | Solo se muestran los productos con `data-cat="guantes"` | Correcto |
| 5 | Cambiar de pestaña entre "Motos nuevas" y "Segunda mano" en el concesionario | Se oculta el panel activo y se muestra el panel correspondiente a la pestaña seleccionada | Correcto |
| 6 | Reducir el ancho de la ventana por debajo de 768 px | El menú de navegación se colapsa y aparece el botón hamburguesa | Correcto |
| 7 | Hacer clic en el botón hamburguesa con el menú colapsado | El menú desplegable se abre y el atributo `aria-expanded` pasa a `true` | Correcto |
