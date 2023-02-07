import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
function Output({outputValue}) {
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
