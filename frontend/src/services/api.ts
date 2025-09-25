




















// import axios from 'axios';

// // Updated API base URL to match your backend
// const API_BASE = 'http://127.0.0.1:8000/api';

// // Enhanced axios configuration for longer responses
// axios.defaults.timeout = 120000; // 2 minutes for complex queries
// axios.interceptors.request.use(request => {
//   console.log('Starting Request:', request.url, request.data);
//   return request;
// });

// axios.interceptors.response.use(
//   response => {
//     console.log('Response received:', {
//       url: response.config.url,
//       status: response.status,
//       dataLength: JSON.stringify(response.data).length
//     });
//     return response;
//   },
//   error => {
//     console.error('API Error:', {
//       url: error.config?.url,
//       status: error.response?.status,
//       message: error.response?.data || error.message
//     });
//     return Promise.reject(error);
//   }
// );

// export const uploadDocument = (file: File) => {
//   const formData = new FormData();
//   formData.append('file', file);
//   return axios.post(`${API_BASE}/upload/`, formData, {
//     headers: {
//       'Content-Type': 'multipart/form-data',
//     },
//     timeout: 300000, // 5 minutes for large file uploads
//   });
// };

// export const listDocuments = () => axios.get(`${API_BASE}/documents/`);

// // Enhanced query function with longer timeout for comprehensive responses
// export const queryDocument = (docId: string, question: string) => 
//   axios.post(`${API_BASE}/query/`, { 
//     doc_id: docId, 
//     question: question 
//   }, {
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     timeout: 180000, // 3 minutes for complex queries like "entire document" or "10 MCQs"
//   });

















import axios from 'axios';

// API base URL - update this to match your backend
const API_BASE = 'http://127.0.0.1:8000/api';

// Enhanced axios configuration for longer responses
axios.defaults.timeout = 120000; // 2 minutes for complex queries
axios.defaults.headers.common['Content-Type'] = 'application/json';

// Request interceptor for logging
axios.interceptors.request.use(
  (request) => {
    console.log('Starting Request:', {
      url: request.url,
      method: request.method,
      data: request.data
    });
    return request;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for logging and error handling
axios.interceptors.response.use(
  (response) => {
    console.log('Response received:', {
      url: response.config.url,
      status: response.status,
      dataLength: JSON.stringify(response.data).length
    });
    return response;
  },
  (error) => {
    console.error('API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.response?.data || error.message,
      data: error.response?.data
    });

    // Handle common error scenarios
    if (error.response?.status === 404) {
      console.error('Resource not found');
    } else if (error.response?.status === 500) {
      console.error('Server error occurred');
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout');
    }

    return Promise.reject(error);
  }
);

// File upload function with progress tracking
export const uploadDocument = (file: File, onProgress?: (progress: number) => void) => {
  const formData = new FormData();
  formData.append('file', file);
  
  return axios.post(`${API_BASE}/upload/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    timeout: 300000, // 5 minutes for large file uploads
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(progress);
      }
    }
  });
};

// List all documents with optional filtering
export const listDocuments = (params?: {
  search?: string;
  file_type?: string;
  status?: string;
  limit?: number;
  offset?: number;
}) => {
  const queryParams = new URLSearchParams();
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, value.toString());
      }
    });
  }
  
  const url = `${API_BASE}/documents/${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  return axios.get(url);
};

// Get single document details
export const getDocument = (docId: string) => {
  return axios.get(`${API_BASE}/documents/${docId}/`);
};

// Enhanced query function with comprehensive options
export const queryDocument = (
  docId: string, 
  question: string, 
  options?: {
    max_tokens?: number;
    temperature?: number;
    include_sources?: boolean;
  }
) => {
  const payload = {
    doc_id: docId,
    question: question,
    ...options
  };

  return axios.post(`${API_BASE}/query/`, payload, {
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 180000, // 3 minutes for complex queries like "entire document" or "10 MCQs"
  });
};

// Delete document
export const deleteDocument = (docId: string) => {
  return axios.delete(`${API_BASE}/documents/${docId}/`);
};

// Get document processing status
export const getDocumentStatus = (docId: string) => {
  return axios.get(`${API_BASE}/documents/${docId}/status/`);
};

// Bulk operations
export const bulkDeleteDocuments = (docIds: string[]) => {
  return axios.post(`${API_BASE}/documents/bulk-delete/`, {
    document_ids: docIds
  });
};

// Search within document content
export const searchInDocument = (docId: string, searchTerm: string) => {
  return axios.post(`${API_BASE}/documents/${docId}/search/`, {
    query: searchTerm
  });
};

// Get document statistics
export const getDocumentStats = () => {
  return axios.get(`${API_BASE}/documents/stats/`);
};

// Export chat history
export const exportChatHistory = (docId: string, format: 'json' | 'txt' = 'json') => {
  return axios.get(`${API_BASE}/documents/${docId}/chat-history/`, {
    params: { format },
    responseType: format === 'json' ? 'json' : 'blob'
  });
};

// Health check
export const healthCheck = () => {
  return axios.get(`${API_BASE}/health/`);
};

// Configuration for different environments
export const config = {
  development: {
    baseURL: 'http://127.0.0.1:8000/api',
    timeout: 120000,
  },
  production: {
    baseURL: process.env.REACT_APP_API_BASE_URL || 'https://your-production-api.com/api',
    timeout: 60000,
  }
};

// Initialize API based on environment
export const initializeAPI = () => {
  const environment = process.env.NODE_ENV || 'development';
  const apiConfig = config[environment as keyof typeof config] || config.development;
  
  axios.defaults.baseURL = apiConfig.baseURL;
  axios.defaults.timeout = apiConfig.timeout;
  
  console.log(`API initialized for ${environment} environment:`, apiConfig);
};

// Call initialization
initializeAPI();