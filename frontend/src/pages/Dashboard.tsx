







// import { useEffect, useState } from 'react';
// import { listDocuments } from '../services/api';
// import DocumentCard from '../components/DocumentCard';
// import { Link } from 'react-router-dom';
// import { Upload, FileText, Search, Settings, Menu, X } from 'lucide-react';

// interface Document {
//   id: string;
//   title: string;
//   file_type: string;
//   file_size: number;
//   page_count: number;
//   status: string;
// }

// export default function Dashboard() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   useEffect(() => {
//     loadDocuments();
//   }, []);

//   const loadDocuments = async () => {
//     try {
//       const response = await listDocuments();
//       setDocuments(response.data);
//     } catch (error) {
//       console.error('Failed to load documents:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const filteredDocuments = documents.filter(doc =>
//     doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     doc.file_type.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const getStatusStats = () => {
//     const stats = documents.reduce((acc, doc) => {
//       acc[doc.status] = (acc[doc.status] || 0) + 1;
//       return acc;
//     }, {} as Record<string, number>);
//     return stats;
//   };

//   const stats = getStatusStats();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
//       {/* Mobile Sidebar Overlay */}
//       {isSidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
//         isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
//       } lg:translate-x-0 lg:static lg:w-80`}>
//         <div className="p-6 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
//                 <FileText className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold text-gray-900">DocuChat</h1>
//                 <p className="text-sm text-gray-500">AI Document Assistant</p>
//               </div>
//             </div>
//             <button
//               onClick={() => setIsSidebarOpen(false)}
//               className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//         </div>

//         <div className="p-6 space-y-6">
//           {/* Quick Stats */}
//           <div className="space-y-3">
//             <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Library Stats</h3>
//             <div className="grid grid-cols-2 gap-3">
//               <div className="bg-blue-50 p-3 rounded-lg">
//                 <div className="text-2xl font-bold text-blue-600">{documents.length}</div>
//                 <div className="text-xs text-blue-600">Total Documents</div>
//               </div>
              
//             </div>
//           </div>

//           {/* Quick Actions */}
//           <div className="space-y-3">
//             <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Quick Actions</h3>
//             <Link
//               to="/upload"
//               className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2"
//             >
//               <Upload className="w-5 h-5" />
//               <span>Upload Document</span>
//             </Link>
//           </div>

//           {/* Recent Activity */}
//           <div className="space-y-3">
//             <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Recent Documents</h3>
//             <div className="space-y-2">
//               {documents.slice(0, 3).map((doc) => (
//                 <Link
//                   key={doc.id}
//                   to={`/document/${doc.id}`}
//                   className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//                 >
//                   <div className="font-medium text-sm text-gray-900 truncate">{doc.title}</div>
//                   <div className="text-xs text-gray-500">{doc.file_type.toUpperCase()} • {doc.page_count} pages</div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="lg:ml-80">
//         {/* Header */}
//         <div className="bg-white shadow-sm border-b border-gray-200">
//           <div className="px-6 py-4">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-4">
//                 <button
//                   onClick={() => setIsSidebarOpen(true)}
//                   className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
//                 >
//                   <Menu className="w-5 h-5" />
//                 </button>
//                 <div>
//                   <h1 className="text-2xl font-bold text-gray-900">Document Library</h1>
//                   <p className="text-gray-600">Manage and interact with your documents</p>
//                 </div>
//               </div>
//               <Link
//                 to="/upload"
//                 className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-2"
//               >
//                 <Upload className="w-4 h-4" />
//                 <span>Upload New</span>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Search and Filters */}
//         <div className="p-6">
//           <div className="mb-6">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search documents by name or type..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               />
//             </div>
//           </div>

//           {/* Documents Grid */}
//           {isLoading ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {[...Array(8)].map((_, i) => (
//                 <div key={i} className="bg-white p-6 rounded-xl shadow-sm animate-pulse">
//                   <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
//                   <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
//                   <div className="h-3 bg-gray-200 rounded w-2/3 mb-4"></div>
//                   <div className="h-10 bg-gray-200 rounded"></div>
//                 </div>
//               ))}
//             </div>
//           ) : filteredDocuments.length === 0 ? (
//             <div className="text-center py-12">
//               <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">
//                 {searchTerm ? 'No documents found' : 'No documents yet'}
//               </h3>
//               <p className="text-gray-500 mb-6">
//                 {searchTerm 
//                   ? 'Try adjusting your search terms' 
//                   : 'Upload your first document to get started with AI-powered Q&A'
//                 }
//               </p>
//               {!searchTerm && (
//                 <Link
//                   to="/upload"
//                   className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
//                 >
//                   <Upload className="w-5 h-5" />
//                   <span>Upload Your First Document</span>
//                 </Link>
//               )}
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {filteredDocuments.map((doc) => (
//                 <DocumentCard key={doc.id} doc={doc} />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }








































import { useEffect, useState } from 'react';
import { listDocuments } from '../services/api';
import DocumentCard from '../components/DocumentCard';
import { Link } from 'react-router-dom';
import { Upload, FileText, Search, Menu, X } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  file_type: string;
  file_size: number;
  page_count: number;
  status: string;
}

export default function Dashboard() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const response = await listDocuments();
      setDocuments(response.data);
    } catch (error) {
      console.error('Failed to load documents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.file_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 lg:static lg:w-80`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">DocuChat</h1>
                <p className="text-sm text-gray-500">AI Document Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Library Stats</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{documents.length}</div>
                <div className="text-xs text-blue-600">Total Documents</div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {documents.filter(doc => doc.status === 'C').length}
                </div>
                <div className="text-xs text-green-600">Ready for Q&A</div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Quick Actions</h3>
            <Link
              to="/upload"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Document</span>
            </Link>
          </div>

          {/* Recent Activity */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Recent Documents</h3>
            <div className="space-y-2">
              {documents.slice(0, 3).map((doc) => (
                <Link
                  key={doc.id}
                  to={`/document/${doc.id}`}
                  className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <div className="font-medium text-sm text-gray-900 truncate">{doc.title}</div>
                  <div className="text-xs text-gray-500">{doc.file_type.toUpperCase()} • {doc.page_count} pages</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-80 flex flex-col min-h-screen">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Document Library</h1>
                  <p className="text-gray-600">Manage and interact with your documents</p>
                </div>
              </div>
              <Link
                to="/upload"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-2"
              >
                <Upload className="w-4 h-4" />
                <span>Upload New</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-4">
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search documents by name or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              />
            </div>
          </div>

          {/* Documents Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow-sm animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded mt-3"></div>
                </div>
              ))}
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                {searchTerm ? 'No documents found' : 'No documents yet'}
              </h3>
              <p className="text-gray-500 mb-4">
                {searchTerm 
                  ? 'Try adjusting your search terms' 
                  : 'Upload your first document to get started'
                }
              </p>
              {!searchTerm && (
                <Link
                  to="/upload"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Document</span>
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredDocuments.map((doc) => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}