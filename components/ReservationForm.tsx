'use client';

import { useState } from 'react';

interface ReservationFormProps {
  selectedDate: Date | null;
  onSubmit: (data: ReservationData) => void;
}

export interface ReservationData {
  nombre: string;
  email: string;
  telefono: string;
  personas: number;
  hora: string;
  comentarios: string;
}

type ReservationErrors = {
  [K in keyof ReservationData]?: string;
};

export default function ReservationForm({ selectedDate, onSubmit }: ReservationFormProps) {
  const [formData, setFormData] = useState<ReservationData>({
    nombre: '',
    email: '',
    telefono: '',
    personas: 1,
    hora: '',
    comentarios: ''
  });

  const [errors, setErrors] = useState<ReservationErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Convertir a número si es el campo "personas"
    const finalValue = name === 'personas' ? parseInt(value) || 1 : value;
    setFormData(prev => ({ ...prev, [name]: finalValue }));
    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name as keyof ReservationData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: ReservationErrors = {};
    
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.hora) newErrors.hora = 'La hora es requerida';
    if (formData.personas < 1) newErrors.personas = 'Debe ser al menos 1 persona';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const horasDisponibles = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <svg className="w-7 h-7 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        Datos de la Reserva
      </h2>

      {selectedDate && (
        <div className="mb-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
          <p className="text-sm font-medium text-orange-800">
            Fecha seleccionada: <span className="font-bold">{selectedDate.toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="nombre" className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre completo *
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-900 ${
              errors.nombre ? 'border-red-400' : 'border-gray-200'
            }`}
            placeholder="Ingrese su nombre completo"
          />
          {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Correo electrónico *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-900 ${
              errors.email ? 'border-red-400' : 'border-gray-200'
            }`}
            placeholder="ejemplo@correo.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="telefono" className="block text-sm font-semibold text-gray-700 mb-2">
            Teléfono *
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-900 ${
              errors.telefono ? 'border-red-400' : 'border-gray-200'
            }`}
            placeholder="+34 600 123 456"
          />
          {errors.telefono && <p className="text-red-500 text-sm mt-1">{errors.telefono}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="personas" className="block text-sm font-semibold text-gray-700 mb-2">
              Número de personas *
            </label>
            <input
              type="number"
              id="personas"
              name="personas"
              min="1"
              max="20"
              value={formData.personas}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-900 font-medium ${
                errors.personas ? 'border-red-400' : 'border-gray-200'
              }`}
            />
            {errors.personas && <p className="text-red-500 text-sm mt-1">{errors.personas}</p>}
          </div>

          <div>
            <label htmlFor="hora" className="block text-sm font-semibold text-gray-700 mb-2">
              Hora *
            </label>
            <select
              id="hora"
              name="hora"
              value={formData.hora}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-gray-900 font-medium bg-white ${
                errors.hora ? 'border-red-400' : 'border-gray-200'
              }`}
            >
              <option value="">Seleccione una hora</option>
              {horasDisponibles.map(hora => (
                <option key={hora} value={hora}>{hora}</option>
              ))}
            </select>
            {errors.hora && <p className="text-red-500 text-sm mt-1">{errors.hora}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="comentarios" className="block text-sm font-semibold text-gray-700 mb-2">
            Comentarios adicionales
          </label>
          <textarea
            id="comentarios"
            name="comentarios"
            value={formData.comentarios}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all resize-none text-gray-900"
            placeholder="Alergias, preferencias, ocasión especial..."
          />
        </div>

        <button
          type="submit"
          disabled={!selectedDate}
          className={`w-full py-4 px-6 rounded-lg font-bold text-white text-lg transition-all transform ${
            selectedDate
              ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 hover:scale-[1.02] shadow-lg hover:shadow-xl'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {selectedDate ? 'Confirmar Reserva' : 'Seleccione una fecha primero'}
        </button>
      </form>
    </div>
  );
}
