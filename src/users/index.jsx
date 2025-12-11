import { useEffect, useState } from "react";
// import axios from "axios";

const User=()=>{
    const [userlist,setuserlist]=useState([]);
    const [pending,setpending]=useState(false);
    const [click,setclick]=useState(true);
    async function fatchuserlist()
    {
        try{
            setpending(true);
        const response=await fetch('https://dummyjson.com/users');
        const data=await response.json();
        // const data=await axios.get('https://dummyjson.com/users');
        // console.log(data);
        if(data.users)
        {
            setuserlist(data.users);-
            setpending(false);
        }
        else{
            setuserlist([]);
            setpending(false);
        }
    }
    catch(error)
    {
        console.log(error);
        
    }
    
}
const handleclick=()=>{
    click?setclick(!click):setclick(!click)
    if(click)
        {
            fatchuserlist();
        }
        else{
            setuserlist([]);
        }
}
// useEffect(()=>{
//     console.log(userlist);

// },[userlist]);
    // useEffect(()=>{
    //    fatchuserlist();
    // },[]);
    // console.log(userlist);
    if(pending)return(<h1>loading</h1>);
    return(
        <div>
            <h1>all userlists</h1>
            <button onClick={handleclick}>click</button>
            <ul>{
                    userlist&&userlist.length>0 ?
                    userlist.map(useritem=>
                        <li key={useritem.id}>
                            <p>{useritem.firstName} {useritem.lastName}</p>
                        </li>
                    ):
                    <h4>sorry no user exist</h4>
                }</ul>
        </div>
    )
}

export default User;