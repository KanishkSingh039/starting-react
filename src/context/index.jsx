import { createContext, useState } from "react";

export const Globalcontext=createContext(null);//first we have to create a context

function Globalstate({children})//creating a global state which will return a  provider with which the other component will connect as a child
//and this will provide the globalcontext to all component
//when compnent ask for a state that will come as a children in  this function which will return the global provider
{
    const [theme,setTheme]=useState('light');
    const handleclick=()=>{
        setTheme(theme==='light'?'dark':'light');
    }
    return <Globalcontext.Provider value={{theme,handleclick}}>{children}</Globalcontext.Provider>//this will provide the state to the consumer or a childer ar a components 
    // and here in value we will provide that prop or state which is needed globaly 
    // in other words value is aproduct which is provided by provider and consumed by the consumer
}
export default Globalstate;// to provide this we have to rap this component in the root component in the main file
// from where we can wrap the app component in it to globaly provide the access of that perticular prop or state 