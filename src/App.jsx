import React from 'react'
import { useState,useCallback,useEffect,useRef} from 'react'
import './App.css'
function App() {
  const [length,setLength] = useState(8)
  const [number,setNumber]=useState(false)
  const[spcChar,setSpcChar]=useState(false)
  const[password,setPassword]=useState("")

  //useRef
  const passwordRef = useRef(null)
  const copyToClipBoard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])  
  function passwordGen(){
    let pass=""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number) str+= "0123456789"
    if(spcChar) str+= ")(*&^%$#@!~{}[]|"

    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random()*str.length+1)
      pass += str.charAt(char);
    }
    setPassword(pass);
  }
  const passwordGenrator = useCallback(passwordGen, [length,number,spcChar,setPassword])
  useEffect(()=>{passwordGenrator()},[length,number,spcChar,passwordGenrator])
  return (
    <>
      <div className='w-full max-w-md mx-auto bg-gray-700 text-orange-400 rounded-lg p-5 m-5'>
      <h1 className='text-4xl text-center text-white p-5'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input type='text' value={password} placeholder='password' readonly className='outline-none w-full py-1 px-3' ref={passwordRef} />
        <button onClick={copyToClipBoard} className='outline-none bg-orange-400 text-white px-3 py-0.5 shirnk-0'>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type='range' className='cursor-pointer' min={1} max={100} value={length} onChange={(e)=>{setLength(e.target.value)}}/>
          <label className='text-white'>length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type='checkbox' Checked={number} id='number' onChange={()=>{setNumber(prev=>!prev)}} />
          <label className='text-white' htmlFor='number'>Number</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type='checkbox' defaultChecked={spcChar} onChange={()=>{setSpcChar(prev=>!prev)}} />
          <label className='text-white'>Special Character</label>
        </div>
      </div>
      </div>
      
    </>
  )
}

export default App
