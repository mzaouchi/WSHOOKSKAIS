import { useEffect, useState } from "react"

const Counter=()=>{

    const [count, setCount] = useState(0)
    const [textP, setTextP] = useState('')

    const increment=()=> setCount(count + 1)
    const decrement=()=> count > 0 && setCount(count - 1)

    //Mount
    // useEffect(()=>{
    //     document.title = "HI"
    // },[])

    //Update
    // useEffect(()=>{
    //     console.log("Update")
    // })

    // useEffect(()=>{
    //     document.title = count
    // },[count])

    //Unmount

    // useEffect(()=>{
    //     return ()=> document.title = "bye"
    // })

    return(
        <div>
            <h2>Counter Component</h2>
            <button onClick={decrement}>-</button>
            <span>{count}</span>
            <button onClick={increment}>+</button>
            <br/>
            <br/>
            <input type="text" onChange={(e)=> setTextP(e.target.value)}/>
            <h2>{textP}</h2>

        </div>
    )
}

export default Counter