# 🍊 Sistema de Reservas Online

Sistema moderno de reservas en línea desarrollado con **Next.js 16**, **React 19** y **TypeScript**, con una interfaz de usuario elegante y optimizada.

## ✨ Características

- 📅 **Calendario interactivo** - Selector de fechas intuitivo con navegación mensual
- 📝 **Formulario de reserva** - Validación completa de datos del cliente
- ✅ **Confirmación instantánea** - Modal de confirmación con resumen de reserva
- 🎨 **Diseño moderno** - Interfaz con paleta naranja y animaciones suaves
- 📱 **Responsive** - Totalmente adaptable a dispositivos móviles y desktop
- ♿ **Accesible** - Cumple con estándares de accesibilidad web

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18.0 o superior
- npm, yarn, pnpm, o bun

### Instalación

Las dependencias ya están instaladas. Si necesitas reinstalarlas:

```bash
npm install
```

### Ejecutar en modo desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

### Compilar para producción

```bash
npm run build
npm run start
```

## 📁 Estructura del Proyecto

```
sistema-reservas-online/
├── app/
│   ├── layout.tsx          # Layout principal de la aplicación
│   ├── page.tsx            # Página principal del sistema de reservas
│   └── globals.css         # Estilos globales con paleta naranja
├── components/
│   ├── DateSelector.tsx         # Componente de calendario
│   ├── ReservationForm.tsx      # Formulario de reserva
│   └── ConfirmationModal.tsx    # Modal de confirmación
├── public/                 # Archivos estáticos
└── README.md              # Este archivo
```

## 🎨 Componentes Principales

### DateSelector
Calendario interactivo que permite:
- Navegación entre meses
- Selección de fechas futuras
- Indicador visual de fecha actual
- Resaltado de fecha seleccionada

### ReservationForm
Formulario completo con:
- Validación de campos en tiempo real
- Campo de nombre, email y teléfono
- Selector de número de personas
- Selector de hora disponible
- Campo opcional de comentarios

### ConfirmationModal
Modal de confirmación que muestra:
- Resumen completo de la reserva
- Todos los datos ingresados
- Animación de entrada suave
- Diseño elegante y profesional

## 🛠️ Tecnologías Utilizadas

- **Next.js 16.2.4** - Framework de React para producción
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de utilidades CSS
- **PostCSS** - Procesador de CSS

## 📋 Funcionalidades del Sistema

1. **Selección de Fecha**: Los usuarios pueden navegar por el calendario y seleccionar una fecha futura
2. **Ingreso de Datos**: Formulario completo con validación para capturar información del cliente
3. **Confirmación**: Modal visual que muestra todos los detalles de la reserva
4. **UX Mejorada**: Indicadores de progreso, animaciones suaves y feedback visual

## 🎯 Próximas Mejoras

- Integración con backend para persistencia de datos
- Sistema de notificaciones por email
- Panel de administración para gestionar reservas
- Integración con calendarios (Google Calendar, Outlook)
- Sistema de cancelación de reservas
- Multi-idioma

## 📄 Licencia

Este proyecto fue creado con fines demostrativos.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios que te gustaría realizar.

---

Desarrollado con ❤️ y ☕
