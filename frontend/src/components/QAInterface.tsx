


























// import { useState } from 'react';
// import { queryDocument } from '../services/api';

// export default function QAInterface({ docId }: { docId: string }) {
//   const [question, setQuestion] = useState('');
//   const [answer, setAnswer] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [debugInfo, setDebugInfo] = useState<any>(null);

//   const handleSubmit = async () => {
//     if (!question.trim()) {
//       setError('Please enter a question');
//       return;
//     }

//     setIsLoading(true);
//     setError('');
//     setAnswer('');
//     setDebugInfo(null);

//     try {
//       console.log('Submitting query:', { docId, question });
//       const response = await queryDocument(docId, question);
//       console.log('Query response:', response.data);
      
//       if (response.data.error) {
//         setError(response.data.error);
//       } else {
//         setAnswer(response.data.answer || 'No answer received');
//         setDebugInfo(response.data);
//       }
//     } catch (error: any) {
//       console.error('Query error:', error);
//       if (error.response?.status === 404) {
//         setError('Document not found. Please check if the document was uploaded successfully.');
//       } else if (error.response?.status === 400) {
//         setError(error.response.data?.error || 'Invalid request');
//       } else if (error.response?.data?.error) {
//         setError(error.response.data.error);
//       } else {
//         setError('Failed to get answer. Please check your connection and try again.');
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && e.ctrlKey) {
//       handleSubmit();
//     }
//   };

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(answer);
//   };

//   const downloadAsText = () => {
//     const element = document.createElement('a');
//     const file = new Blob([answer], { type: 'text/plain' });
//     element.href = URL.createObjectURL(file);
//     element.download = `answer_${new Date().getTime()}.txt`;
//     document.body.appendChild(element);
//     element.click();
//     document.body.removeChild(element);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="bg-blue-50 p-4 rounded-lg">
//         <h3 className="font-medium text-blue-900 mb-2">Document Q&A</h3>
//         <p className="text-sm text-blue-700">
//           Ask questions about Document ID: <span className="font-mono">{docId}</span>
//         </p>
//         <p className="text-xs text-blue-600 mt-1">
//           Tip: Press Ctrl+Enter to submit your question
//         </p>
//       </div>

//       <div className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Your Question
//           </label>
//           <textarea
//             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             placeholder="Examples:
// • Generate 10 MCQs from this document
// • Show me the entire document content
// • Summarize all key points
// • List all important concepts"
//             rows={4}
//             value={question}
//             onChange={(e) => setQuestion(e.target.value)}
//             onKeyPress={handleKeyPress}
//             disabled={isLoading}
//           />
//         </div>

//         <button
//           onClick={handleSubmit}
//           disabled={isLoading || !question.trim()}
//           className={`w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors ${
//             isLoading || !question.trim() ? 'opacity-50 cursor-not-allowed' : ''
//           }`}
//         >
//           {isLoading ? (
//             <div className="flex items-center justify-center">
//               <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//               Processing Question... (This may take longer for comprehensive requests)
//             </div>
//           ) : (
//             'Submit Question'
//           )}
//         </button>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//           <h3 className="font-medium text-red-800 mb-2">Error</h3>
//           <p className="text-red-700">{error}</p>
//         </div>
//       )}

//       {answer && (
//         <div className="bg-green-50 border border-green-200 rounded-lg">
//           <div className="p-4 border-b border-green-200">
//             <div className="flex justify-between items-center">
//               <h3 className="font-medium text-green-800">Answer</h3>
//               <div className="flex space-x-2">
//                 <button
//                   onClick={copyToClipboard}
//                   className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                 >
//                   Copy
//                 </button>
//                 <button
//                   onClick={downloadAsText}
//                   className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                 >
//                   Download
//                 </button>
//               </div>
//             </div>
//             {debugInfo && (
//               <div className="text-xs text-green-600 mt-1">
//                 Length: {debugInfo.response_length} characters | 
//                 Model: {debugInfo.model_used} | 
//                 Chunks: {debugInfo.context_used}
//               </div>
//             )}
//           </div>
          
//           <div className="p-4 max-h-96 overflow-y-auto">
//             <div className="text-green-700 whitespace-pre-wrap font-mono text-sm leading-relaxed">
//               {answer}
//             </div>
//           </div>
          
//           {debugInfo && (
//             <div className="p-4 border-t border-green-200">
//               <details className="text-sm">
//                 <summary className="font-medium text-green-800 cursor-pointer">
//                   Debug Information
//                 </summary>
//                 <div className="mt-2 space-y-2 text-green-700">
//                   <p><strong>Response Length:</strong> {debugInfo.response_length} characters</p>
//                   <p><strong>Model Used:</strong> {debugInfo.model_used}</p>
//                   <p><strong>Context Chunks:</strong> {debugInfo.context_used}</p>
//                   {debugInfo.sources && debugInfo.sources.length > 0 && (
//                     <div>
//                       <strong>Source chunks:</strong>
//                       <ul className="list-disc list-inside ml-2 max-h-32 overflow-y-auto">
//                         {debugInfo.sources.map((source: any, idx: number) => (
//                           <li key={idx}>
//                             Chunk {source.chunk_index} (Length: {source.chunk_length} chars)
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </div>
//               </details>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="bg-gray-50 p-4 rounded-lg">
//         <h4 className="font-medium text-gray-800 mb-2">Query Examples</h4>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
//           <button
//             onClick={() => setQuestion('Generate 10 multiple choice questions from this document')}
//             className="text-left p-2 bg-white rounded border hover:bg-gray-50"
//             disabled={isLoading}
//           >
//             📝 Generate 10 MCQs
//           </button>
//           <button
//             onClick={() => setQuestion('Show me the entire document content')}
//             className="text-left p-2 bg-white rounded border hover:bg-gray-50"
//             disabled={isLoading}
//           >
//             📄 Full Document Text
//           </button>
//           <button
//             onClick={() => setQuestion('Provide a comprehensive summary of all key points')}
//             className="text-left p-2 bg-white rounded border hover:bg-gray-50"
//             disabled={isLoading}
//           >
//             📋 Complete Summary
//           </button>
//           <button
//             onClick={() => setQuestion('List all important concepts and definitions')}
//             className="text-left p-2 bg-white rounded border hover:bg-gray-50"
//             disabled={isLoading}
//           >
//             📚 Key Concepts List
//           </button>
//         </div>
//       </div>

//       <div className="bg-yellow-50 p-4 rounded-lg">
//         <h4 className="font-medium text-yellow-800 mb-2">💡 Tips for Better Results</h4>
//         <ul className="text-sm text-yellow-700 space-y-1">
//           <li>• For MCQs: Specify exact number (e.g., "Generate 10 MCQs")</li>
//           <li>• For full content: Use "entire document" or "complete document"</li>
//           <li>• For comprehensive answers: Be specific about what you want</li>
//           <li>• Longer responses may take 30-60 seconds to generate</li>
//         </ul>
//       </div>
//     </div>
//   );
// }























































import { useState, useRef } from 'react';
import { queryDocument } from '../services/api';
import { Send, Copy, Download, RefreshCw, Camera, MessageSquare, User, Bot, Check, X } from 'lucide-react';
import html2canvas from 'html2canvas';

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  isRegenerating?: boolean;
}

export default function QAInterface({ docId }: { docId: string }) {
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const handleSubmit = async (customQuestion?: string) => {
    const currentQuestion = customQuestion || question;
    if (!currentQuestion.trim()) {
      setError('Please enter a question');
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: currentQuestion,
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, userMessage]);
    setQuestion('');
    setError('');
    setIsLoading(true);

    // Add temporary bot message
    const botMessageId = (Date.now() + 1).toString();
    const tempBotMessage: ChatMessage = {
      id: botMessageId,
      type: 'bot',
      content: '',
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, tempBotMessage]);

    try {
      const response = await queryDocument(docId, currentQuestion);
      
      if (response.data.error) {
        setError(response.data.error);
        setChatHistory(prev => prev.filter(msg => msg.id !== botMessageId));
      } else {
        const finalBotMessage: ChatMessage = {
          id: botMessageId,
          type: 'bot',
          content: response.data.answer || 'No answer received',
          timestamp: new Date()
        };
        setChatHistory(prev => prev.map(msg => 
          msg.id === botMessageId ? finalBotMessage : msg
        ));
      }
    } catch (error: any) {
      console.error('Query error:', error);
      setChatHistory(prev => prev.filter(msg => msg.id !== botMessageId));
      
      if (error.response?.status === 404) {
        setError('Document not found. Please check if the document was uploaded successfully.');
      } else if (error.response?.status === 400) {
        setError(error.response.data?.error || 'Invalid request');
      } else {
        setError('Failed to get answer. Please check your connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const regenerateAnswer = async (messageId: string) => {
    const messageIndex = chatHistory.findIndex(msg => msg.id === messageId);
    if (messageIndex === -1 || messageIndex === 0) return;

    const userMessage = chatHistory[messageIndex - 1];
    if (userMessage.type !== 'user') return;

    // Mark the bot message as regenerating
    setChatHistory(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, isRegenerating: true, content: '' } : msg
    ));

    setIsLoading(true);

    try {
      const response = await queryDocument(docId, userMessage.content);
      
      if (response.data.error) {
        setError(response.data.error);
      } else {
        setChatHistory(prev => prev.map(msg => 
          msg.id === messageId 
            ? { ...msg, content: response.data.answer || 'No answer received', isRegenerating: false }
            : msg
        ));
      }
    } catch (error: any) {
      console.error('Regenerate error:', error);
      setError('Failed to regenerate answer. Please try again.');
      setChatHistory(prev => prev.map(msg => 
        msg.id === messageId ? { ...msg, isRegenerating: false } : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (content: string, messageId: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageId(messageId);
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const downloadAsText = (content: string) => {
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `chat_answer_${new Date().getTime()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const takeScreenshot = async (messageId: string) => {
    const messageElement = document.getElementById(`message-${messageId}`);
    if (!messageElement) return;

    try {
      const canvas = await html2canvas(messageElement, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        allowTaint: true,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = `answer_screenshot_${new Date().getTime()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Screenshot failed:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  const quickQuestions = [
    'Generate 10 multiple choice questions from this document',
    'Show me the entire document content',
    'Provide a comprehensive summary of all key points',
    'List all important concepts and definitions'
  ];

  return (
    <div className="flex flex-col h-full max-h-[800px]">
      {/* Chat History */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 rounded-lg mb-4"
        style={{ minHeight: '400px' }}
      >
        {chatHistory.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Start a conversation</h3>
            <p className="text-gray-600 mb-4">Ask questions about your document to get started</p>
          </div>
        ) : (
          chatHistory.map((message) => (
            <div
              key={message.id}
              id={`message-${message.id}`}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-900 shadow-sm border border-gray-200'
                }`}
              >
                <div className="flex items-start space-x-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' ? 'bg-blue-500' : 'bg-gray-100'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`text-sm font-medium ${
                        message.type === 'user' ? 'text-blue-100' : 'text-gray-700'
                      }`}>
                        {message.type === 'user' ? 'You' : 'AI Assistant'}
                      </span>
                      <span className={`text-xs ${
                        message.type === 'user' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    {message.isRegenerating ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                        <span className="text-sm text-gray-600">Regenerating...</span>
                      </div>
                    ) : message.content ? (
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        <span className="text-sm text-gray-600">Thinking...</span>
                      </div>
                    )}
                    
                    {/* Bot message actions */}
                    {message.type === 'bot' && message.content && !message.isRegenerating && (
                      <div className="flex items-center space-x-2 mt-3 pt-2 border-t border-gray-100">
                        <button
                          onClick={() => copyToClipboard(message.content, message.id)}
                          className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 transition-colors"
                        >
                          {copiedMessageId === message.id ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedMessageId === message.id ? 'Copied!' : 'Copy'}</span>
                        </button>
                        
                        <button
                          onClick={() => downloadAsText(message.content)}
                          className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          <span>Download</span>
                        </button>
                        
                        <button
                          onClick={() => regenerateAnswer(message.id)}
                          disabled={isLoading}
                          className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 transition-colors disabled:opacity-50"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Regenerate</span>
                        </button>
                        
                        <button
                          onClick={() => takeScreenshot(message.id)}
                          className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 transition-colors"
                        >
                          <Camera className="w-3 h-3" />
                          <span>Screenshot</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
          <p className="text-red-700">{error}</p>
          <button
            onClick={() => setError('')}
            className="text-red-600 hover:text-red-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Questions */}
      {chatHistory.length === 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Questions</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickQuestions.map((q, index) => (
              <button
                key={index}
                onClick={() => handleSubmit(q)}
                disabled={isLoading}
                className="text-left p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-all duration-200 disabled:opacity-50 text-sm"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex space-x-3">
          <div className="flex-1">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question about your document... (Ctrl+Enter to send)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={3}
              disabled={isLoading}
            />
          </div>
          <button
            onClick={() => handleSubmit()}
            disabled={isLoading || !question.trim()}
            className="self-end bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <span>Press Ctrl+Enter to send</span>
          <span>{question.length}/1000</span>
        </div>
      </div>
    </div>
  );
}