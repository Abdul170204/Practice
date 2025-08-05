import React, { useState } from 'react'
import axios from 'axios'

const Api = () => {
  const [data,setData] = useState([])
  const url='https://jsonplaceholder.typicode.com/users'
  const handler=()=>{
    axios.get(url).then(res=>{
      console.log(res.data)
      setData(res.data)
 
    })
    .catch(err=>{
      console.log(err)
    })
  }

  return (
    <div>
      <button onClick={handler}>click here</button>
      {
      data.map((e)=>{
       return(
        <div key={e.id}>   
        <h1>{e.name}</h1>
        
        </div>
       )
      })
    }
    </div>
  )
}

export default Api



// import React,{useState} from 'react'
// import axios from 'axios'

// const Api = () => {
//   const [add,setAdd]=useState([])
//   const[name,setName]=useState('')
//   const [phone,setPhone]=useState('')
//   const url=('https://jsonplaceholder.typicode.com/users')

//   const but =()=>{
//     let result={
//       name:name,
//       phone:phone
//     }
//     axios.post(url,result)
//     .then((res)=>{
//       console.log(res.data)

      
//     })
//     .catch((err)=>{
//       console.log(err)

//     })


//   }

//   const handeler=()=>{
//     axios.get(url).then((res)=>{
//       console.log(res.data)
//       setAdd(res.data)
      
//     })
//     .catch((err)=>{
//       console.log(err)

//     })
//   }


//   return (
//     <div>
//       <input type="text" placeholder='name' value={name} onChange={e=>setName(e.target.value)} />
//       <input type="text" placeholder='phonenumber' value={phone} onChange={e=>setPhone(e.target.value)} />
//       <button onClick={but}>click me</button>
//       <button onClick={handeler}>swipe</button>
//       {
//         add.map((e)=>{
//           return (
//             <div>
//               <h1>


//               {e.name}
//               </h1>
//             </div>
//           )
//         })
//       }
//     </div>
//   )
// }

// export default Api

