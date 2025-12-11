import Commoninput from "../commoninput";
const inputtype={
    INPUT:'input',
    TEXTAREA:'textarea'
}
function Commonform({formcontrols=[], formdata,setformdata,handlesubmit, buttonname}){
    function renderfunc(singleelement){
        let content=null;
        switch (singleelement.componenttype) {
            case inputtype.INPUT:
                content=<Commoninput name={singleelement.name} type={singleelement.type}
                 id={singleelement.id} placeholder={singleelement.placeholder} onChange={(event)=>setformdata({
                    ...formdata,
                    [event.target.name]:event.target.value
        })} value={formdata?.[singleelement.name]} label={singleelement.label}/>
                
                break;  
        
            default:
                content=<Commoninput name={singleelement.name}
                text="text" id={singleelement.id} placeholder={singleelement.placeholder} onChange={(event)=>setformdata({
                    ...formdata,
                    [event.target.name]:event.target.value
        })}value={formdata[singleelement.name]} label={singleelement.label}/>
                break;
        }
        return content;

    }
    return(
        <form onSubmit={handlesubmit}>
            {
            formcontrols?.length?
            formcontrols.map(singleelement=>
                renderfunc(singleelement)
            ):null
            }
            <button type="submit">{buttonname||'submit'}</button>
        </form>
    )
}
export default Commonform;