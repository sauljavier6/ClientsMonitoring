import React, { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createUser, getUserByTelefono } from '../../../api/customerApis/formApi';
import { toast } from 'react-toastify';

interface FormData {
  nombre: string;
  telefono: string;
  lada: string;
  correo: string;
  isWhatsapp: boolean;
  motivoCompra: string;
  sucursal: string;
}

export default function FormComponent() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    telefono: '',
    lada: '+52',
    correo: '',
    isWhatsapp: true,
    motivoCompra: '',
    sucursal: "",
  });


  const [isExistingUser, setIsExistingUser] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const [isTicket, setTicket] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(e.target.checked);
  };

  useEffect(() => {
    if (formData.telefono.length === 10) {
      let active = true;
      const fetchProduct = async () => {
        try {
          const data = await getUserByTelefono(formData.telefono);
          if (!active) return;
          setFormData({
            nombre: data.Name ?? '',
            telefono: data.Phone ?? formData.telefono,
            lada: data.Pais ?? '+52',
            correo: data.Email ?? '',
            isWhatsapp: data.IsWhatsapp ?? true,
            motivoCompra: data.MotivoCompra ?? '',
            sucursal: data.Sucursal ?? ''
          });
          setIsChecked(data.Termsandconditions);
          setIsExistingUser(true);
        } catch (error) {
          if (!active) return;
          setFormData({
            nombre: '',
            telefono: formData.telefono,
            lada: '+52',
            correo: '',
            isWhatsapp: true,
            motivoCompra: '',
            sucursal: ''
          });
          setIsChecked(false);
          setIsExistingUser(false);
          console.error("Error cargando usuario:", error);
        }
      };

      fetchProduct();
      return () => { active = false; };
    } else {
      setIsExistingUser(true)
    }
  }, [formData.telefono]);

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: createUser,
    onError: (error) => {
      toast.error(`${error.message}`, {
        position: "top-right",
      });
    },
    onSuccess: (data) => {
      const mensaje = data.message || "¡Bienvenido a la comunidad Smart +!";

      toast.success(mensaje, {
        position: "top-right",
        progressClassName: "custom-progress",
        icon: false,
      });

      setFormData({ nombre: '', telefono: '', lada: '+52', correo: '', isWhatsapp: true, motivoCompra: '', sucursal: '' });
      setIsChecked(false);
      setTicket('');

      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newuser = {
      Name: formData.nombre,
      Phone: formData.telefono,
      Pais: formData.lada,
      Email: formData.correo,
      Termsandconditions: isChecked,
      Ticket: isTicket,
      IsWhatsapp: formData.isWhatsapp,
      MotivoCompra: formData.motivoCompra,
      Sucursal: formData.sucursal
    };

    mutate(newuser);
  };

  const isFormValid =
    formData.nombre.trim() !== '' &&
    formData.correo.trim() !== '' &&
    formData.telefono.length === 10 &&
    formData.lada.trim() !== '' &&
    isTicket.length === 25 &&
    formData.motivoCompra !== '' &&
    formData.sucursal !== '' &&
    isChecked;

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-xl shadow"
    >
      <h2 className="text-xl font-bold mb-6 text-center text-red-600">
        Regístrate hoy para ser parte de nuestra comunidad exclusiva
        y recibe las mejores ofertas
      </h2>

      {/* Ticket */}
      <label className="block mb-4">
        <span className="block text-sm font-medium text-gray-500"># Ticket</span>
        <input
          type="text"
          name="ticket"
          placeholder="0000000000000000000000000"
          minLength={25}
          maxLength={25}
          value={isTicket}
          onChange={(e) => {
            const soloNumeros = e.target.value.replace(/\D/g, ''); // Elimina todo lo que no sea número
            setTicket(soloNumeros);
          }}
          required
          className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:ring-red-500 focus:border-red-500"
        />
      </label>

      {/* Teléfono */}
      <label className="block mb-4">
        <span className="block text-sm font-medium text-gray-500">Teléfono</span>
        <div className="flex gap-2">
          <select
            name="lada"
            value={formData.lada}
            onChange={handleChange}
            className="w-1/3 border border-gray-300 rounded-md shadow-sm px-3 py-2 text-gray-700"
            required
          >
            <option value="">País</option>
            <option value="+52">🇲🇽 +52 MX</option>
            <option value="+1">🇺🇸 +1 US</option>
            <option value="+57">🇨🇴 +57 CO</option>
            <option value="+34">🇪🇸 +34 ES</option>
          </select>
          <input
            type="tel"
            name="telefono"
            placeholder="Ej: 6644567890"
            value={formData.telefono}
            onChange={(e) => {
              const soloNumeros = e.target.value
                .replace(/\D/g, "")
                .slice(0, 10);

              setFormData((prev) => ({
                ...prev,
                telefono: soloNumeros,
              }));
            }}
            required
            className="w-2/3 border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        {formData.telefono.length > 0 &&
          formData.telefono.length < 10 && (
            <p className="text-red-500 text-xs mt-1">
              El teléfono debe contener exactamente 10 dígitos
            </p>
          )}
      </label>

      {/* isWhatsApp */}
      <label className="block mb-4">
        <span className="block text-sm font-medium text-gray-500 mb-2">
          ¿El número proporcionado cuenta con WhatsApp?
        </span>

        <div className="flex items-center gap-6">
          {/* Sí */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isWhatsapp === true}
              onChange={() =>
                setFormData({
                  ...formData,
                  isWhatsapp: true,
                })
              }
              className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
            />

            <span className="text-sm text-gray-700">Sí</span>
          </label>

          {/* No */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isWhatsapp === false}
              onChange={() =>
                setFormData({
                  ...formData,
                  isWhatsapp: false,
                })
              }
              className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
            />

            <span className="text-sm text-gray-700">No</span>
          </label>
        </div>
      </label>

      {/* Nombre */}
      <label className="block mb-4">
        <span className="block text-sm font-medium text-gray-500">Nombre completo</span>
        <input
          type="text"
          name="nombre"
          maxLength={254}
          disabled={isExistingUser}
          placeholder="Ej: Juan Carlos Rodríguez López"
          value={formData.nombre}
          onChange={(e) => {
            const soloLetras = e.target.value.replace(/[^a-zA-ZÁÉÍÓÚÑáéíóúñ\s]/g, '');
            e.target.value = soloLetras;
            handleChange(e);
          }}
          required
          className={`mt-1 block w-full px-3 py-2 rounded-md shadow-sm border 
            focus:ring-red-500 focus:border-red-500 
            ${isExistingUser
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-300'
              : 'bg-white text-black border-gray-300'}`}
        />
      </label>

      {/* Correo */}
      <label className="block mb-6">
        <span className="block text-sm font-medium text-gray-500">Correo electrónico</span>
        <input
          type="email"
          name="correo"
          maxLength={254}
          disabled={isExistingUser}
          placeholder="Ejemplo@correo.com"
          value={formData.correo}
          onChange={handleChange}
          required
          className={`mt-1 block w-full px-3 py-2 rounded-md shadow-sm border 
          focus:ring-red-500 focus:border-red-500 
          ${isExistingUser
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-300'
              : 'bg-white text-black border-gray-300'}`}
        />
      </label>

      {/* Motivo de compra */}
      <label className="block mb-6">
        <span className="block text-sm font-medium text-gray-500">
          Motivo de compra
        </span>

        <select
          name="motivoCompra"
          value={formData.motivoCompra}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-3 py-2 rounded-md shadow-sm border border-gray-300 bg-white text-black focus:ring-red-500 focus:border-red-500"
        >
          <option value="">Selecciona una opción</option>
          <option value="hogar">Hogar</option>
          <option value="negocio">Negocio</option>
          <option value="ambos">Ambos</option>
        </select>
      </label>

      {/* Sucursal */}
      <label className="block mb-6">
        <span className="block text-sm font-medium text-gray-500">
          Sucursal
        </span>

        <select
          name="sucursal"
          value={formData.sucursal}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-3 py-2 rounded-md shadow-sm border border-gray-300 bg-white text-black focus:ring-red-500 focus:border-red-500"
        >
          <option value="">Selecciona una sucursal</option>

          <option value="420">420 - LA MESA</option>
          <option value="422">422 - CENTRO</option>
          <option value="423">423 - SOLER</option>
          <option value="424">424 - LOPEZ MATEOS</option>
          <option value="425">425 - SALINAS</option>
          <option value="426">426 - BENITO JUAREZ</option>
          <option value="427">427 - TRANSPENINSULAR</option>
          <option value="428">428 - SAN LUIS RIO COLORADO</option>
          <option value="429">429 - ROSARITO</option>
          <option value="520">520 - INSURGENTES</option>
          <option value="521">521 - CASABLANCA</option>
          <option value="522">522 - NUEVO MEXICALI</option>
          <option value="593">593 - ALMACEN</option>
          <option value="530">530 - CASTILLO</option>
          <option value="531">531 - GALERIAS</option>
          <option value="532">532 - TECATE</option>
          <option value="533">533 - CETYS</option>
          <option value="534">534 - ALTABRISA</option>
          <option value="535">535 - VENTAS CORPORATIVAS</option>
        </select>
      </label>

      {/* Checkbox */}
      <div className="flex items-center space-x-2 mb-4">
        <input
          id="confidentiality"
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
          className="w-4 h-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
        />
        <label htmlFor="confidentiality" className="text-sm text-gray-700">
          Acepto los{' '}
          <a
            href="/politica-privacidad"
            className="underline text-red-600 hover:text-red-800"
          >
            términos y condiciones de confidencialidad
          </a>.
        </label>
      </div>

      {/* Botón */}
      <button
        type="submit"
        disabled={!isFormValid}
        className={`w-full ${isFormValid ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-300 cursor-not-allowed'
          } text-white font-medium py-2 px-4 rounded-lg`}
      >
        Unirte
      </button>

      {/* Imagen inferior */}
      <div className="mt-6 flex justify-center">
        <img
          src="/ticket.jpg"
          alt="Smart Final"
          className="w-full max-w-md rounded-lg shadow-md"
        />
      </div>
    </form>
  );
}
