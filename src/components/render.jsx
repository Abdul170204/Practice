import React, { useState } from 'react'

const Render = ({data,handeler}) => {
   
  return (
    <div>
        {data}
      <button onClick={handeler}>click me</button>
    </div>
  )
}

export default Render

