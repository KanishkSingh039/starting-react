import { useContext } from "react";
import { Globalcontext } from "../../context";

function Contextbutton()
{
    const {handleclick}=useContext(Globalcontext);
    // return (<button onClick={()=>{
    //     theme==='light'?setTheme('dark'):setTheme('light');
    // }}>click</button>);
    return (<button onClick={handleclick}>click</button>);
}
export default Contextbutton;