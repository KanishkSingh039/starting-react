/**function Functionalcomponent()
{
    return <h3>hellllllloooooo kanishk</h3>
}**/

import { use, useEffect, useState } from "react";
import Product from "./product/product"

const Functionalcomponent=()=>
{
    const initial=false;
    const [flag,setFlag]=useState(initial);
    const [count,setCount]=useState(0);
    const handleclick=()=>{
        setFlag(!flag)
    }
    useEffect(()=>{
        console.log("page loaded");
    },[])//useeffect takes the callback function which will decide what task to perform and dependency array will decide when to perform that task
    //if array is empty then the task will perform on page load only once if it performed more than once than check the main file and remove the strictmode
    //if array has any value then the task will perform again after the inital render run when the state of that value will change 
    // while there is any value in the array the call back function run in the first page load as a initial rendering the after that it will run when the state of the value under array will change
    useEffect(()=>{
        console.log(count);
        if(count===10) setCount(0)
    }, [count])

    const handlecount=()=>{
        setCount(count+1)
    }



    const list=[{
    name: "name1",
    naming:" letter1"
},{
    name: "name2",
    naming: "letter2"
}]
const list2=["product1", "product2","product3"]
    console.log(flag);
    return (
        <div>
            {flag?(<h3>hellllllloooooo kanishk</h3>):<h3>hellllllloooooo</h3>}
            <button onClick={handleclick}>toggle</button>
            <button onClick={handlecount}>count</button>
            <h3>{count}</h3>
                {/* <Product list={list} list2={list2}/> */}
        </div>
    )// HERE THE LIST IS PROP WHICH IS SENDING TO THE OTHER COMPONENT IT JUST BEHAVE LIKE A VARIABLE OR PARAMETER SENDING TO THE FUNCTION

}
export default Functionalcomponent