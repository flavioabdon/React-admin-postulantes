import CryptoJS from 'crypto-js';

const API_BASE = 'http://34.176.30.132:3000/api';

class ApiService {
  private getHeaders(token?: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return response.json();
  }

  // Auth
  async login(username: string, password: string) {
    const hashedPassword = CryptoJS.MD5(password).toString();
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ username, password: hashedPassword }),
    });
    return this.handleResponse(response);
  }

  // Postulantes (TICs)
  async getAllPostulantes(token: string) {
    const response = await fetch(`${API_BASE}/postulante/getAllPostulante`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async getAllDescartados(token: string) {
    const response = await fetch(`${API_BASE}/postulante/getAllDescartado`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async getPostulanteById(id: number, token: string) {
    const response = await fetch(`${API_BASE}/postulante/getPostulanteId/${id}`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async setSeleccionado(data: { id_postulante: number; id_usuario_que_selecciono: number; fecha: string }, token: string) {
    const response = await fetch(`${API_BASE}/postulante/setSeleccionado`, {
      method: 'POST',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async setDescartado(data: { id_postulante: number; id_usuario_que_descarto: number; motivo_descarte: string; fecha: string }, token: string) {
    const response = await fetch(`${API_BASE}/postulante/setDescartado`, {
      method: 'POST',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  // Asesoría Legal
  async getAllAdjudicados(token: string) {
    const response = await fetch(`${API_BASE}/asesoriaLegal/getAllAdjudicado`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async getAdjudicadoById(id: number, token: string) {
    const response = await fetch(`${API_BASE}/asesoriaLegal/getAdjudicadoId/${id}`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async getConContrato(token: string) {
    const response = await fetch(`${API_BASE}/asesoriaLegal/getConContrato`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async setPDSE(id: number, nro_pdse: string, token: string) {
    const response = await fetch(`${API_BASE}/asesoriaLegal/setPDSE/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(token),
      body: JSON.stringify({ nro_pdse }),
    });
    return this.handleResponse(response);
  }

  // JAF
  async getAllSeleccionados(token: string) {
    const response = await fetch(`${API_BASE}/jaf/getAllSeleccionados`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async getJafAdjudicados(token: string) {
    const response = await fetch(`${API_BASE}/jaf/getAllAdjudicados`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async updateRegistro(id: number, data: any, token: string) {
    const response = await fetch(`${API_BASE}/jaf/updateRegistro/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  // Procesos de Contratación
  async getAllProcesosContratacion(token: string) {
    const response = await fetch(`${API_BASE}/procesoContratacion/getAllProcesoContratacion`, {
      headers: this.getHeaders(token),
    });
    return this.handleResponse(response);
  }

  async createProcesoContratacion(data: any, token: string) {
    const response = await fetch(`${API_BASE}/procesoContratacion/setNuevoProcesoContratacion`, {
      method: 'POST',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async updateProcesoContratacion(id: number, data: any, token: string) {
    const response = await fetch(`${API_BASE}/procesoContratacion/setActualizarProcesoContratacion/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }
}

export const apiService = new ApiService();