import React, { useState, useEffect } from 'react';
import { Eye, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';
import { Adjudicado, ConContrato } from '../../types';
import Modal from '../common/Modal';
import LoadingSpinner from '../common/LoadingSpinner';

const AsesoriaLegalDashboard: React.FC = () => {
  const { user } = useAuth();
  const [adjudicados, setAdjudicados] = useState<Adjudicado[]>([]);
  const [contratos, setContratos] = useState<ConContrato[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAdjudicado, setSelectedAdjudicado] = useState<Adjudicado | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showPDSEModal, setShowPDSEModal] = useState(false);
  const [selectedContrato, setSelectedContrato] = useState<ConContrato | null>(null);
  const [nroPDSE, setNroPDSE] = useState('');
  const [pdseLoading, setPdseLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    if (!user?.token) return;
    
    try {
      const [adjudicadosList, contratosList] = await Promise.all([
        apiService.getAllAdjudicados(user.token),
        apiService.getConContrato(user.token),
      ]);
      
      setAdjudicados(adjudicadosList);
      setContratos(contratosList);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id: number) => {
    if (!user?.token) return;
    
    try {
      const details = await apiService.getAdjudicadoById(id, user.token);
      setSelectedAdjudicado(details);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching details:', error);
    }
  };

  const handleAddPDSE = (contrato: ConContrato) => {
    setSelectedContrato(contrato);
    setNroPDSE('');
    setShowPDSEModal(true);
  };

  const handleSavePDSE = async () => {
    if (!selectedContrato || !user?.token || !nroPDSE.trim()) return;
    
    setPdseLoading(true);
    
    try {
      await apiService.setPDSE(selectedContrato.id, nroPDSE, user.token);
      setShowPDSEModal(false);
      await loadData(); // Reload data
    } catch (error) {
      console.error('Error updating PDSE:', error);
    } finally {
      setPdseLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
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
                  Celular
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nro. Control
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
                    {adjudicado.celular}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {adjudicado.nro_control}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleViewDetails(adjudicado.id)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Contratos</h2>
          <p className="text-sm text-gray-600 mt-1">{contratos.length} personas con contrato</p>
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
                  PDSE
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {contratos.map((contrato) => (
                <tr key={contrato.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {contrato.nombre} {contrato.apellido_paterno} {contrato.apellido_materno}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contrato.cedula_identidad}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contrato.celular}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contrato.nro_pdse || 'No asignado'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleAddPDSE(contrato)}
                      className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Añadir PDSE
                    </button>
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
        title="Detalles del Adjudicado"
        maxWidth="xl"
      >
        {selectedAdjudicado && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <p className="mt-1 text-sm text-gray-900">{selectedAdjudicado.nombre}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Cédula</label>
                <p className="mt-1 text-sm text-gray-900">{selectedAdjudicado.cedula_identidad}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Celular</label>
                <p className="mt-1 text-sm text-gray-900">{selectedAdjudicado.celular}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Nro. Control</label>
                <p className="mt-1 text-sm text-gray-900">{selectedAdjudicado.nro_control}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Nro. Grupo</label>
                <p className="mt-1 text-sm text-gray-900">{selectedAdjudicado.nro_grupo || 'No asignado'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Nro. Adjudicación</label>
                <p className="mt-1 text-sm text-gray-900">{selectedAdjudicado.nro_adjudicacion}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showPDSEModal}
        onClose={() => setShowPDSEModal(false)}
        title="Añadir PDSE"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número PDSE
            </label>
            <input
              type="text"
              value={nroPDSE}
              onChange={(e) => setNroPDSE(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ingrese el número PDSE"
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowPDSEModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSavePDSE}
              disabled={pdseLoading || !nroPDSE.trim()}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {pdseLoading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AsesoriaLegalDashboard;