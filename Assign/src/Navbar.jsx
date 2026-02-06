import React from 'react'



const Navbar = (props) => {
    
    
  return (
    <div>
        <button onClick={() => props.Setfilter("ALL")}>All</button>
        <button onClick={() => props.Setfilter("COMPLETED")}>Completed</button>
        <button onClick={() => props.Setfilter("PENDING")}>Pending</button>
    </div>
  )
}

export default React.memo(Navbar)