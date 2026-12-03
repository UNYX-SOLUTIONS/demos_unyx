# Documento master \| UNYX ERP --- ALTOSA

**Versión 2.0 · Plan maestro final de ejecución · 03 diciembre 2026**

## 1. Propósito y alcance

Planificar desde cero el desarrollo de Pedidos, Bodega y Logística, el núcleo transversal y el portal comercial de seguimiento. Fuente rectora: UNYX ERP Altosa Pedidos Bodega Logística v2.0 (septiembre 2026); complemento: Estructura Funcional Altosa v1.0. Los códigos P, B, L, G y D conservan la nomenclatura original; C recupera la nomenclatura de v1 para las cinco áreas transversales. Las tareas técnicas, dependencias y criterios son propuestas de ejecución, no nuevos compromisos comerciales.

Flujo: Kommo/origen comercial → pedido → validación → reserva → picking → listo para despacho → programación → despacho → en ruta → entrega o incidencia → cierre. Contífico es la fuente maestra de inventario y debe registrar las operaciones de pedidos, reservas y movimientos que correspondan; capacidad API y semántica pendientes de verificación. El expediente es único. No se incluye GPS, flota, optimización de rutas, WMS avanzado, compras, comisiones, importaciones, proyectos, BI general ni personas. QR queda como evolución futura.

## 2. Portal comercial y gestión de trabajo

Landing estática, responsive, identidad UNYX y logo ALTOSA. Navegación: Inicio, Módulos, Diseños, Seguimiento, Validaciones. Mostrar etapa 1 con objetivo 15/12/2026 y etapa 2 Logística sin fecha; distinguir presentado de aprobado por correo. Hero: «Una operación conectada, desde el pedido hasta la entrega». Presentar beneficios, flujo transversal y alcance de cada módulo; galería de capturas reales identificadas por código y versión, diferenciando prototipo de software operativo. Seguimiento mediante Notion publicado y embebido, sin API ni n8n. Usar iframe generado por Notion si está disponible; alternativa: enlace a la página publicada. No mostrar porcentajes ficticios ni fechas no aprobadas.

**Dos bases Notion:** privada de ejecución (tareas y subtareas, estimaciones, notas técnicas, defectos) y pública de entregables (solo información autorizada). Actualización manual del resumen público al cambiar un hito o en revisión semanal; evita publicar la base privada. Una vista filtrada u ocultar propiedades no garantiza confidencialidad. No incluir datos de clientes finales, credenciales ni notas internas. Verificar exposición en incógnito, subpáginas y metadatos; desactivar indexación si está disponible. El enlace público no es autenticación.

## 3. Modelo de planificación

Jerarquía: bloque → tarea/entregable → subtarea ejecutable. Cada subtarea tiene ID estable (p. ej. PED-01.01), padre, responsable único, estado, estimación, fechas, dependencias y evidencia. Campos adicionales: prioridad, código funcional, tipo (diseño/frontend/backend/integración/prueba/gestión), criterio de aceptación, bloqueo, última actualización. Estados: Pendiente, En curso, Bloqueado, En revisión, Completado. Todos parten de Pendiente; responsables por módulo y fecha objetivo definidos; asignaciones transversales y fechas individuales por confirmar. No confundir estados de desarrollo con estados operativos del ERP.

Vistas privadas: backlog por módulo, mis tareas, tablero por estado, bloqueos, cronograma, revisión QA. Vistas públicas: general, por módulo, próximas entregas y validaciones ALTOSA. El padre se completa cuando todas sus subtareas obligatorias cumplen el criterio y existe evidencia revisada. Para medir avance inicial, usar subtareas completadas / subtareas aplicables; mostrar como avance de actividades, no de esfuerzo. Si se estiman horas, ponderar por esfuerzo planificado. No contar padres y subtareas simultáneamente.

## 4. Backlog maestro

Inventario actualizado: **81 tareas y 348 subtareas** en 12 bloques.

Asignación heredada: PED → Misael Bohórquez; BOD → Ismael Yumipanta; PRY y UX → Jhonston Benjumea. Fecha objetivo PED/BOD: 15/12/2026. LOG: etapa 2 sin fecha ni técnico confirmado. Las tareas compartidas necesarias se priorizan en etapa 1; sus responsables específicos se confirman en planificación.

El servicio Contífico debe ser compartido, con control de concurrencia, referencias externas, idempotencia, conciliación y tratamiento de resultados inciertos. No convertir una reserva en salida física sin regla aprobada. Si la API no soporta una operación, registrar bloqueo y acordar alternativa con ALTOSA.

Cada tarea incluye subtareas numeradas, dependencia de referencia y criterio de aceptación. Las dependencias son puertas de cierre, no impiden diseñar o preparar trabajo en paralelo. Los técnicos deben estimar y subdividir actividades complejas antes de ejecutarlas. Las tareas de interfaz requieren diseño aprobado, API cuando corresponda, estados de carga/error/vacío, permisos y pruebas; estos requisitos aplican aunque no se repitan en cada fila.

### PRY --- Gestión del proyecto

**PRY-01 · Definir línea base**

Dependencias: ---.\
Criterio de aceptación: Alcance versionado y aprobado.

-   [ ] PRY-01.01 --- Consolidar v2 y reglas complementarias v1.
-   [ ] PRY-01.02 --- Registrar exclusiones.
-   [ ] PRY-01.03 --- Aprobar alcance con ALTOSA.

**PRY-02 · Organizar ejecución**

Dependencias: PRY-01.\
Criterio de aceptación: Backlog priorizado y responsables asignados.

-   [ ] PRY-02.01 --- Crear responsables por rol.
-   [ ] PRY-02.02 --- Estimar esfuerzo por tarea.
-   [ ] PRY-02.03 --- Definir dependencias y fechas.
-   [ ] PRY-02.04 --- Acordar revisión semanal.

**PRY-03 · Control de cambios**

Dependencias: PRY-01.\
Criterio de aceptación: Cambios trazables y aprobados.

-   [ ] PRY-03.01 --- Registrar solicitudes.
-   [ ] PRY-03.02 --- Evaluar impacto en costo y plazo.
-   [ ] PRY-03.03 --- Solicitar aprobación.
-   [ ] PRY-03.04 --- Actualizar línea base.

### WEB --- Landing y Notion

**WEB-01 · Diseñar landing comercial**

Dependencias: PRY-01.\
Criterio de aceptación: Prototipo comercial aprobado.

-   [ ] WEB-01.01 --- Definir navegación Inicio, Módulos, Diseños, Seguimiento y Validaciones.
-   [ ] WEB-01.02 --- Preparar hero y beneficios.
-   [ ] WEB-01.03 --- Representar flujo pedido a entrega.
-   [ ] WEB-01.04 --- Crear secciones Pedidos, Bodega y Logística.

**WEB-02 · Construir landing**

Dependencias: WEB-01.\
Criterio de aceptación: Landing responsive sin funcionalidades ficticias.

-   [ ] WEB-02.01 --- Implementar HTML/CSS o frontend estático.
-   [ ] WEB-02.02 --- Adaptar a móvil y escritorio.
-   [ ] WEB-02.03 --- Incorporar identidad UNYX y logo ALTOSA.
-   [ ] WEB-02.04 --- Crear galería por módulo con capturas reales y estado de diseño.

**WEB-03 · Crear tablero público Notion**

Dependencias: PRY-01.\
Criterio de aceptación: Tablero sin datos internos.

-   [ ] WEB-03.01 --- Crear base exclusiva de información publicable.
-   [ ] WEB-03.02 --- Configurar código, tarea, módulo, estado, fecha, responsable autorizado y evidencia.
-   [ ] WEB-03.03 --- Crear vistas general, por módulo y Kanban.
-   [ ] WEB-03.04 --- Cargar entregables y validaciones públicas.

**WEB-04 · Embeber seguimiento**

Dependencias: WEB-02, WEB-03.\
Criterio de aceptación: Seguimiento visible o enlace alternativo funcional.

-   [ ] WEB-04.01 --- Publicar página Notion.
-   [ ] WEB-04.02 --- Obtener iframe oficial si está disponible.
-   [ ] WEB-04.03 --- Integrar iframe responsive.
-   [ ] WEB-04.04 --- Añadir enlace alternativo.
-   [ ] WEB-04.05 --- Verificar acceso en incógnito y móvil.

**WEB-05 · Publicar y mantener portal**

Dependencias: WEB-04.\
Criterio de aceptación: Portal accesible y revisado.

-   [ ] WEB-05.01 --- Configurar dominio y HTTPS.
-   [ ] WEB-05.02 --- Desactivar indexación y duplicación cuando sea posible.
-   [ ] WEB-05.03 --- Revisar páginas y metadatos expuestos.
-   [ ] WEB-05.04 --- Definir responsable de actualizar tablero y capturas.

**WEB-06 · Configurar gestión interna de Notion**

Dependencias: PRY-02.
Criterio de aceptación: Backlog privado importado y jerarquía comprobada.

-   [ ] WEB-06.01 --- Crear base privada y propiedades de tareas/subtareas.
-   [ ] WEB-06.02 --- Importar códigos, padres, criterios y dependencias; reconstruir relaciones si la importación no las conserva.
-   [ ] WEB-06.03 --- Asignar técnicos, revisores y fechas confirmadas.
-   [ ] WEB-06.04 --- Configurar vistas por técnico, módulo, bloqueo y QA.
-   [ ] WEB-06.05 --- Configurar cálculo de avance sin doble conteo y verificar permisos.
-   [ ] WEB-06.06 --- Acordar actualización diaria interna y publicación manual de hitos autorizados.

### LEV --- Levantamiento funcional

**LEV-01 · Estructura física**

Dependencias: PRY-01.\
Criterio de aceptación: Mapa físico aprobado.

-   [ ] LEV-01.01 --- Confirmar sedes y bodegas.
-   [ ] LEV-01.02 --- Definir nomenclatura de ubicaciones.
-   [ ] LEV-01.03 --- Validar responsables por sede.

**LEV-02 · Origen comercial**

Dependencias: PRY-01.\
Criterio de aceptación: Contrato de datos aprobado.

-   [ ] LEV-02.01 --- Definir botón del widget Kommo y datos enviados al servicio único de creación.
-   [ ] LEV-02.02 --- Mapear campos y productos.
-   [ ] LEV-02.03 --- Definir modificaciones y duplicados.

**LEV-03 · Inventario y reservas**

Dependencias: LEV-01.\
Criterio de aceptación: Reglas aprobadas.

-   [ ] LEV-03.01 --- Validar capacidades y frecuencia de sincronización de Contífico como fuente maestra.
-   [ ] LEV-03.02 --- Acordar fórmula de disponible.
-   [ ] LEV-03.03 --- Definir reserva, liberación y faltantes.
-   [ ] LEV-03.04 --- Definir momento de salida física y contable.

**LEV-04 · Operación de bodega**

Dependencias: LEV-01.\
Criterio de aceptación: Flujos y permisos aprobados.

-   [ ] LEV-04.01 --- Observar picking real.
-   [ ] LEV-04.02 --- Definir manejo de faltantes y doble validación si aplica.
-   [ ] LEV-04.03 --- Acordar permisos de ajustes, transferencias y conteos.
-   [ ] LEV-04.04 --- Decidir conteo ciego.

**LEV-05 · Operación logística**

Dependencias: PRY-01.\
Criterio de aceptación: Flujo logístico aprobado.

-   [ ] LEV-05.01 --- Definir datos y responsables de despacho.
-   [ ] LEV-05.02 --- Acordar ventanas y evidencias obligatorias.
-   [ ] LEV-05.03 --- Definir tipos de incidencia y reprogramación.
-   [ ] LEV-05.04 --- Validar cierre de pedido.

**LEV-06 · Límites y excepciones**

Dependencias: LEV-02, LEV-03, LEV-04, LEV-05.\
Criterio de aceptación: Registro de decisiones aprobado; extras sujetos a cambio.

-   [ ] LEV-06.01 --- Validar alcance futuro QR.
-   [ ] LEV-06.02 --- Definir cancelaciones y entregas parciales si aplican.
-   [ ] LEV-06.03 --- Registrar decisiones no incluidas en alcance.

### ARQ --- Arquitectura e infraestructura

**ARQ-01 · Arquitectura técnica**

Dependencias: PRY-01.\
Criterio de aceptación: Arquitectura revisada.

-   [ ] ARQ-01.01 --- Revisar repositorio y stack existente sin asumir avances.
-   [ ] ARQ-01.02 --- Definir frontend, backend y contratos API.
-   [ ] ARQ-01.03 --- Definir separación multiempresa.
-   [ ] ARQ-01.04 --- Documentar arquitectura.

**ARQ-02 · Modelo de datos**

Dependencias: ARQ-01, LEV-01.\
Criterio de aceptación: Esquema y migraciones revisados.

-   [ ] ARQ-02.01 --- Modelar organizaciones, usuarios, sedes y bodegas.
-   [ ] ARQ-02.02 --- Modelar productos y variantes SKU.
-   [ ] ARQ-02.03 --- Modelar pedidos, reservas y picking.
-   [ ] ARQ-02.04 --- Modelar movimientos, transferencias y conteos.
-   [ ] ARQ-02.05 --- Modelar entregas, incidencias y eventos.
-   [ ] ARQ-02.06 --- Definir restricciones e índices.

**ARQ-03 · Entornos y despliegue**

Dependencias: ARQ-01.\
Criterio de aceptación: Entornos reproducibles y restauración verificada.

-   [ ] ARQ-03.01 --- Configurar desarrollo y pruebas.
-   [ ] ARQ-03.02 --- Gestionar secretos.
-   [ ] ARQ-03.03 --- Configurar CI y migraciones.
-   [ ] ARQ-03.04 --- Preparar HTTPS y backups.
-   [ ] ARQ-03.05 --- Probar restauración.

**ARQ-04 · Seguridad y observabilidad**

Dependencias: ARQ-02, ARQ-03.\
Criterio de aceptación: Controles verificados.

-   [ ] ARQ-04.01 --- Definir aislamiento por organización.
-   [ ] ARQ-04.02 --- Configurar logs sin secretos.
-   [ ] ARQ-04.03 --- Definir auditoría y alertas.
-   [ ] ARQ-04.04 --- Establecer manejo de errores.

### UX --- Diseño UX/UI

**UX-01 · Sistema visual**

Dependencias: PRY-01.\
Criterio de aceptación: Biblioteca reutilizable.

-   [ ] UX-01.01 --- Definir tokens UNYX.
-   [ ] UX-01.02 --- Diseñar tablas, filtros, chips y formularios.
-   [ ] UX-01.03 --- Diseñar modales y drawers.
-   [ ] UX-01.04 --- Definir estados vacío, carga y error.
-   [ ] UX-01.05 --- Definir responsive.

**UX-02 · Prototipos globales y Pedidos**

Dependencias: UX-01.\
Criterio de aceptación: Prototipos revisados.

-   [ ] UX-02.01 --- Diseñar G-01, G-02, G-03 y D-01.
-   [ ] UX-02.02 --- Diseñar P-01, P-02 y P-03.
-   [ ] UX-02.04 --- Diseñar formulario de creación manual, widget Kommo y estados de confirmación/error.
-   [ ] UX-02.05 --- Entregar diseños versionados a Misael y revisar implementación visual.
-   [ ] UX-02.03 --- Validar navegación y expediente.

**UX-03 · Prototipos Bodega**

Dependencias: UX-01, LEV-04.\
Criterio de aceptación: Prototipos revisados.

-   [ ] UX-03.01 --- Diseñar B-01 a B-04.
-   [ ] UX-03.02 --- Diseñar B-05 a B-08.
-   [ ] UX-03.03 --- Diseñar B-09 a B-11.
-   [ ] UX-03.04 --- Validar picking móvil.
-   [ ] UX-03.05 --- Entregar diseños versionados a Ismael y revisar implementación visual.

**UX-04 · Prototipos Logística**

Dependencias: UX-01, LEV-05.\
Criterio de aceptación: Prototipos revisados.

-   [ ] UX-04.01 --- Diseñar L-01 a L-04.
-   [ ] UX-04.02 --- Diseñar L-05 a L-08.
-   [ ] UX-04.03 --- Validar evidencia e incidencia móvil.

**UX-05 · Prototipos configuración**

Dependencias: UX-01.\
Criterio de aceptación: Diseños transversales revisados.

-   [ ] UX-05.01 --- Diseñar organización y sedes.
-   [ ] UX-05.02 --- Diseñar usuarios y roles.
-   [ ] UX-05.03 --- Diseñar bodegas y parámetros.
-   [ ] UX-05.04 --- Diseñar integraciones.
-   [ ] UX-05.05 --- Publicar capturas aprobadas en galería.

### CORE --- Núcleo y configuración

**CORE-01 · G-01 Login**

Dependencias: ARQ-04, UX-02.\
Criterio de aceptación: Acceso seguro y aislamiento.

-   [ ] CORE-01.01 --- Implementar autenticación y recuperación.
-   [ ] CORE-01.02 --- Resolver organización activa.
-   [ ] CORE-01.03 --- Construir formulario y errores.
-   [ ] CORE-01.04 --- Probar acceso y sesión.

**CORE-02 · G-02 Shell**

Dependencias: CORE-01.\
Criterio de aceptación: Navegación de tres módulos operativa.

-   [ ] CORE-02.01 --- Implementar sidebar, breadcrumb y perfil.
-   [ ] CORE-02.02 --- Mostrar logo ALTOSA y marca UNYX.
-   [ ] CORE-02.03 --- Restringir módulos y acciones por permiso.
-   [ ] CORE-02.04 --- Implementar navegación responsive.

**CORE-03 · C-01 Organización y sedes**

Dependencias: CORE-01, LEV-01.\
Criterio de aceptación: Sedes administrables.

-   [ ] CORE-03.01 --- Implementar modelo y API de sedes.
-   [ ] CORE-03.02 --- Crear interfaz de administración.
-   [ ] CORE-03.03 --- Validar organización y permisos.

**CORE-04 · C-02 Usuarios y roles**

Dependencias: CORE-01, LEV-04.\
Criterio de aceptación: Mínimo privilegio verificado.

-   [ ] CORE-04.01 --- Definir matriz administrador, bodega, logística y supervisor.
-   [ ] CORE-04.02 --- Implementar invitación y desactivación.
-   [ ] CORE-04.03 --- Aplicar permisos backend y frontend.
-   [ ] CORE-04.04 --- Probar accesos denegados.

**CORE-05 · C-03 Bodegas y ubicaciones**

Dependencias: CORE-03.\
Criterio de aceptación: Estructura disponible para inventario.

-   [ ] CORE-05.01 --- Crear configuración de bodegas por sede.
-   [ ] CORE-05.02 --- Gestionar ubicaciones y estados.
-   [ ] CORE-05.03 --- Validar referencias existentes.

**CORE-06 · C-04 Parámetros**

Dependencias: LEV-03, LEV-05, CORE-04.\
Criterio de aceptación: Parámetros operativos auditados.

-   [ ] CORE-06.01 --- Configurar estados y motivos.
-   [ ] CORE-06.02 --- Configurar reglas de reserva y evidencia aprobadas.
-   [ ] CORE-06.03 --- Validar cambios y permisos.

**CORE-07 · C-05 Integraciones**

Dependencias: INT-01, INT-02.\
Criterio de aceptación: Panel de conexiones verificable.

-   [ ] CORE-07.01 --- Mostrar estado de Kommo y Contífico.
-   [ ] CORE-07.02 --- Mostrar última sincronización y errores.
-   [ ] CORE-07.03 --- Implementar acciones autorizadas sin exponer credenciales.

**CORE-08 · Servicios compartidos**

Dependencias: ARQ-04.\
Criterio de aceptación: Servicios reutilizables y probados.

-   [ ] CORE-08.01 --- Implementar historial de eventos con usuario y fecha.
-   [ ] CORE-08.02 --- Implementar archivos con permisos.
-   [ ] CORE-08.03 --- Crear componentes de búsqueda, paginación y filtros.

**CORE-09 · G-03 Notificaciones**

Dependencias: CORE-08, PED-02, BOD-04, LOG-03.\
Criterio de aceptación: Bandeja operativa funcional.

-   [ ] CORE-09.01 --- Definir eventos operativos.
-   [ ] CORE-09.02 --- Implementar bandeja y lectura.
-   [ ] CORE-09.03 --- Vincular registros.
-   [ ] CORE-09.04 --- Probar permisos y alertas.

**CORE-10 · D-01 Dashboard**

Dependencias: PED-02, BOD-04, LOG-03.\
Criterio de aceptación: Indicadores coherentes con datos.

-   [ ] CORE-10.01 --- Definir consultas KPI.
-   [ ] CORE-10.02 --- Mostrar pedidos, picking, despachos, entregas e incidencias.
-   [ ] CORE-10.03 --- Mostrar alertas y accesos accionables.
-   [ ] CORE-10.04 --- Validar cifras contra registros.

### PED --- Pedidos

**PED-01 · P-01 Listado**

Dependencias: CORE-02, INT-01.\
Criterio de aceptación: Listado consistente sin duplicar pipeline.

-   [ ] PED-01.01 --- Crear consultas y filtros de pedidos.
-   [ ] PED-01.02 --- Mostrar cliente, responsable, fecha y estados.
-   [ ] PED-01.03 --- Implementar búsqueda y paginación.
-   [ ] PED-01.04 --- Probar navegación y permisos.

**PED-02 · P-02 Expediente**

Dependencias: CORE-08, INT-01.\
Criterio de aceptación: Expediente único con trazabilidad.

-   [ ] PED-02.01 --- Modelar pedido y líneas SKU.
-   [ ] PED-02.02 --- Mostrar cliente y referencia Kommo.
-   [ ] PED-02.03 --- Implementar tabs reserva, picking, logística, documentos e historial.
-   [ ] PED-02.04 --- Registrar observaciones y archivos.
-   [ ] PED-02.05 --- Validar transiciones y permisos.

**PED-03 · P-03 Reserva**

Dependencias: PED-02, BOD-01, LEV-03, INT-05.\
Criterio de aceptación: No se reserva más stock del disponible.

-   [ ] PED-03.01 --- Implementar disponibilidad por SKU y ubicación.
-   [ ] PED-03.02 --- Crear reserva y liberación transaccionales.
-   [ ] PED-03.03 --- Implementar cambio de bodega y faltantes.
-   [ ] PED-03.04 --- Construir modal/drawer.
-   [ ] PED-03.05 --- Probar concurrencia y doble reserva.

**PED-04 · Creación manual**

Dependencias: PED-02, CORE-08.\
Criterio de aceptación: Pedido válido creado desde ERP sin duplicación.

-   [ ] PED-04.01 --- Diseñar formulario y selección de cliente
-   [ ] PED-04.02 --- Seleccionar variantes SKU y cantidades
-   [ ] PED-04.03 --- Implementar servicio único de creación y validaciones
-   [ ] PED-04.04 --- Registrar origen manual y auditoría
-   [ ] PED-04.05 --- Probar errores y permisos

**PED-05 · Widget Kommo**

Dependencias: PED-04, INT-01.\
Criterio de aceptación: Pedido creado desde botón autorizado y vinculado a oportunidad.

-   [ ] PED-05.01 --- Diseñar botón y flujo del widget
-   [ ] PED-05.02 --- Configurar instalación y autenticación segura
-   [ ] PED-05.03 --- Mapear cliente, oportunidad y productos disponibles
-   [ ] PED-05.04 --- Invocar servicio único y permitir completar datos faltantes
-   [ ] PED-05.05 --- Mostrar resultado y vínculo al expediente
-   [ ] PED-05.06 --- Probar doble clic, errores y permisos

**PED-06 · Ciclo del pedido**

Dependencias: PED-02, PED-03.\
Criterio de aceptación: Transiciones y cancelaciones coherentes con reservas.

-   [ ] PED-06.01 --- Definir transiciones y permisos con ALTOSA
-   [ ] PED-06.02 --- Implementar modificación y cancelación según reglas aprobadas
-   [ ] PED-06.03 --- Liberar o modificar reservas de forma trazable
-   [ ] PED-06.04 --- Probar cambios concurrentes

**PED-07 · Integración transaccional de pedidos**

Dependencias: INT-02, PED-04, INT-05.\
Criterio de aceptación: Operaciones confirmadas por Contífico o visibles como pendientes/error.

-   [ ] PED-07.01 --- Mapear operaciones de pedido y reserva soportadas
-   [ ] PED-07.02 --- Consumir servicio compartido Contífico
-   [ ] PED-07.03 --- Registrar referencia externa y resultado
-   [ ] PED-07.04 --- Probar rechazo, timeout y recuperación sin duplicados

**PED-08 · Pruebas de Pedidos**

Dependencias: PED-01 a PED-07.\
Criterio de aceptación: Casos de ambos orígenes y reservas aprobados internamente.

-   [ ] PED-08.01 --- Probar creación manual y widget
-   [ ] PED-08.02 --- Probar disponibilidad, liberación y cancelación
-   [ ] PED-08.03 --- Probar permisos y duplicados
-   [ ] PED-08.04 --- Registrar evidencias y corregir defectos

### BOD --- Bodega

**BOD-01 · B-01 Inventario**

Dependencias: CORE-05, INT-02, LEV-03.\
Criterio de aceptación: Stock consistente con fuente aprobada.

-   [ ] BOD-01.01 --- Implementar consultas por sede, bodega, ubicación y SKU.
-   [ ] BOD-01.02 --- Calcular físico, reservado y disponible según regla.
-   [ ] BOD-01.03 --- Construir filtros y tabla.
-   [ ] BOD-01.04 --- Probar conciliación y permisos.

**BOD-02 · B-02 Detalle producto**

Dependencias: BOD-01.\
Criterio de aceptación: Detalle coherente con inventario.

-   [ ] BOD-02.01 --- Consultar stock por ubicación.
-   [ ] BOD-02.02 --- Mostrar reservas, movimientos y pedidos.
-   [ ] BOD-02.03 --- Vincular acciones autorizadas.
-   [ ] BOD-02.04 --- Probar variantes y trazabilidad.

**BOD-03 · B-03 Picking**

Dependencias: PED-03.\
Criterio de aceptación: Cola refleja pedidos habilitados.

-   [ ] BOD-03.01 --- Crear cola de pedidos elegibles.
-   [ ] BOD-03.02 --- Ordenar por urgencia y fecha.
-   [ ] BOD-03.03 --- Asignar responsable y mostrar progreso.
-   [ ] BOD-03.04 --- Implementar iniciar y continuar.

**BOD-04 · B-04 Detalle picking**

Dependencias: BOD-03, LEV-04.\
Criterio de aceptación: Picking finaliza según reglas aprobadas.

-   [ ] BOD-04.01 --- Mostrar cantidades y ubicaciones.
-   [ ] BOD-04.02 --- Registrar preparado y faltantes.
-   [ ] BOD-04.03 --- Implementar pausa y finalización.
-   [ ] BOD-04.04 --- Validar faltantes justificados.
-   [ ] BOD-04.05 --- Probar móvil y actualización del pedido.

**BOD-05 · B-05 Movimientos**

Dependencias: BOD-01, CORE-08.\
Criterio de aceptación: Movimientos trazables.

-   [ ] BOD-05.01 --- Modelar registro de entradas, salidas y ajustes.
-   [ ] BOD-05.02 --- Mostrar origen, destino, motivo, pedido y responsable.
-   [ ] BOD-05.03 --- Implementar filtros e historial.

**BOD-06 · B-06 Registrar movimiento**

Dependencias: BOD-05, CORE-04, INT-05.\
Criterio de aceptación: Ajuste autorizado y auditado.

-   [ ] BOD-06.01 --- Implementar transacción de ajuste.
-   [ ] BOD-06.02 --- Validar cantidad, motivo y permiso.
-   [ ] BOD-06.03 --- Construir formulario y evidencia opcional.
-   [ ] BOD-06.04 --- Probar consistencia y reversión ante error.

**BOD-07 · B-07 Transferencias**

Dependencias: BOD-05, LEV-04.\
Criterio de aceptación: Destino no aumenta antes de recepción.

-   [ ] BOD-07.01 --- Modelar estados y listado.
-   [ ] BOD-07.02 --- Implementar envío y recepción separados.
-   [ ] BOD-07.03 --- Controlar stock en tránsito.
-   [ ] BOD-07.04 --- Probar duplicidad de recepción.

**BOD-08 · B-08 Nueva transferencia**

Dependencias: BOD-07.\
Criterio de aceptación: Transferencia válida y trazable.

-   [ ] BOD-08.01 --- Crear formulario origen, destino y líneas.
-   [ ] BOD-08.02 --- Validar disponibilidad y ubicaciones.
-   [ ] BOD-08.03 --- Implementar borrador y confirmación.
-   [ ] BOD-08.04 --- Probar concurrencia.

**BOD-09 · B-09 Conteos físicos**

Dependencias: BOD-01, LEV-04.\
Criterio de aceptación: Conteos administrables.

-   [ ] BOD-09.01 --- Crear sesiones de conteo.
-   [ ] BOD-09.02 --- Asignar responsable y ubicación.
-   [ ] BOD-09.03 --- Implementar estados y progreso.
-   [ ] BOD-09.04 --- Aplicar conteo ciego si se aprueba.

**BOD-10 · B-10 Detalle conteo**

Dependencias: BOD-09, BOD-06.\
Criterio de aceptación: Diferencias y ajustes auditados.

-   [ ] BOD-10.01 --- Registrar cantidades encontradas.
-   [ ] BOD-10.02 --- Calcular diferencias.
-   [ ] BOD-10.03 --- Implementar revisión y finalización.
-   [ ] BOD-10.04 --- Generar ajustes vinculados.
-   [ ] BOD-10.05 --- Probar permisos y duplicidad.

**BOD-11 · B-11 Ubicaciones**

Dependencias: CORE-05, BOD-01.\
Criterio de aceptación: Ubicaciones coherentes con configuración.

-   [ ] BOD-11.01 --- Mostrar jerarquía física.
-   [ ] BOD-11.02 --- Crear y editar ubicaciones.
-   [ ] BOD-11.03 --- Consultar inventario asociado.
-   [ ] BOD-11.04 --- Validar restricciones de cambios.

**BOD-12 · Integración Contífico de Bodega**

Dependencias: INT-02, INT-05.\
Criterio de aceptación: Movimientos conciliados y trazables.

-   [ ] BOD-12.01 --- Consumir servicio compartido de lectura de inventario
-   [ ] BOD-12.02 --- Mapear entradas, salidas, ajustes y transferencias soportadas
-   [ ] BOD-12.03 --- Definir momento de afectación de stock con ALTOSA
-   [ ] BOD-12.04 --- Registrar referencias y estados de sincronización
-   [ ] BOD-12.05 --- Conciliar discrepancias y probar recuperación

**BOD-13 · Pruebas de Bodega**

Dependencias: BOD-01 a BOD-12.\
Criterio de aceptación: Casos de inventario y preparación aprobados internamente.

-   [ ] BOD-13.01 --- Probar stock físico, reservado y disponible
-   [ ] BOD-13.02 --- Probar picking y faltantes
-   [ ] BOD-13.03 --- Probar movimientos, transferencias y conteos
-   [ ] BOD-13.04 --- Probar concurrencia y conciliación
-   [ ] BOD-13.05 --- Registrar evidencias y corregir defectos

### LOG --- Logística

**LOG-01 · L-01 Despachos y entregas**

Dependencias: BOD-04.\
Criterio de aceptación: Listado logístico consistente.

-   [ ] LOG-01.01 --- Crear consultas por estado, fecha y responsable.
-   [ ] LOG-01.02 --- Mostrar pedido, cliente y dirección.
-   [ ] LOG-01.03 --- Implementar filtros y acciones.
-   [ ] LOG-01.04 --- Validar pedidos elegibles.

**LOG-02 · L-02 Programar despacho**

Dependencias: LOG-01, LEV-05.\
Criterio de aceptación: Programación vinculada al pedido.

-   [ ] LOG-02.01 --- Crear solicitud desde pedido listo.
-   [ ] LOG-02.02 --- Registrar dirección, contacto, fecha, ventana y responsable.
-   [ ] LOG-02.03 --- Implementar borrador.
-   [ ] LOG-02.04 --- Advertir picking incompleto.
-   [ ] LOG-02.05 --- Validar reglas aprobadas.

**LOG-03 · L-03 Detalle despacho**

Dependencias: LOG-02, CORE-08.\
Criterio de aceptación: Estados sincronizados con expediente.

-   [ ] LOG-03.01 --- Mostrar productos, ventana, responsable y timeline.
-   [ ] LOG-03.02 --- Implementar despachado y en ruta.
-   [ ] LOG-03.03 --- Vincular evidencia, incidencia y reprogramación.
-   [ ] LOG-03.04 --- Probar transiciones y móvil.

**LOG-04 · L-04 Agenda**

Dependencias: LOG-02.\
Criterio de aceptación: Agenda refleja entregas reales.

-   [ ] LOG-04.01 --- Implementar vista día y semana.
-   [ ] LOG-04.02 --- Mostrar franjas y pedidos sin programar.
-   [ ] LOG-04.03 --- Vincular programación y reprogramación.
-   [ ] LOG-04.04 --- Probar fechas y filtros.

**LOG-05 · L-05 Confirmar entrega**

Dependencias: LOG-03, LEV-05.\
Criterio de aceptación: Entrega cerrada con evidencia e historial.

-   [ ] LOG-05.01 --- Registrar receptor y fecha/hora.
-   [ ] LOG-05.02 --- Capturar fotografías y documentos.
-   [ ] LOG-05.03 --- Validar evidencia obligatoria.
-   [ ] LOG-05.04 --- Cerrar entrega y actualizar pedido.
-   [ ] LOG-05.05 --- Probar móvil y doble confirmación.

**LOG-06 · L-06 Registrar incidencia**

Dependencias: LOG-03, CORE-06.\
Criterio de aceptación: Incidencia trazable.

-   [ ] LOG-06.01 --- Configurar tipos aprobados.
-   [ ] LOG-06.02 --- Registrar descripción, evidencia y acción requerida.
-   [ ] LOG-06.03 --- Vincular pedido y entrega.
-   [ ] LOG-06.04 --- Probar registro móvil.

**LOG-07 · L-07 Reprogramar**

Dependencias: LOG-04, LOG-03.\
Criterio de aceptación: Reprogramación sin pérdida de historial.

-   [ ] LOG-07.01 --- Mostrar fecha anterior.
-   [ ] LOG-07.02 --- Registrar nueva fecha, ventana y motivo.
-   [ ] LOG-07.03 --- Actualizar agenda.
-   [ ] LOG-07.04 --- Conservar historial.
-   [ ] LOG-07.05 --- Probar permisos.

**LOG-08 · L-08 Incidencias**

Dependencias: LOG-06.\
Criterio de aceptación: Incidencias gestionables.

-   [ ] LOG-08.01 --- Crear listado y filtros.
-   [ ] LOG-08.02 --- Implementar asignación y resolución.
-   [ ] LOG-08.03 --- Registrar historial.
-   [ ] LOG-08.04 --- Validar estados y permisos.

### INT --- Integraciones

**INT-01 · Kommo**

Dependencias: LEV-02, ARQ-03.\
Criterio de aceptación: Una creación por solicitud válida sin duplicados; no asumir un único pedido por lead.

-   [ ] INT-01.01 --- Configurar acceso seguro.
-   [ ] INT-01.02 --- Mapear oportunidad, cliente y líneas.
-   [ ] INT-01.03 --- Implementar comunicación segura del widget con el servicio único de creación.
-   [ ] INT-01.04 --- Controlar idempotencia y errores.
-   [ ] INT-01.05 --- Probar datos reales autorizados.

**INT-02 · Contífico**

Dependencias: LEV-03, ARQ-03.\
Criterio de aceptación: Inventario conciliable y errores visibles.

-   [ ] INT-02.01 --- Configurar acceso seguro.
-   [ ] INT-02.02 --- Mapear SKU y bodegas.
-   [ ] INT-02.03 --- Implementar lectura/sincronización según fuente aprobada.
-   [ ] INT-02.04 --- Definir reintentos y conciliación.
-   [ ] INT-02.05 --- Probar discrepancias y fallos.

**INT-03 · Integración transversal**

Dependencias: INT-04, LOG-05 (segunda etapa).\
Criterio de aceptación: Flujo integrado verificable.

-   [ ] INT-03.01 --- Probar flujo comercial a pedido.
-   [ ] INT-03.02 --- Verificar reserva, picking y salida según reglas.
-   [ ] INT-03.03 --- Probar fallos y recuperación.
-   [ ] INT-03.04 --- Documentar operación de sincronización.

**INT-04 · Prueba de integración de primera etapa**

Dependencias: INT-01, INT-02, INT-05, PED-08, BOD-13.\
Criterio de aceptación: Flujo pedido a listo para despacho verificado sin depender de Logística.

-   [ ] INT-04.01 --- Probar flujo manual y Kommo hasta picking completo
-   [ ] INT-04.02 --- Conciliar inventario y probar timeout, concurrencia y duplicados
-   [ ] INT-04.03 --- Documentar resultados y evidencias

**INT-05 · Contrato compartido y verificación API**

Dependencias: ARQ-01 (diseño inicial), LEV-03 (definiciones preliminares).
Criterio de aceptación: Contrato versionado y capacidades verificadas antes de habilitar escrituras.

-   [ ] INT-05.01 --- Probar autenticación y endpoints de pedidos, reservas, liberaciones y movimientos con datos autorizados.
-   [ ] INT-05.02 --- Documentar operaciones soportadas, límites y alternativas que requieren aprobación.
-   [ ] INT-05.03 --- Acordar contrato de disponibilidad, reserva, liberación y movimiento entre ambos técnicos.
-   [ ] INT-05.04 --- Definir identificadores, idempotencia, concurrencia, errores y conciliación.
-   [ ] INT-05.05 --- Validar con ALTOSA cuándo se descuenta stock y qué ocurre al cancelar o fallar una operación.

### QA --- Pruebas y validación

QA-01 y QA-02 se ejecutan desde etapa 1; QA-06 es la puerta de entrega de etapa 1. QA-03 a QA-05 corresponden al cierre integral de etapa 2.

**QA-01 · Plan de pruebas**

Dependencias: PRY-01.\
Criterio de aceptación: Matriz de pruebas trazable.

-   [ ] QA-01.01 --- Crear casos por requisito y código.
-   [ ] QA-01.02 --- Preparar datos ficticios.
-   [ ] QA-01.03 --- Definir severidad de defectos.
-   [ ] QA-01.04 --- Definir evidencia de aceptación.

**QA-02 · Pruebas técnicas**

Dependencias: QA-01, PED-03, BOD-10.\
Criterio de aceptación: Resultados registrados sin defectos críticos.

-   [ ] QA-02.01 --- Ejecutar pruebas unitarias y API.
-   [ ] QA-02.02 --- Probar concurrencia de stock.
-   [ ] QA-02.03 --- Probar aislamiento multiempresa y permisos.
-   [ ] QA-02.04 --- Probar errores y recuperación.

**QA-03 · Pruebas extremo a extremo**

Dependencias: INT-03, LOG-08, BOD-10.\
Criterio de aceptación: Escenarios operativos aprobados.

-   [ ] QA-03.01 --- Ejecutar pedido normal hasta entrega.
-   [ ] QA-03.02 --- Probar faltantes, ajustes y transferencias.
-   [ ] QA-03.03 --- Probar incidencias y reprogramación.
-   [ ] QA-03.04 --- Verificar historial y conciliación.
-   [ ] QA-03.05 --- Probar móvil.

**QA-04 · Validación ALTOSA**

Dependencias: QA-05.\
Criterio de aceptación: Validación operativa registrada; aprobación formal se solicita en IMP-04.

-   [ ] QA-04.01 --- Presentar demo por módulo.
-   [ ] QA-04.02 --- Ejecutar casos con usuarios.
-   [ ] QA-04.03 --- Registrar observaciones y correcciones.
-   [ ] QA-04.04 --- Registrar conformidad operativa y observaciones; no sustituye aprobación formal por correo.

**QA-05 · Regresión y cierre QA**

Dependencias: QA-03.\
Criterio de aceptación: Sin bloqueantes abiertos.

-   [ ] QA-05.01 --- Corregir defectos.
-   [ ] QA-05.02 --- Reejecutar casos afectados.
-   [ ] QA-05.03 --- Verificar pendientes aceptados.
-   [ ] QA-05.04 --- Emitir informe de pruebas.

**QA-06 · Puerta de calidad de Pedidos y Bodega (etapa 1)**

Dependencias: QA-02, INT-04, PED-08, BOD-13.
Criterio de aceptación: Sin defectos bloqueantes, evidencia revisada por Jhonston y conciliación satisfactoria; no requiere Logística.

-   [ ] QA-06.01 --- Probar creación manual y desde Kommo con datos válidos, incompletos y solicitudes repetidas.
-   [ ] QA-06.02 --- Probar reservas simultáneas, faltantes, liberación y cancelación.
-   [ ] QA-06.03 --- Probar picking completo e incompleto y transición a listo para despacho.
-   [ ] QA-06.04 --- Probar entradas, salidas, ajustes, transferencias y conteos con conciliación.
-   [ ] QA-06.05 --- Probar timeout, rechazo, resultado incierto y recuperación sin duplicar movimientos.
-   [ ] QA-06.06 --- Verificar permisos, aislamiento, auditoría y responsive.
-   [ ] QA-06.07 --- Registrar defectos, corregir y ejecutar regresión.
-   [ ] QA-06.08 --- Emitir informe de pruebas y aprobar internamente la versión de entrega.

### IMP --- Implementación y entrega

IMP-01 a IMP-04 corresponden a la segunda etapa y cierre integral; IMP-05 a IMP-07 corresponden a la primera etapa.

**IMP-01 · Preparar producción**

Dependencias: QA-05, QA-04, ARQ-03.\
Criterio de aceptación: Producción lista para piloto.

-   [ ] IMP-01.01 --- Configurar entorno y accesos.
-   [ ] IMP-01.02 --- Cargar maestros aprobados.
-   [ ] IMP-01.03 --- Conciliar inventario inicial.
-   [ ] IMP-01.04 --- Preparar backup y plan de reversión.

**IMP-02 · Capacitación y piloto**

Dependencias: IMP-01.\
Criterio de aceptación: Usuarios capacitados y piloto revisado.

-   [ ] IMP-02.01 --- Preparar guías por rol.
-   [ ] IMP-02.02 --- Capacitar Logística y reforzar procesos integrados con Pedidos y Bodega.
-   [ ] IMP-02.03 --- Ejecutar piloto controlado.
-   [ ] IMP-02.04 --- Registrar incidencias.

**IMP-03 · Salida a producción**

Dependencias: IMP-02.\
Criterio de aceptación: Operación estable según criterios acordados.

-   [ ] IMP-03.01 --- Aprobar ventana de salida.
-   [ ] IMP-03.02 --- Ejecutar despliegue y verificaciones.
-   [ ] IMP-03.03 --- Monitorear integraciones y operación.
-   [ ] IMP-03.04 --- Activar reversión si corresponde.

**IMP-04 · Entrega y estabilización**

Dependencias: IMP-03.\
Criterio de aceptación: Entrega formal documentada.

-   [ ] IMP-04.01 --- Entregar documentación y accesos autorizados.
-   [ ] IMP-04.02 --- Registrar pendientes y soporte acordado.
-   [ ] IMP-04.03 --- Solicitar y registrar aprobación final por correo después de demostrar Logística y flujo integrado.
-   [ ] IMP-04.04 --- Actualizar portal y cerrar tareas.

**IMP-05 · Preparación y piloto de Pedidos y Bodega (etapa 1)**

Dependencias: QA-06, ARQ-03.
Criterio de aceptación: Entorno de entrega listo, piloto controlado y conciliación comprobada.

-   [ ] IMP-05.01 --- Configurar entorno, usuarios y permisos de ambos módulos.
-   [ ] IMP-05.02 --- Verificar maestros SKU, sedes, bodegas y saldos iniciales con Contífico.
-   [ ] IMP-05.03 --- Preparar respaldo, reversión y tratamiento de transacciones externas ya confirmadas.
-   [ ] IMP-05.04 --- Capacitar usuarios de Pedidos y Bodega con guías por rol.
-   [ ] IMP-05.05 --- Ejecutar piloto autorizado y registrar incidencias.
-   [ ] IMP-05.06 --- Corregir incidencias bloqueantes y verificar nuevamente.
-   [ ] IMP-05.07 --- Acordar ventana de producción y ejecutar despliegue si está autorizado; si no, registrar entrega en entorno de aceptación.
-   [ ] IMP-05.08 --- Verificar operación y conciliación posterior al despliegue.

**IMP-06 · Entrega y aprobación de Pedidos (etapa 1)**

Dependencias: IMP-05.
Criterio de aceptación: Presentación objetivo 15/12; aprobación formal posterior por correo, registrada separadamente.

-   [ ] IMP-06.01 --- Preparar versión, alcance, manual y evidencia de pruebas de Pedidos.
-   [ ] IMP-06.02 --- Demostrar creación manual y widget Kommo, expediente, reserva y cancelación.
-   [ ] IMP-06.03 --- Enviar correo solicitando aprobación expresa del entregable.
-   [ ] IMP-06.04 --- Registrar respuesta, observaciones y fecha; corregir y volver a presentar si aplica.
-   [ ] IMP-06.05 --- Actualizar Notion y landing con estado real de entrega y aprobación.

**IMP-07 · Entrega y aprobación de Bodega (etapa 1)**

Dependencias: IMP-05.
Criterio de aceptación: Presentación objetivo 15/12; aprobación formal posterior por correo, registrada separadamente.

-   [ ] IMP-07.01 --- Preparar versión, alcance, manual y evidencia de pruebas de Bodega.
-   [ ] IMP-07.02 --- Demostrar inventario, picking, movimientos, transferencias, conteos y ubicaciones.
-   [ ] IMP-07.03 --- Enviar correo solicitando aprobación expresa del entregable.
-   [ ] IMP-07.04 --- Registrar respuesta, observaciones y fecha; corregir y volver a presentar si aplica.
-   [ ] IMP-07.05 --- Actualizar Notion y landing con estado real de entrega y aprobación.

## 5. Secuencia de ejecución y control

**Etapa 1: Pedidos y Bodega completos hasta el 15 de diciembre de 2026. Etapa 2: Logística después, fecha por definir.** La primera entrega no depende de LOG ni de la prueba integral de entrega final. El núcleo y configuración necesarios para Pedidos y Bodega deben estar disponibles en etapa 1; los componentes exclusivamente logísticos se difieren.

| Periodo propuesto | Objetivo |
|---|---|
| 3–4 dic | Validaciones prioritarias, contrato compartido, acceso API y estimación |
| 3–7 dic | Diseño progresivo y entrega de interfaces a técnicos |
| 4–11 dic | Desarrollo paralelo Pedidos y Bodega |
| 10–14 dic | Pruebas, conciliación, correcciones y demostración interna |
| 15 dic | Presentación de entregables Pedidos y Bodega y solicitud de aprobación por correo |
| Posterior | Logística, pruebas de extremo a extremo y entrega final |

Fechas intermedias propuestas; no se presupone trabajo de fin de semana. El plazo es objetivo, no estimación validada. Si la capacidad o API impiden cumplirlo, escalar a Jhonston y acordar cambios con ALTOSA, sin reducir alcance unilateralmente.

## 6. Responsabilidades y criterios de cierre

- Jhonston Benjumea: planificación, diseño visual, seguimiento de cumplimiento, coordinación de validaciones y presentación de entregables. Revisor propuesto de ambos módulos.
- Misael Bohórquez: todas las tareas y subtareas PED; responsable propuesto de INT-01 y consumidor de servicios Contífico para pedidos/reservas.
- Ismael Yumipanta: todas las tareas y subtareas BOD; responsable propuesto de INT-02 y servicio compartido de inventario/movimientos.
- INT-04 e INT-05: coordinación de Jhonston; ejecución conjunta Misael/Ismael con responsable individual por subtarea por confirmar. Otras tareas transversales y Logística: asignación técnica pendiente.
- Validaciones operativas: ALTOSA y UNYX conjuntamente.

Definición de listo: alcance, criterio, dependencia, datos de prueba, responsable y estimación. Definición de terminado técnico: implementación revisada, pruebas aprobadas, permisos y trazabilidad comprobados, evidencia y documentación. La aceptación comercial es independiente: presentar entregable, enviar correo con versión, alcance, evidencia y solicitud expresa de aprobación; registrar respuesta, fecha y enlace al correo. Si hay observaciones, corregir y volver a presentar. No asumir aprobación por silencio. Mostrar en Notion estados separados de entrega y aprobación; no publicar correos privados.

## 7. Decisiones y riesgos pendientes

-   Confirmar capacidad API de Contífico y reglas de reserva, liberación y salida; evitar dos sistemas escribiendo stock sin reconciliación.
-   Confirmar campos y comportamiento del widget Kommo, identificación SKU, modificaciones y duplicados.
-   Confirmar sedes, ubicaciones, roles, picking, faltantes, conteos y evidencias.
-   Confirmar reglas de incidencias, reprogramación, cancelación y entregas parciales; estas últimas no están detalladas en los documentos y no se asumen contratadas.
-   Confirmar tecnología existente, acceso a repositorios y credenciales, dominio y disponibilidad del embed oficial.
-   Confirmar capacidad del equipo, fechas intermedias, responsables transversales, condiciones de soporte y criterios de piloto.
-   No publicar información privada; el tablero comercial es una selección manual de entregables.

## 8. Paquete de entregables y control diario

| Entregable | Evidencia mínima | Responsable |
|---|---|---|
| Plan maestro y Notion | Backlog, responsables, dependencias y estados | Jhonston |
| Landing | URL, revisión responsive y prueba de acceso público | Jhonston (coordinación; ejecución por asignar) |
| Diseño | Prototipos versionados y capturas por código | Jhonston |
| Pedidos | Versión demostrable, manual, informe QA y correo | Misael / Jhonston |
| Bodega | Versión demostrable, conciliación, manual, informe QA y correo | Ismael / Jhonston |
| Logística | Versión demostrable, pruebas integrales, manual y correo | Por asignar / Jhonston |

Control diario propuesto: cada técnico actualiza subtareas, evidencia, horas restantes y bloqueos; Jhonston revisa dependencias, capacidad y fecha objetivo. Los bloqueos críticos de API o stock se escalan el mismo día. Las fechas intermedias son internas y propuestas. El 15 de diciembre es fecha objetivo de culminación y presentación, no una garantía de aprobación ni autorización de producción.

Correo de aprobación: asunto «Solicitud de aprobación – UNYX ERP ALTOSA – [módulo] – [versión]». Incluir fecha de demostración, alcance presentado, versión, enlace autorizado, evidencias, observaciones pendientes y solicitud de confirmación expresa. Registrar respuesta en Notion privado y publicar únicamente el estado autorizado.

## 9. Próxima revisión

Validar este backlog con el equipo técnico y ALTOSA según corresponda; revisar lo existente contra criterios, marcar solo lo verificable, estimar esfuerzo y asignar responsables. Después importar a Notion y publicar la landing. Este documento no crea bases, despliega software ni acredita avance real.
