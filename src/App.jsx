import { useState,useCallback,useEffect,useRef } from "react"

function App() {
 const [length,setLength]=useState(8);
 const [numAllowed,setNumAllowed]=useState(false);
 const [charAllowed,setCharAllowed]=useState(false);
 const [password,setPassword]=useState("");
 const passwordRef=useRef(null);
 const passwordGenerator = useCallback(()=>{
  let pass="";
  let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if(numAllowed){str+="0123456789"};
  if(charAllowed){str+="!@#$%^&*"};
  function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
  for(let i=0;i<length;i++)
  {
    var x=getRandomInt(0,str.length-1);
    pass+=str.charAt(x);
  }
  setPassword(pass);
   },[length,charAllowed,numAllowed,setPassword]);

 const copyClipboard=useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
 },[password]);   
 useEffect(() => {
  passwordGenerator();
}, [length, numAllowed, charAllowed]);


  return (
  <div className="w-screen h-screen flex items-center justify-center bg-gray-900 text-white">
    <div className="w-full max-w-md bg-gray-800 rounded-xl p-6 shadow-lg">
      
      <h1 className="text-2xl font-bold text-center mb-6">
        🔐 Password Generator
      </h1>

      {/* Password Output */}
      <div className="flex mb-4">
        <input
          type="text"
          value={password}
          readOnly
          className="w-full px-3 py-2 rounded-l-md bg-gray-700 text-green-400 font-mono outline-none"
          placeholder="Your password"
          ref={passwordRef}
        />
        <button
        
          onClick={copyClipboard}
          
          className="px-4 bg-blue-600 hover:bg-blue-700 rounded-r-md"
        >
          Copy
        </button>
      </div>

      {/* Length Slider */}
      <div className="mb-4">
        <label className="flex justify-between mb-1">
          <span>Password Length</span>
          <span className="text-blue-400">{length}</span>
        </label>
        <input
          type="range"
          min={4}
          max={32}
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Checkboxes */}
      <div className="flex justify-between mb-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={numAllowed}
            onChange={() => setNumAllowed((prev) => !prev)}
          />
          Numbers
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          Special Characters
        </label>
      </div>

      {/* Generate Button */}
      <button
        onClick={passwordGenerator}
        className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-md font-semibold"
      >
        Generate Password
      </button>

    </div>
  </div>
);

}

export default App
