// import { useParams } from 'react-router-dom';
// import QAInterface from '../components/QAInterface';
// import { Link } from 'react-router-dom';

// export default function DocumentQA() {
//   const { docId } = useParams();

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <div className="flex items-center mb-6">
//         <Link to="/" className="text-blue-600 hover:underline mr-4">
//           &larr; Back to Library
//         </Link>
//         <h1 className="text-2xl font-bold">Document Q&A</h1>
//       </div>
//       <QAInterface docId={docId as string} />
//     </div>
//   );
// }








import { useParams, Link } from 'react-router-dom';
import QAInterface from '../components/QAInterface';
import { ArrowLeft, MessageSquare } from 'lucide-react';

export default function DocumentQA() {
  const { docId } = useParams();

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
              <h1 className="text-2xl font-bold text-gray-900">Document Q&A</h1>
              <p className="text-gray-600">Ask questions about your document</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Interactive Q&A</h2>
                <p className="text-gray-600">Document ID: {docId}</p>
              </div>
            </div>
            
            <QAInterface docId={docId as string} />
          </div>
        </div>
      </div>
    </div>
  );
}