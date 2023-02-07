import React, { useContext } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import runContext from '../Context/RunContext'
function Output() {
  const{outputValue} = useContext(runContext);
  // console.log(output)
  return (
    <div className='output'>
      <div className="top-output">
        <h3>Your output will shown here</h3>
      </div>
      <div className="midoutput">
        {outputValue}
      </div>
    </div>
  )
}

export default Output
