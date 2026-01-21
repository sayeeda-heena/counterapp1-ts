import { useState } from 'react';
import './index.css';
import { motion } from 'framer-motion';

function App() {
   // State to store counter value
  const [count, setCount ] = useState<number>(0);
  return (
    <>
    <div className='min-h-screen flex flex-col bg-gray-900 p-4 text-white items-center justify-center'>
      <motion.div className='w-80 bg-gray-700 p-8 rounded-2xl shadow-lg text-center'
      initial={{opacity:0, scale:0.8}}
      animate={{opacity: 1, scale: 1}}
      transition={{ duration: 0.4 }}>
        <h1 className='text-4xl font-bold text-blue-400 mb-4'>Counter App</h1>
         {/* Display counter value */}
        <motion.p
        key={count}
        initial={{opacity:0, scale:0.8}}
      animate={{opacity: 1, scale: 1}}
       transition={{type: "spring", stiffness: 120}}
       className='text-5xl font-extrabold mb-6'>
        {count}
    </motion.p>

        <div className='flex gap-3 justify-center'>
           {/* Decrease button */}
          <button onClick={() => setCount(count-1)}
           className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-lg font-semibold transition-all'>
            - </button>
          
           {/* Reset button */}
          <button onClick={() => setCount(0)}
          className='bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded-lg text-lg font-semibold transition-all'>
            Reset</button>
           
           {/* Increase button */}
          <button onClick={() => setCount(count+1)}
            className='bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg text-lg font-semibold transition-all'>+</button>
        </div>
          </motion.div>
       </div>
    </>
  )
}

export default App
