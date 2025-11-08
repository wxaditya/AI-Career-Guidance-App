// // src/components/chatbot/CareerChatbot.tsx
// import { useState } from 'react';
// import { MessageCircle, X, Send } from 'lucide-react';

// interface Message {
//   id: number;
//   text: string;
//   isBot: boolean;
//   timestamp: Date;
// }

// const faqData: Record<string, string> = {
//   'what is this platform': 'This is an AI-powered Career Guidance Platform that helps you discover suitable career paths based on your skills and interests.',
//   'how does it work': 'Simply complete your profile with your skills and interests, and our AI will analyze them to recommend the best career matches along with learning resources.',
//   'what careers can i explore': 'You can explore various careers including Full Stack Developer, Data Scientist, UI/UX Designer, DevOps Engineer, and many more!',
//   'how to improve my match score': 'To improve your match score, add more relevant skills to your profile and complete recommended courses to fill skill gaps.',
//   'are the courses free': 'We recommend a mix of free and paid courses from platforms like Coursera, Udemy, YouTube, and more.',
//   'how accurate are recommendations': 'Our recommendations are based on skill matching algorithms. The more detailed your profile, the more accurate the recommendations.',
//   'can i download my report': 'Yes! You can download your personalized career report as a PDF from your dashboard.',
//   'how to update my profile': 'Click on the Profile link in the navigation menu to update your skills, education, and interests.',
//   'hello': 'Hello! 👋 How can I help you with your career guidance today?',
//   'hi': 'Hi there! 👋 I\'m here to answer your career-related questions!',
//   'help': 'I can help you with:\n• Understanding how this platform works\n• Career recommendations\n• Skill development tips\n• Course suggestions\n• Profile updates\n\nWhat would you like to know?',
// };

// export function CareerChatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: 1,
//       text: "Hi! 👋 I'm your career guidance assistant. Ask me anything about careers, skills, or how to use this platform!",
//       isBot: true,
//       timestamp: new Date()
//     }
//   ]);
//   const [inputText, setInputText] = useState('');
//   const hideChatbotPaths = ['/login', '/signup'];
//   if (hideChatbotPaths.includes(location.pathname)) {
//     return null;
//   }
//   const findAnswer = (question: string): string => {
//     const lowercaseQuestion = question.toLowerCase().trim();
    
//     // Check for exact or partial matches
//     for (const [key, value] of Object.entries(faqData)) {
//       if (lowercaseQuestion.includes(key) || key.includes(lowercaseQuestion)) {
//         return value;
//       }
//     }
    
//     // Check for keywords
//     if (lowercaseQuestion.includes('skill')) {
//       return 'Skills are crucial! Add your current skills in your profile, and we\'ll show you what skills you need to learn for your dream career.';
//     }
//     if (lowercaseQuestion.includes('career') || lowercaseQuestion.includes('job')) {
//       return 'We offer career recommendations based on your unique skill set. Check your dashboard to see your top matches!';
//     }
//     if (lowercaseQuestion.includes('learn') || lowercaseQuestion.includes('course')) {
//       return 'We provide curated learning resources from top platforms. Visit the Resources page to explore courses tailored to your career goals.';
//     }
//     if (lowercaseQuestion.includes('salary') || lowercaseQuestion.includes('pay')) {
//       return 'Each career recommendation shows average salary ranges. Check your dashboard to see salary information for your top career matches!';
//     }
    
//     return "I'm not sure about that specific question. Try asking about:\n• How this platform works\n• Career recommendations\n• Skill development\n• Downloading reports\n• Updating your profile\n\nOr type 'help' for more options!";
//   };

//   const handleSend = () => {
//     if (!inputText.trim()) return;

//     // Add user message
//     const userMessage: Message = {
//       id: messages.length + 1,
//       text: inputText,
//       isBot: false,
//       timestamp: new Date()
//     };

//     setMessages(prev => [...prev, userMessage]);

//     // Simulate bot thinking
//     setTimeout(() => {
//       const botResponse: Message = {
//         id: messages.length + 2,
//         text: findAnswer(inputText),
//         isBot: true,
//         timestamp: new Date()
//       };
//       setMessages(prev => [...prev, botResponse]);
//     }, 500);

//     setInputText('');
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   const quickQuestions = [
//     "How does it work?",
//     "What careers can I explore?",
//     "How to improve my match score?",
//     "Can I download my report?"
//   ];

//   return (
//     <div className="fixed bottom-6 right-6 z-50">
//       {/* Chatbot Button */}
//       {!isOpen && (
//         <button
//           onClick={() => setIsOpen(true)}
//           className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
//           style={{ animationDuration: '2s' }}
//         >
//           <MessageCircle className="w-7 h-7" />
//           <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
//         </button>
//       )}

//       {/* Chatbot Window */}
//       {isOpen && (
//         <div className="w-96 h-[600px] bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center relative">
//                 <MessageCircle className="w-5 h-5" />
//                 <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></span>
//               </div>
//               <div>
//                 <h3 className="font-bold">Career Assistant</h3>
//                 <p className="text-xs text-indigo-100">Online • Ready to help</p>
//               </div>
//             </div>
//             <button
//               onClick={() => setIsOpen(false)}
//               className="p-2 hover:bg-white/20 rounded-lg transition-colors"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>

//           {/* Messages */}
//           <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
//             {messages.map((message) => (
//               <div
//                 key={message.id}
//                 className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
//               >
//                 <div
//                   className={`max-w-[80%] p-3 rounded-2xl ${
//                     message.isBot
//                       ? 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700'
//                       : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
//                   }`}
//                 >
//                   <p className="text-sm whitespace-pre-line">{message.text}</p>
//                   <p className={`text-xs mt-1 ${message.isBot ? 'text-gray-400' : 'text-indigo-100'}`}>
//                     {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//                   </p>
//                 </div>
//               </div>
//             ))}

//             {/* Quick Questions */}
//             {messages.length === 1 && (
//               <div className="space-y-2">
//                 <p className="text-xs text-gray-500 dark:text-gray-400 text-center">Quick questions:</p>
//                 <div className="grid grid-cols-1 gap-2">
//                   {quickQuestions.map((question, index) => (
//                     <button
//                       key={index}
//                       onClick={() => {
//                         setInputText(question);
//                         setTimeout(() => handleSend(), 100);
//                       }}
//                       className="text-left text-xs p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
//                     >
//                       {question}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Input */}
//           <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 value={inputText}
//                 onChange={(e) => setInputText(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Ask me anything..."
//                 className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//               <button
//                 onClick={handleSend}
//                 disabled={!inputText.trim()}
//                 className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <Send className="w-5 h-5" />
//               </button>
//             </div>
//             <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-center">
//               Press Enter to send
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/components/chatbot/CareerChatbot.tsx
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

export default function CareerChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi! I'm your career assistant. Ask me about careers or skills.", isBot: true },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now(), text: input, isBot: false };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: "You are a friendly career guidance assistant." },
            { role: "user", content: input },
          ],
        }),
      });

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn’t understand that.";
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: reply, isBot: true }]);
    } catch {
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: "Error reaching AI service.", isBot: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="fixed bottom-5 right-5">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-md hover:bg-blue-700"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {isOpen && (
        <div className="w-80 h-[500px] bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col">
          <div className="flex justify-between items-center bg-blue-600 text-white p-3 rounded-t-lg">
            <p className="text-sm font-semibold">Career Assistant</p>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm bg-gray-50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-2 rounded-md max-w-[80%] ${
                  m.isBot ? "bg-gray-200 text-gray-800" : "bg-blue-600 text-white self-end ml-auto"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-gray-400 text-xs">Assistant is typing...</p>}
          </div>

          <div className="p-3 border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask a question..."
              className="flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
              disabled={loading}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
