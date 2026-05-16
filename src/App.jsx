import React, { useState } from "react";

const App = () => {

       const [text, setText] = useState("");
       const [charCount, setCharCount] = useState(0);
       const [sentenceCount, setSentenceCount] = useState(0);


       const  handleTextChange = (e) => {
        const inputText = e.target.value;
        setText(inputText);
      

    const characters = inputText.replace(/\s+/g,'');
    setCharCount(characters.length);

    const sentences = inputText.split(/[.!?]+/).filter(Boolean);
    setSentenceCount(sentences.length);

       }

  return (
    <div>
      <div className="min-h-screen bg-blue-600 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_1px,_transparent_1px)] [background-size:40px_40px] flex items-center justify-center px-4">
        
        {/* Main Container */}
        <div className="w-full max-w-5xl">
          {/* Card Section */}
          <div className="flex flex-col md:flex-row shadow-2xl rounded-sm overflow-hidden">
            {/* Left Side */}
            <div className="bg-gray-100 w-full md:w-1/2 h-[350px] border-r border-gray-300">
              <textarea
                placeholder="Type or paste your text here..."
                className="w-full h-full resize-none bg-transparent p-5 outline-none text-gray-700 placeholder:text-gray-500"
                value={text}
                onChange={handleTextChange}

              />
            </div>

            {/* Right Side */}
            <div className="bg-gray-200 w-full md:w-1/2 h-[350px] flex flex-col items-center">
              <h1 className="text-5xl font-bold mt-6">Results</h1>

              {/* Stats */}
              <div className="flex gap-16 mt-12">
                {/* Characters */}
                <div className="text-center">
                  <h2 className="text-2xl font-bold">Characters:</h2>
                 

                  <p className="text-4xl mt-3 font-medium"> {charCount}</p>
                </div>

                {/* Sentences */}
                <div className="text-center">
                  <h2 className="text-2xl font-bold">Sentences:</h2>
                  <p className="text-4xl mt-3 font-medium"> {sentenceCount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Delete Button */}
          <button className="mt-10 bg-red-500 hover:bg-red-600 transition-all duration-300 text-white font-semibold px-16 py-4 rounded-lg shadow-lg"    
          
          
            onClick={() => {
              setText("");
              setCharCount(0);
              setSentenceCount(0);
            }}>

            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
