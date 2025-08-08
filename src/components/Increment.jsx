import React,{useState} from "react";
const Increment = (({render})=>{

    
        const[data,setdata]=useState(0)
        let handeler=(()=>{
            setdata(data+1)
        })
    return(
        <div>

            {render(data,handeler)}

        </div>
    )



})
export default Increment