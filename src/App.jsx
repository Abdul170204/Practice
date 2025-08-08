// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Render from './components/render'
// import Func from './components/Increment'
// import Increment from './components/Increment'

// function App() {
  

//   return (
//     <>
//       <div>
//         <Increment render={(data,handeler)=> <Render  data={data} handeler={handeler}/>}/>
//         </div>
       
//     </>
//   )
// }

// export default App



import React, { useState } from 'react'

import Counter from './Components/Counter'

import SpreadOperator from './SpreadOperator'

import CleanUp from './Components/CleanUp'

const App = () => {

  let [show, update] = useState(false)

  return (
<div>

      {/* {show}<br></br><br></br>
<button onClick={() => {

        update(

          show == false ? true : false

        )

      }}>Show</button>

      {show && <Counter />} */}

      {/* <SpreadOperator /> */}

      {/* <button onClick={() => {

        update(show == false ? true : false)


      }}>Display</button>

      {show == true && <CleanUp />} */}
{/* <CleanUp /> */}
  <Counter/>

</div>

  )

}

export default App
 
