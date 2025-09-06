import { useState, useCallback, useEffect, useRef } from 'react'



function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
      
    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  return (
    
    <div className="w-11/12 md:w-3/4 lg:w-1/2 xl:w-2/5 mx-auto shadow-2xl rounded-lg px-6 md:px-10 py-8 md:py-10 my-8 bg-gray-800 text-orange-500 relative overflow-hidden backdrop-blur-sm border border-gray-700">
      <div className="absolute inset-0 bg-black bg-opacity-60 rounded-lg"></div>
      <div className="relative z-10">
      <h1 className='text-white text-center my-8 text-4xl font-bold'>Password Generator</h1>
    <div className="flex shadow rounded-lg overflow-hidden mb-8">
        <input
            type="text"
            value={password}
            className="outline-none w-full py-4 px-4 text-lg font-mono"
            placeholder="Password"
            readOnly
            ref={passwordRef}
        />
        <button
        onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-6 py-4 shrink-0 text-lg font-semibold hover:bg-blue-800 transition-colors'
        >copy</button>
        
    </div>
    <div className='flex flex-col md:flex-row justify-between items-center text-lg gap-4 md:gap-x-8'>
      <div className='flex items-center gap-x-2 w-full md:w-auto justify-center md:justify-start'>
        <input 
        type="range"
        min={6}
        max={100}
        value={length}
         className='cursor-pointer flex-1 md:flex-none'
         onChange={(e) => {setLength(e.target.value)}}
          />
          <label className='font-semibold text-lg whitespace-nowrap'>Length: {length}</label>
      </div>
      <div className="flex items-center gap-x-2">
      <input
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          className='w-4 h-4'
          onChange={() => {
              setNumberAllowed((prev) => !prev);
          }}
      />
      <label htmlFor="numberInput" className='font-semibold text-lg'>Numbers</label>
      </div>
      <div className="flex items-center gap-x-2">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              className='w-4 h-4'
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput" className='font-semibold text-lg'>Characters</label>
      </div>
    </div>
    </div>
</div>
    
  )
}

export default App