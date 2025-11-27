import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount } from '../../Redux/counterSlice';

const Counter = () => {

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className='max-w-5xl mx-auto min-h-screen'>
      <h1 className='font-bold text-2xl text-center my-10'>My Count: {count}</h1>

      <div className='flex justify-center items-center gap-4'>
        <button onClick={() => dispatch(increment())} className='p-3 cursor-pointer bg-green-500 rounded text-white font-bold hover:bg-green-400'>Increment</button>
        <button onClick={() => dispatch(decrement())} className='p-3 cursor-pointer bg-red-500 rounded text-white font-bold hover:bg-red-400'>Decrement</button>

        <button onClick={() => dispatch(incrementByAmount(2))} className='p-3 cursor-pointer bg-yellow-500 rounded text-white font-bold hover:bg-yellow-400'>Increment Multiply by 2</button>
      </div>
    </div>
  );
};

export default Counter;