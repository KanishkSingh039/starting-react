import { useState } from "react";

function Form() {
    // const [inputstate, setinputstate] = useState('');
    // const [inputemail, setinputemail] = useState('');
    const [formvalue, setformvalue] = useState({
        name: '',
        email: ''
    });
    // function handleinputchange(event)//input gaves this event property

    // {
    //     // console.log(event);
    //     // setinputstate(event.target.value);
    //     // console.log(inputstate);
    //     const { value } = event.target;
    //     setinputstate(value);

    // }
    function handlesubmit(event) {
        //on submit from the form tag onsubmit will give you event 
        event.preventDefault();//it prevents the default nature from form tag because of which on clicking submit the page will not get refresh
        console.log(formvalue);
    }
    // function handleemailchange(event){
    //     const {value}=event.target;
    //     setinputemail(value);
    // }
    function handlechange(event) {
        const { name, value } = event.target;
        // name==="name"? setformvalue({
        //     ...formvalue,
        //     name:value
        // }):setformvalue({
        //     ...formvalue,
        //     email:value
        // });
        setformvalue({
            ...formvalue,
            [name]: value
        })
        // console.log(value,name);
        // console.log(event);
        // console.log(formvalue);

    }
    return (
        <div>
            <h1>
                form
            </h1>
            <form onSubmit={handlesubmit}>
                {/* when the any button clicks inside the form tag it refreshes the page 
                and when the button has type submit the form have the onsubmit prop*/}
                <input value={formvalue.name} name="name" id="name" placeholder="enter your name"
                    onChange={handlechange} 
                    // onChange={(event)=>{
                    //     setformvalue({
                    //         ...formvalue,
                    //         [event.target.name]:event.target.value
                    //     })
                    // }} 
                  />
                <input value={formvalue.email} type="email" placeholder="enter your email" name="email" id="email"
                    onChange={handlechange}
                    // onChange={(event)=>{
                    //     setformvalue({
                    //         ...formvalue,
                    //         [event.target.name]:event.target.value
                    //     })
                    // }} 
                    />
                <button type="submit">submit</button>
            </form>
        </div>
    );
}
export default Form;