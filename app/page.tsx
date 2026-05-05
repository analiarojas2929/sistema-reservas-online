'use client';

import { useState } from 'react';
import DateSelector from '@/components/DateSelector';
import ReservationForm, { ReservationData } from '@/components/ReservationForm';
import ConfirmationModal from '@/components/ConfirmationModal';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reservationData, setReservationData] = useState<ReservationData | null>(null);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleReservationSubmit = (data: ReservationData) => {
    setReservationData(data);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Resetear el formulario
    setSelectedDate(null);
    setReservationData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Sistema de Reservas</h1>
              <p className="text-gray-600 text-sm">Reserva tu mesa fácilmente</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Bienvenido a nuestro sistema de reservas
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Selecciona una fecha y completa tus datos para asegurar tu mesa. 
            Es rápido, fácil y seguro.
          </p>
        </div>

        {/* Steps Indicator */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              selectedDate ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
            }`}>
              {selectedDate ? '✓' : '1'}
            </div>
            <span className="font-semibold text-gray-700">Selecciona la fecha</span>
          </div>
          <div className="hidden md:block w-16 h-1 bg-orange-200"></div>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              selectedDate ? 'bg-orange-500 text-white' : 'bg-gray-300 text-gray-500'
            }`}>
              2
            </div>
            <span className={`font-semibold ${selectedDate ? 'text-gray-700' : 'text-gray-400'}`}>
              Completa tus datos
            </span>
          </div>
          <div className="hidden md:block w-16 h-1 bg-orange-200"></div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300 text-gray-500 flex items-center justify-center font-bold">
              3
            </div>
            <span className="font-semibold text-gray-400">Confirma tu reserva</span>
          </div>
        </div>

        {/* Reservation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Date Selector */}
          <div>
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                1. Selecciona una fecha
              </h3>
              <p className="text-gray-600">
                Elige el día que deseas visitarnos
              </p>
            </div>
            <DateSelector 
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
            />
          </div>

          {/* Reservation Form */}
          <div>
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                2. Completa tus datos
              </h3>
              <p className="text-gray-600">
                Ingresa la información de tu reserva
              </p>
            </div>
            <ReservationForm 
              selectedDate={selectedDate}
              onSubmit={handleReservationSubmit}
            />
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white p-6 rounded-xl shadow-md border-2 border-orange-100 hover:shadow-lg transition-shadow">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-lg text-gray-800 mb-2">Confirmación Inmediata</h4>
            <p className="text-gray-600 text-sm">
              Recibe la confirmación de tu reserva al instante por email
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-2 border-orange-100 hover:shadow-lg transition-shadow">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-bold text-lg text-gray-800 mb-2">100% Seguro</h4>
            <p className="text-gray-600 text-sm">
              Tus datos están protegidos y nunca serán compartidos
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border-2 border-orange-100 hover:shadow-lg transition-shadow">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-lg text-gray-800 mb-2">Soporte 24/7</h4>
            <p className="text-gray-600 text-sm">
              Estamos aquí para ayudarte en cualquier momento
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-2 border-orange-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            © 2026 Sistema de Reservas Online. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isModalOpen}
        reservationData={reservationData}
        selectedDate={selectedDate}
        onClose={handleCloseModal}
      />
    </div>
  );
}
