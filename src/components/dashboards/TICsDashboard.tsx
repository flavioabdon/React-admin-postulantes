import React, { useState, useEffect } from 'react';
import { Eye, ChevronDown, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';
import { Postulante, PostulanteDetalle } from '../../types';
import Modal from '../common/Modal';
import LoadingSpinner from '../common/LoadingSpinner';

const TICsDashboard: React.FC = () => {
  const { user } = useAuth();
  const [postulantes, setPostulantes] = useState<Postulante[]>([]);
  const [descartados, setDescartados] = useState<Postulante[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPostulante, setSelectedPostulante] = useState<PostulanteDetalle | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    if (!user?.token) return;
    
    try {
      const [postulantesList, descartadosList] = await Promise.all([
        apiService.getAllPostulantes(user.token),
        apiService.getAllDescartados(user.token),
      ]);
      
      setPostulantes(postulantesList);
      setDescartados(descartadosList);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id: number) => {
    if (!user?.token) return;
    
    try {
      const details = await apiService.getPostulanteById(id, user.token);
      setSelectedPostulante(details);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching details:', error);
    }
  };

  const handleAction = async (postulante: Postulante, action: 'seleccionado' | 'descartado') => {
    if (!user?.token) return;
    
    setActionLoading(postulante.id);
    
    try {
      const currentDate = new Date().toISOString().split('T')[0];
      
      if (action === 'seleccionado') {
        await apiService.setSeleccionado({
          id_postulante: postulante.id,
          id_usuario_que_selecciono: user.id,
          fecha: currentDate,
        }, user.token);
      } else {
        await apiService.setDescartado({
          id_postulante: postulante.id,
          id_usuario_que_descarto: user.id,
          motivo_descarte: 'Descartado por TICs',
          fecha: currentDate,
        }, user.token);
      }
      
      // Reload data
      await loadData();
    } catch (error) {
      console.error('Error updating postulante:', error);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Postulantes Activos</h2>
          <p className="text-sm text-gray-600 mt-1">{postulantes.length} postulantes registrados</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cédula
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Celular
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Carrera
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Experiencia
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {postulantes.map((postulante) => (
                <tr key={postulante.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {postulante.nombre}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.cedula_identidad}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.celular}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.carrera}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.experiencia_general} años
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleViewDetails(postulante.id)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <div className="relative inline-block">
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            handleAction(postulante, e.target.value as 'seleccionado' | 'descartado');
                            e.target.value = '';
                          }
                        }}
                        className="appearance-none bg-white border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={actionLoading === postulante.id}
                      >
                        <option value="">Seleccionar acción</option>
                        <option value="seleccionado">Seleccionar</option>
                        <option value="descartado">Descartar</option>
                      </select>
                      <ChevronDown className="absolute right-1 top-1/2 transform -translate-y-1/2 h-4 w-4 pointer-events-none" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Postulantes Descartados</h2>
          <p className="text-sm text-gray-600 mt-1">{descartados.length} postulantes descartados</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cédula
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Celular
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Carrera
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {descartados.map((postulante) => (
                <tr key={postulante.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {postulante.nombre}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.cedula_identidad}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.celular}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {postulante.carrera}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Detalles del Postulante"
        maxWidth="xl"
      >
        {selectedPostulante && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                <p className="mt-1 text-sm text-gray-900">{selectedPostulante.nombre}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Cédula de Identidad</label>
                <p className="mt-1 text-sm text-gray-900">{selectedPostulante.cedula_identidad}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Celular</label>
                <p className="mt-1 text-sm text-gray-900">{selectedPostulante.celular}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Carrera</label>
                <p className="mt-1 text-sm text-gray-900">{selectedPostulante.carrera}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Experiencia General</label>
                <p className="mt-1 text-sm text-gray-900">{selectedPostulante.experiencia_general} años</p>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <h4 className="text-lg font-medium text-gray-900 mb-3">Archivos</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Archivo CI</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Hoja de Vida</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">No Militancia</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Screenshot Celular</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TICsDashboard;