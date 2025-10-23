// import React from 'react'

// function App() {
//   let [password, setPassword] = React.useState("");
//   let [passwordLength, setPasswordLength] = React.useState(12);
//   let [copied, setCopied] = React.useState(false); // New state for copy feedback
  
//   // Use a ref to target the input field for selection (optional, but good practice)
//   const passwordRef = React.useRef(null);

//   const handleLengthIncrease = (e) => {
//     e.preventDefault();
//     if (passwordLength >= 30) return; 
//     setPasswordLength(passwordLength + 1);
//   };

//   const handleLengthDecrease = (e) => {
//     e.preventDefault();
//     if (passwordLength <= 8) return; 
//     setPasswordLength(passwordLength - 1);
//   };

//   const handlePasswordGenerate = React.useCallback(() => {
//     const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let pass = "";

//     for (let i = 0; i < passwordLength; i++) {
//       pass += chars[Math.floor(Math.random() * chars.length)];
//     }

//     setPassword(pass);
//     setCopied(false); // Reset 'Copied!' status when a new password is generated
//   }, [passwordLength]);

//   const handleCopyPassword = () => {
//     // 1. Copy the password text to the clipboard
//     // This is the modern and preferred way to copy text in the browser
//     navigator.clipboard.writeText(password);
    
//     // 2. Set state to show feedback
//     setCopied(true);
    
//     // 3. Optional: Select the text in the input field for visual feedback
//     if (passwordRef.current) {
//         passwordRef.current.select();
//     }
    
//     // 4. Hide feedback after 2 seconds
//     setTimeout(() => {
//         setCopied(false);
//     }, 2000);
//   };


//   React.useEffect(() => {
//     handlePasswordGenerate();
//   }, [passwordLength, handlePasswordGenerate]);

//   return (
//     <div className='font-sans h-screen w-screen bg-gradient-to-br from-[#0a192f] via-[#1f1636] to-[#043343] flex items-center justify-center'>
      
//       <div className='flex flex-col items-center justify-center gap-y-8 p-10 rounded-2xl'>
        
//         <h1 className='text-4xl font-extrabold text-cyan-400 tracking-wider mb-2 drop-shadow-lg'>
//           Secure Passkey 🔑
//         </h1>

//         {/* Password Display and Copy Button Group */}
//         <div className="flex items-center relative">
//           <input
//             type="text"
//             className='h-14 w-96 bg-white/10 backdrop-blur-md border border-cyan-500/30 rounded-xl px-6 text-center text-lg font-mono tracking-widest text-teal-300 outline-none shadow-2xl shadow-purple-900/50 transition-all duration-300 pr-14'
//             value={password}
//             readOnly
//             ref={passwordRef} // Attach ref here
//           />
          
//           {/* Copy Button */}
//           <button
//             onClick={handleCopyPassword}
//             className='absolute right-2 h-10 w-10 text-xl text-gray-200 bg-cyan-600 rounded-lg hover:bg-cyan-500 transition-all duration-200 shadow-md shadow-cyan-900/50'
//             aria-label="Copy password to clipboard"
//           >
//             📋
//           </button>
//         </div>

//         {/* Copy Feedback */}
//         <p className={`text-sm font-semibold transition-opacity duration-300 
//                       ${copied ? 'opacity-100 text-teal-400' : 'opacity-0 text-gray-500'} absolute mt-[110px]`}>
//             Copied! 🎉
//         </p>


//         <div className='flex flex-col items-center gap-y-6 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-teal-500/20 shadow-xl shadow-cyan-900/20'>
          
//           <p className='text-sm text-gray-400 font-medium'>
//             Password Length:
//           </p>

//           <div className='flex items-center justify-center gap-x-5'>
            
//             <button
//               className='h-12 w-12 text-2xl font-black bg-gradient-to-br from-purple-600 to-indigo-700 text-gray-100 rounded-full 
//                          hover:from-purple-500 hover:to-indigo-600 shadow-lg shadow-purple-800/50 
//                          transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95'
//               onClick={handleLengthDecrease}
//               aria-label="Decrease password length"
//             >
//               –
//             </button>

//             <input
//               type="text"
//               className='h-14 w-20 text-3xl font-extrabold text-center bg-transparent border-b-2 border-cyan-400 text-cyan-300 outline-none drop-shadow-lg'
//               value={passwordLength}
//               readOnly
//             />

//             <button
//               className='h-12 w-12 text-2xl font-black bg-gradient-to-br from-teal-500 to-cyan-600 text-gray-100 rounded-full 
//                          hover:from-teal-400 hover:to-cyan-500 shadow-lg shadow-cyan-700/50 
//                          transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95'
//               onClick={handleLengthIncrease}
//               aria-label="Increase password length"
//             >
//               +
//             </button>
//           </div>
//         </div>
        
//       </div>
//     </div>
//   );
// }

// export default App;





import React, { useEffect, useState, useRef, useCallback } from "react";
import { FaClipboard } from "react-icons/fa";

function App() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);
  const [letters, setLetters] = useState([]);

  const [password, setPassword] = useState("");
  const [passwordLength, setPasswordLength] = useState(12);
  const [copied, setCopied] = useState(false);
  const passwordRef = useRef(null);

  // 🔤 All English letters
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  // 🎬 Random alphabets animation
  useEffect(() => {
    if (count < 100) {
      const timer = setTimeout(() => {
        setCount((prev) => prev + 1);
        const randomLetters = Array.from({ length: 12 }, () => {
          return alphabet[Math.floor(Math.random() * alphabet.length)];
        });
        setLetters(randomLetters);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [count]);

  // 🔐 Password generator logic
  const handlePasswordGenerate = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let pass = "";
    for (let i = 0; i < passwordLength; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pass);
    setCopied(false);
  }, [passwordLength]);

  const handleCopyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    if (passwordRef.current) passwordRef.current.select();
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    handlePasswordGenerate();
  }, [passwordLength, handlePasswordGenerate]);

  const handleLengthIncrease = (e) => {
    e.preventDefault();
    if (passwordLength >= 30) return;
    setPasswordLength(passwordLength + 1);
  };

  const handleLengthDecrease = (e) => {
    e.preventDefault();
    if (passwordLength <= 8) return;
    setPasswordLength(passwordLength - 1);
  };

  // 🧩 Alphabet Loading Page
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-[#0b1220] via-[#162035] to-[#0b1220] text-yellow-400 overflow-hidden relative">
        <div className="absolute inset-0 flex flex-wrap justify-center items-center opacity-20 text-5xl animate-pulse select-none">
          {letters.map((ch, i) => (
            <span key={i} className="mx-2 my-1 animate-fadeIn">
              {ch}
            </span>
          ))}
        </div>

        <h2 className="text-5xl font-extrabold tracking-widest mb-6 animate-bounce">
          {count}%
        </h2>
        <p className="text-lg text-yellow-300 animate-pulse tracking-wider">
          loading...
        </p>

        <p className="absolute bottom-10 text-yellow-400 italic text-sm">
           SAURAV KUMAR
        </p>
      </div>
    );
  }

  // 🧠 Main Password Generator App
  return (
    <div className="font-sans min-h-screen w-full bg-[#0b1220] flex items-center justify-center px-4 py-10">
      <div className="flex flex-col items-center gap-y-8 p-6 md:p-10 rounded-2xl border-2 border-yellow-400 bg-[#111a2b] shadow-[0_0_20px_rgba(255,255,0,0.15)] w-full max-w-md text-center">
        <h1 className="text-2xl md:text-3xl font-extrabold text-yellow-400 tracking-wide mb-2">
          Classic Password Generator
        </h1>

        <div className="relative w-full">
          <input
            type="text"
            className="h-14 w-full bg-[#2a3345] text-yellow-200 border border-yellow-400/40 rounded-xl px-6 text-center text-lg font-mono tracking-widest outline-none shadow-lg focus:ring-2 focus:ring-yellow-400 transition-all"
            value={password}
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={handleCopyPassword}
            className="absolute right-3 top-2.5 h-9 w-9 text-yellow-200 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg flex items-center justify-center transition-all"
          >
            <FaClipboard />
          </button>
        </div>

        <p
          className={`text-sm font-semibold transition-opacity duration-300 ${
            copied ? "opacity-100 text-green-400" : "opacity-0"
          }`}
        >
          Copied!
        </p>

        <div className="flex flex-col items-center gap-y-4 p-5 bg-[#1a2235] rounded-xl border border-yellow-400/20 shadow-md w-full">
          <p className="text-sm text-yellow-300 font-medium">Password Length:</p>

          <div className="flex items-center justify-center gap-x-5">
            <button
              className="h-10 w-10 text-2xl font-black bg-yellow-500/20 text-yellow-300 rounded-full hover:bg-yellow-400/30 shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95"
              onClick={handleLengthDecrease}
            >
              –
            </button>

            <input
              type="text"
              className="h-12 w-20 text-2xl font-extrabold text-center bg-transparent border-b-2 border-yellow-400 text-yellow-200 outline-none"
              value={passwordLength}
              readOnly
            />

            <button
              className="h-10 w-10 text-2xl font-black bg-yellow-500/20 text-yellow-300 rounded-full hover:bg-yellow-400/30 shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95"
              onClick={handleLengthIncrease}
            >
              +
            </button>
          </div>
        </div>

        <button
          onClick={handlePasswordGenerate}
          className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-lg text-white font-semibold py-3 text-lg shadow-md shadow-blue-800/30"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;
