import React, { useState, useEffect, useContext } from 'react'
import send from "../Images/send.png"
import MessageBox from './MessageBox'
import ChatContext from '../Context/ChatContext';



function Chatspace({ socketRef, roomId, username }) {

  // const [messageList, setMessageList] = useState([]);
  const { message, messageList, setMessage, sendMessage, receiveMessage } = useContext(ChatContext)
  const [chatShow, setChatShow] = useState(false)

  function handleSendMessage() {
    sendMessage(socketRef.current, username, roomId, message);
    setMessage("");
  }
  function handleChatShow() {
    setChatShow(true)
  }
  useEffect(() => {
    receiveMessage(socketRef.current);
    // eslint-disable-next-line
  }, [socketRef.current])

  return (
    <>
      <section className={`${chatShow ? "" : "display-none"} chat `} >
        <header className="chat-header">
          <div className="chat-para">
            <h1>Chat Space</h1>
            <p>Welcome!</p>
          </div>
          <div className="close-chat">
          <i class="fa-solid fa-2x fa-xmark" onClick={(e)=>{
            setChatShow(false)
          }}></i>
        </div>
        </header>
        
        <div className="chat-body">
          <div className="message-container">
            {
              messageList.map((msg) => {
                return <MessageBox username={msg.username} message={msg.message} time={msg.time} type={msg.type} />
              })
            }
          </div>
        </div>
        <div className="chat-footer">
          <input type="text" name="message" placeholder="Write a response... " value={message
          } onChange={(e) => setMessage(e.target.value)} />
          <img src={send} alt="" srcset="" onClick={handleSendMessage} />
        </div>
      </section>
      <div className={`chat-icon ${chatShow ? "display-none" : ""}`} onClick={handleChatShow} >
        <i class="fa-solid fa-2x fa-comments"></i>
      </div>
    </>
  )
}

export default Chatspace

/*
    const handleNewUserMessage = (newMessage) => {
      console.log(`New message incoming! ${newMessage}`);
      // Now send the message throught the backend API
    };
    async function skdfks(){
      await socketRef.current.on(ACTIONS.JOINED, (data)=>{
        // addResponseMessage('${data.username} joined');
      })
    }

*/