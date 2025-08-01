import React, { useState, useEffect } from 'react';
import { Eye, Plus, Edit, FileText } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';
import { Seleccionado, Adjudicado, ProcesoContratacion } from '../../types';
import Modal from '../common/Modal';
import LoadingSpinner from '../common/LoadingSpinner';

const JAFDashboard: React.FC = () => {
  const { user } = useAuth();
  const [seleccionados, setSeleccionados] = useState<Seleccionado[]>([]);
  const [adjudicados, setAdjudicados] = useState<Adjudicado[]>([]);
  const [procesos, setProcesos] = useState<ProcesoContratacion[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modals
  const [showContratacionModal, setShowContratacionModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showProcesoModal, setShowProcesoModal] = useState(false);
  
  // Selected items
  const [selectedSeleccionado, setSelectedSeleccionado] = useState<Seleccionado | null>(null);
  const [selectedAdjudicado, setSelectedAdjudicado] = useState<Adjudicado | null>(null);
  
  // Form states
  const [contratacionForm, setContratacionForm] = useState({
    id_proceso_contratacion: '',
    nro_control: '',
    nro_grupo: '',
    nro_adjudicacion: '',
    nro_preventivo: '',
    nro_certificacion_poa: '',
    nro_fuc: '',
  });
  
  const [procesoForm, setProcesoForm] = useState({
    nombre_proceso: '',
    descripcion: '',
    fecha_inicio: '',
    fecha_fin: '',
  });
  
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    if (!user?.token) return;
    
    try {
      const [seleccionadosList, adjudicadosList, procesosList] = await Promise.all([
        apiService.getAllSeleccionados(user.token),
        apiService.getJafAdjudicados(user.token),
        apiService.getAllProcesosContratacion(user.token),
      ]);
      
      setSeleccionados(seleccionadosList);
      setAdjudicados(adjudicadosList);
      setProcesos(procesosList);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContratacion = (seleccionado: Seleccionado) => {
    setSelectedSeleccionado(seleccionado);
    setContratacionForm({
      id_proceso_contratacion: '',
      nro_control: '',
      nro_grupo: '',
      nro_adjudicacion: '',
      nro_preventivo: '',
      nro_certificacion_poa: '',
      nro_fuc: '',
    });
    setShowContratacionModal(true);
  };

  const handleEditAdjudicado = (adjudicado: Adjudicado) => {
    setSelectedAdjudicado(adjudicado);
    setContratacionForm({
      id_proceso_contratacion: '',
      nro_control: adjudicado.nro_control.toString(),
      nro_grupo: adjudicado.nro_grupo?.toString() || '',
      nro_adjudicacion: adjudicado.nro_adjudicacion.toString(),
      nro_preventivo: adjudicado.nro_preventivo.toString(),
      nro_certificacion_poa: adjudicado.nro_certificacion_poa.toString(),
      nro_fuc: adjudicado.nro_fuc.toString(),
    });
    setShowEditModal(true);
  };

  const handleSaveContratacion = async () => {
    if (!selectedSeleccionado || !user?.token) return;
    
    setActionLoading(true);
    
    try {
      await apiService.updateRegistro(selectedSeleccionado.id, contratacionForm, user.token);
      setShowContratacionModal(false);
      await loadData();
    } catch (error) {
      console.error('Error saving contratacion:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateAdjudicado = async () => {
    if (!selectedAdjudicado || !user?.token) return;
    
    setActionLoading(true);
    
    try {
      await apiService.updateRegistro(selectedAdjudicado.id, contratacionForm, user.token);
      setShowEditModal(false);
      await loadData();
    } catch (error) {
      console.error('Error updating adjudicado:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateProceso = async () => {
    if (!user?.token) return;
    
    setActionLoading(true);
    
    try {
      await apiService.createProcesoContratacion(procesoForm, user.token);
      setShowProcesoModal(false);
      setProcesoForm({
        nombre_proceso: '',
        descripcion: '',
        fecha_inicio: '',
        fecha_fin: '',
      });
      await loadData();
    } catch (error) {
      console.error('Error creating proceso:', error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      {/* Header with Create Process Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard JAF</h1>
        <button
          onClick={() => setShowProcesoModal(true)}
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
        >
          <FileText className="h-4 w-4 mr-2" />
          Crear Proceso
        </button>
      </div>

      {/* Seleccionados Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Seleccionados</h2>
          <p className="text-sm text-gray-600 mt-1">{seleccionados.length} personas seleccionadas</p>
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
                  Dirección
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {seleccionados.map((seleccionado) => (
                <tr key={seleccionado.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {seleccionado.nombre}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {seleccionado.cedula_identidad}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {seleccionado.celular}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {seleccionado.direccion}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleAddContratacion(seleccionado)}
                      className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Añadir Contratación
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjudicados Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Adjudicados</h2>
          <p className="text-sm text-gray-600 mt-1">{adjudicados.length} personas adjudicadas</p>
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
                  Nro. Control
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nro. Adjudicación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {adjudicados.map((adjudicado) => (
                <tr key={adjudicado.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {adjudicado.nombre}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {adjudicado.cedula_identidad}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {adjudicado.nro_control}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {adjudicado.nro_adjudicacion}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEditAdjudicado(adjudicado)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contratación Modal */}
      <Modal
        isOpen={showContratacionModal}
        onClose={() => setShowContratacionModal(false)}
        title="Añadir Contratación"
        maxWidth="xl"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Proceso de Contratación
            </label>
            <select
              value={contratacionForm.id_proceso_contratacion}
              onChange={(e) => setContratacionForm({ ...contratacionForm, id_proceso_contratacion: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccionar proceso</option>
              {procesos.map((proceso) => (
                <option key={proceso.id} value={proceso.id}>
                  {proceso.nombre_proceso} - {proceso.unidad_solicitante}
                </option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Control
              </label>
              <input
                type="text"
                value={contratacionForm.nro_control}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_control: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Grupo
              </label>
              <input
                type="text"
                value={contratacionForm.nro_grupo}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_grupo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Adjudicación
              </label>
              <input
                type="text"
                value={contratacionForm.nro_adjudicacion}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_adjudicacion: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Preventivo
              </label>
              <input
                type="text"
                value={contratacionForm.nro_preventivo}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_preventivo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Certificación POA
              </label>
              <input
                type="text"
                value={contratacionForm.nro_certificacion_poa}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_certificacion_poa: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. FUC
              </label>
              <input
                type="text"
                value={contratacionForm.nro_fuc}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_fuc: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowContratacionModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSaveContratacion}
              disabled={actionLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {actionLoading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Editar Adjudicado"
        maxWidth="xl"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Control
              </label>
              <input
                type="text"
                value={contratacionForm.nro_control}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_control: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Grupo
              </label>
              <input
                type="text"
                value={contratacionForm.nro_grupo}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_grupo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Adjudicación
              </label>
              <input
                type="text"
                value={contratacionForm.nro_adjudicacion}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_adjudicacion: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Preventivo
              </label>
              <input
                type="text"
                value={contratacionForm.nro_preventivo}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_preventivo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. Certificación POA
              </label>
              <input
                type="text"
                value={contratacionForm.nro_certificacion_poa}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_certificacion_poa: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nro. FUC
              </label>
              <input
                type="text"
                value={contratacionForm.nro_fuc}
                onChange={(e) => setContratacionForm({ ...contratacionForm, nro_fuc: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowEditModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleUpdateAdjudicado}
              disabled={actionLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {actionLoading ? 'Actualizando...' : 'Actualizar'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Create Process Modal */}
      <Modal
        isOpen={showProcesoModal}
        onClose={() => setShowProcesoModal(false)}
        title="Crear Proceso de Contratación"
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre del Proceso
            </label>
            <input
              type="text"
              value={procesoForm.nombre_proceso}
              onChange={(e) => setProcesoForm({ ...procesoForm, nombre_proceso: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ingrese el nombre del proceso"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción
            </label>
            <textarea
              value={procesoForm.descripcion}
              onChange={(e) => setProcesoForm({ ...procesoForm, descripcion: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ingrese la descripción del proceso"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Inicio
              </label>
              <input
                type="date"
                value={procesoForm.fecha_inicio}
                onChange={(e) => setProcesoForm({ ...procesoForm, fecha_inicio: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Fin
              </label>
              <input
                type="date"
                value={procesoForm.fecha_fin}
                onChange={(e) => setProcesoForm({ ...procesoForm, fecha_fin: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowProcesoModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleCreateProceso}
              disabled={actionLoading || !procesoForm.nombre_proceso.trim()}
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {actionLoading ? 'Creando...' : 'Crear Proceso'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default JAFDashboard;