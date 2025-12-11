

const Product=({list, list2})=>{// here the list is prop which is send by the other component
    const state={
        showtext:false
    }
    return(
        <div>
            <ul>
            {
                list.map((item,index)=>(
                   <li key={index}>{item.name} {item.naming}</li>
                ))
            }
            {
                list2.map((item,index)=>(
                   <li key={index}>{item}</li>
                
                ))
            }
        </ul>
        </div>
    )
}
export default Product