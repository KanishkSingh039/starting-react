import { useContext } from "react";
import { Globalcontext } from "../../context";

function Text()
{
    const {theme}=useContext(Globalcontext);//to consume the state we use the usecontext hook which will interact with the global provider
    // what it will do , it will Accepts a context object (the value returned from React.createContext) and returns the current context value
    // console.log(getstate);
    return (<h1 style={{fontSize:theme==='light'?'50px':'100px', backgroundColor: theme==='light'?'#fff':'#000',color: theme==='light'?'#000':'#fff'}}>hello kanishk</h1>
    );
    
}
export default Text;