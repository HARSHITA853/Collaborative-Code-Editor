import React from 'react'
import Client from "./Client";




function MessageBox({ username, message, time, type }) {
    return (
        <>
            <div className={`msg-box ${type !== "receive" ? "receive" : ""}`}>
                <div className="name">
                <Client username={username}/>
                </div>
                <div className="msg">
                    {message}
                </div>
            </div>
        </>
    )
}
export default MessageBox
