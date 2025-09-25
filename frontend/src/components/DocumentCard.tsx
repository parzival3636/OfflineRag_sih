














// import { useNavigate } from 'react-router-dom';
// import { FileText, MessageSquare, Clock, CheckCircle, XCircle } from 'lucide-react';

// interface Document {
//   id: string;
//   title: string;
//   file_type: string;
//   file_size: number;
//   page_count: number;
//   status: string;
// }

// export default function DocumentCard({ doc }: { doc: Document }) {
//   const navigate = useNavigate();
  
//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'processed': return 'bg-green-100 text-green-800 border-green-200';
//       case 'processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
//       case 'error': return 'bg-red-100 text-red-800 border-red-200';
//       default: return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case 'processed': return <CheckCircle className="w-3 h-3" />;
//       case 'processing': return <Clock className="w-3 h-3" />;
//       case 'error': return <XCircle className="w-3 h-3" />;
//       default: return <Clock className="w-3 h-3" />;
//     }
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
//   };

//   return (
//     <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-300 hover:-translate-y-1 group">
//       <div className="flex items-start justify-between mb-4">
//         <div className="flex items-center space-x-3 flex-1 min-w-0">
//           <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
//             <FileText className="w-5 h-5 text-white" />
//           </div>
//           <div className="min-w-0 flex-1">
//             <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
//               {doc.title}
//             </h3>
//             <p className="text-sm text-gray-500">{doc.file_type.toUpperCase()}</p>
//           </div>
//         </div>
        
//         <div className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${getStatusColor(doc.status)}`}>
//           {getStatusIcon(doc.status)}
//           <span className="capitalize">{doc.status}</span>
//         </div>
//       </div>
      
//       <div className="space-y-3 mb-4">
//         <div className="grid grid-cols-2 gap-4 text-sm">
//           <div className="flex justify-between">
//             <span className="text-gray-500">Pages:</span>
//             <span className="font-medium text-gray-900">{doc.page_count}</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-500">Size:</span>
//             <span className="font-medium text-gray-900">{formatFileSize(doc.file_size)}</span>
//           </div>
//         </div>
        
//         {doc.status === 'processing' && (
//           <div className="w-full bg-gray-200 rounded-full h-1.5">
//             <div className="bg-yellow-500 h-1.5 rounded-full animate-pulse w-3/4 transition-all duration-300"></div>
//           </div>
//         )}
//       </div>
      
//       <button 
//         onClick={() => navigate(`/document/${doc.id}`)}
//         disabled={doc.status !== 'processed'}
//         className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-blue-600 disabled:hover:to-blue-700 flex items-center justify-center space-x-2 group"
//       >
//         <MessageSquare className="w-4 h-4" />
//         <span>{doc.status === 'processed' ? 'Start Q&A' : 'Processing...'}</span>
//       </button>
      
//       {doc.status === 'error' && (
//         <p className="text-xs text-red-600 mt-2 text-center">
//           Processing failed. Please try uploading again.
//         </p>
//       )}
//     </div>
//   );
// }










import { FileText, MessageSquare, Clock, CheckCircle, XCircle } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  file_type: string;
  file_size: number;
  page_count: number;
  status: string;
}

export default function DocumentCard({ doc }: { doc: Document }) {
  const getStatusColor = (status: string) => {
    // Handle both old status values and new ones
    const normalizedStatus = status === 'C' ? 'processed' : 
                           status === 'P' ? 'processing' : 
                           status === 'F' ? 'error' : status;
    
    switch (normalizedStatus) {
      case 'processed': return 'bg-green-100 text-green-800 border-green-200';
      case 'processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'error': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    const normalizedStatus = status === 'C' ? 'processed' : 
                           status === 'P' ? 'processing' : 
                           status === 'F' ? 'error' : status;
    
    switch (normalizedStatus) {
      case 'processed': return <CheckCircle className="w-3 h-3" />;
      case 'processing': return <Clock className="w-3 h-3" />;
      case 'error': return <XCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const getStatusText = (status: string) => {
    const normalizedStatus = status === 'C' ? 'processed' : 
                           status === 'P' ? 'processing' : 
                           status === 'F' ? 'error' : status;
    
    switch (normalizedStatus) {
      case 'processed': return 'Ready';
      case 'processing': return 'Processing';
      case 'error': return 'Failed';
      default: return 'Pending';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const isProcessed = doc.status === 'C' || doc.status === 'processed';
  const isProcessing = doc.status === 'P' || doc.status === 'processing';
  const hasError = doc.status === 'F' || doc.status === 'error';

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-300 hover:-translate-y-1 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
              {doc.title}
            </h3>
            <p className="text-sm text-gray-500">{doc.file_type.toUpperCase()}</p>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${getStatusColor(doc.status)}`}>
          {getStatusIcon(doc.status)}
          <span>{getStatusText(doc.status)}</span>
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Pages:</span>
            <span className="font-medium text-gray-900">
              {doc.page_count ? doc.page_count : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Size:</span>
            <span className="font-medium text-gray-900">{formatFileSize(doc.file_size)}</span>
          </div>
        </div>
        
        {isProcessing && (
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div className="bg-yellow-500 h-1.5 rounded-full animate-pulse w-3/4 transition-all duration-300"></div>
          </div>
        )}
      </div>
      
      {/* Only show button if document is processed */}
      {isProcessed && (
        <button 
          onClick={() => window.location.href = `/document/${doc.id}`}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2 group"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Start Q&A</span>
        </button>
      )}
      
      {hasError && (
        <div className="space-y-2">
          <p className="text-xs text-red-600 text-center">
            Processing failed. Please try uploading again.
          </p>
          <button 
            onClick={() => window.location.href = '/upload'}
            className="w-full bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors border border-red-200"
          >
            Re-upload Document
          </button>
        </div>
      )}
      
      {isProcessing && (
        <div className="text-center">
          <p className="text-sm text-yellow-700 font-medium">Processing document...</p>
          <p className="text-xs text-yellow-600 mt-1">This may take a few minutes</p>
        </div>
      )}
    </div>
  );
}