import {useState} from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleDecrement = () => {
    setCount(count - 1)
    if (count <= 0) {
      setCount(0)
    }
  }

  const resetCounter=() => {
    setCount(0)
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col justify-between items-center p-[50px]">
      <button onClick={resetCounter} className="rounded border text-white px-5 py-2 absolute">
        Reset
      </button>
      <div className="flex h-full justify-between w-full items-center">
        <button onClick={handleDecrement} className="w-[70px] h-[70px] flex justify-center items-center border border-white rounded-full">
        <span className="w-5 bg-white h-1"></span>
      </button>

      <h1 className="text-[150px] font-sans">{count}</h1>

      <button onClick={handleIncrement} className="relative w-[70px] h-[70px] flex justify-center items-center border border-white rounded-full">
        <span className="w-5 h-1 bg-white"></span>
        <span className="h-5 w-1 bg-white absolute"></span>
      </button>
      </div>
    </div>
  )
}

export default Counter