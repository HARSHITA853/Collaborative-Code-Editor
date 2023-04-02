import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Repl({ filename, roomId, language, time,username }) {
    const navigator = useNavigate();

    function handleOnClick(){
        navigator(`/editor/${roomId}`, {
            state: {
              username : localStorage.getItem("username")
            }
          })
    }

    return (
        <div className='repl' onClick={handleOnClick}>
            {/* <div className="repl-top"> */}
            <div className="left">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg" alt="" />
            </div>
            <div className="right">
                <div className="right-content">
                    <h1>{filename}</h1>
                    <p>{username}</p>
                </div>
                <div className="date">      
                    <p>{new Date(time).toDateString()}</p>
                </div>
            </div>
            {/* </div> */}

        </div>
    )
}
