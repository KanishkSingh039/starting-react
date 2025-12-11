

function Commoninput({name,id,label,type,placeholder,onChange, value})
{
    return(
        <div>
            <label htmlFor={id}>{label}</label>
                <input name={name}
                value={value} type={type} id={id} placeholder={placeholder} onChange={onChange} />
            
        </div>
    )
}
export default Commoninput;