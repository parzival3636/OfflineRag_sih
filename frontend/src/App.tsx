// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Dashboard from './pages/Dashboard';
// import Upload from './pages/Upload';
// import DocumentQA from './pages/DocumentQA';

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Dashboard />} />
//         <Route path="/upload" element={<Upload />} />
//         <Route path="/document/:docId" element={<DocumentQA />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }






import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MainUpload from './pages/Upload';
import DocumentQA from './pages/DocumentQA';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<MainUpload />} />
        <Route path="/document/:docId" element={<DocumentQA />} />
      </Routes>
    </BrowserRouter>
  );
}