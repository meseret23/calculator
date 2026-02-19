import React from 'react'
import { useState } from 'react';

function Calculator() {
    const[input , setInput]=useState();
    function Add(){
        const result = setInput(Number(input+=input));

        }
    function subStract(){
            const result =setInput(Number(input-=input));

        }
    function multiply(){
            const result=setInput(Number(input*=input));

        }
    function division()
        {
            const result=setInput(Number(input/=input));

        }
  return (
    <div className='container'>
       <input 
            value={input} 
            onChange={(event) => setInput(event.target.value)} />
            

        <button onClick={() => setInput(input + "1")}>1</button>
        <button onClick={() => setInput(input + "2")}>2</button>
        <button onClick={() => setInput(input + "3")} >3</button>
        <button onClick={() => setInput(input + "4")} >4</button>
        <button onClick={() => setInput(input + "5")} >5</button>
        <button onClick={() => setInput(input + "6")} >6</button>
        <button onClick={() => setInput(input + "7")} >7</button>
        <button onClick={() => setInput(input + "8")} >8</button>
        <button onClick={() => setInput(input + "9")} >9</button>
        <button onClick={() => setInput(input + "0")}>0</button>
         <button onClick={() => setInput(input + ".")}>.</button>
        <button onClick={() => setInput("")}>clear</button>
        <button onClick={()=>setInput(input.slice(0, -1))}>D</button>
        <button onClick={()=>{ setInput(input + "+") }}>+</button>
        <button onClick={()=>{ setInput(input + "-")}}>-</button>
        <button onClick={()=>{setInput(input + "*")}}>*</button>
        <button onClick={()=>{setInput(input + "/")}}>/</button>
        <button className='equal' onClick={() => {
                try {
                    
                    setInput(eval(input).toString());
                } catch {
                    setInput("Error");
                }
            }}>=</button>

       
       

      
    </div>
  )
}


export default Calculator;


