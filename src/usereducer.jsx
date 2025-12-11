import { useReducer } from "react";
const initialstate={
    showtext:false,
    changetextstyle:false,
}
function reducer(state,action)
{
    switch (action.type) {
        case "HIDE_TEXT":
             console.log(state,action);
            return {
                ...state,
                showtext:false
            };
        case 'showtext':
            
            return {
                ...state,
                showtext:true
            };
        case 'changestyle':
            
            return {
                ...state,
                changetextstyle:!state.changetextstyle
            };
    
        default:
            return state;
    }
}
function UseReducer(){
        const [state,dispatch]=useReducer(reducer,initialstate);
        console.log(state);
        
    return <div>
        {
            state.showtext?<h1 style={state.changetextstyle?{color:"white"}:{color:"black"}}>use reducer hook example</h1>:null
        }
        <button onClick={()=>{
            dispatch({type:"HIDE_TEXT"})
        }}>Hide text</button>
        <button onClick={()=>{
            dispatch({type:"showtext"})
        }}>show text</button>
        <button onClick={()=>{
            dispatch({type:"changestyle"})
        }}>changetextastyle</button>
    </div>
}
export default UseReducer;