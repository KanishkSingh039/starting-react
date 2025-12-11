import { useState } from "react";
import Commonform from "../common-form";
import { inputelement } from "../element/inputelement";
function Logincomponent()
{
    const [formdata,setformdata]=useState({
        email:'',
        password:''
    });
    function handlesubmit(event){
        event.preventDefault();
        console.log(formdata);
        setformdata({
            name:'',
            email:'',
            password:''
        })
    }
    return(
        <div>
            <h1>
                login page
            </h1>
                <Commonform formcontrols={inputelement} formdata={formdata} setformdata={setformdata} handlesubmit={handlesubmit} buttonname='Login'/>
        </div>
    )
}
export default Logincomponent;