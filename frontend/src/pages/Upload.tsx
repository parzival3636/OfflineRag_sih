// import FileUpload from '../components/FileUpload';
// import { Link } from 'react-router-dom';

// export default function Upload() {
//   return (
//     <div className="p-6 max-w-2xl mx-auto">
//       <div className="flex items-center mb-6">
//         <Link to="/" className="text-blue-600 hover:underline mr-4">
//           &larr; Back to Library
//         </Link>
//         <h1 className="text-2xl font-bold">Upload Document</h1>
//       </div>
//       <FileUpload />
//     </div>
//   );
// }











import { useState } from 'react';
import { Link } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import QAInterface from '../components/QAInterface';
import { ArrowLeft, FileText, MessageSquare } from 'lucide-react';

export default function Upload() {
  const [uploadedDocId, setUploadedDocId] = useState<string | null>(null);
  const [showQA, setShowQA] = useState(false);

  const handleUploadSuccess = (docId: string) => {
    setUploadedDocId(docId);
    setShowQA(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Upload & Analyze</h1>
              <p className="text-gray-600">Upload documents and start asking questions instantly</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Upload Section */}
            <div className={`transition-all duration-500 ease-in-out ${
              showQA ? 'lg:col-span-4' : 'lg:col-span-8 lg:col-start-3'
            }`}>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Document Upload</h2>
                    <p className="text-gray-600">Choose a file to analyze</p>
                  </div>
                </div>
                
                <FileUpload 
                  onUploadSuccess={handleUploadSuccess}
                  isCompact={showQA}
                />

                {uploadedDocId && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-green-800 font-medium">Document uploaded successfully!</span>
                    </div>
                    <p className="text-green-700 text-sm mt-1">
                      You can now start asking questions about your document.
                    </p>
                  </div>
                )}
              </div>

              {/* Upload Tips */}
              <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Tips</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Supported formats: PDF, DOCX, TXT</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Maximum file size: 50MB</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Processing time: 30 seconds - 2 minutes</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Clear, text-based documents work best</span>
                  </div>
                </div>
              </div>
            </div>

            {/* QA Section */}
            <div className={`transition-all duration-500 ease-in-out ${
              showQA 
                ? 'lg:col-span-8 opacity-100 transform translate-x-0' 
                : 'lg:col-span-0 opacity-0 transform translate-x-full lg:hidden'
            }`}>
              {showQA && uploadedDocId && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Ask Questions</h2>
                        <p className="text-gray-600">Start chatting with your document</p>
                      </div>
                    </div>
                  </div>
                  
                  <QAInterface docId={uploadedDocId} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



