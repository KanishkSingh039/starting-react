import { useState } from "react";
import Commonform from "../common-form";
import { output } from "../element/inputelement";

function Registercomponent()
{
    const [registerstate,setregisterstate]=useState({
        name:'',
        email:'',
        password:''
    })

    
    function handlesubmit(event){
        event.preventDefault();
        console.log(registerstate);
        setregisterstate({
            name:'',
            email:'',
            password:''
        })

    }
    
    return(
        <div>
            <h1>
                register page
            </h1>
                <Commonform formcontrols={output} formdata={registerstate}
                setformdata={setregisterstate} handlesubmit={handlesubmit} buttonname='register'/>
        </div>
    )
}
export default Registercomponent;