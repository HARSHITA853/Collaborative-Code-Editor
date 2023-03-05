import React, { useState, useEffect } from 'react'
import send from "../Images/send.png"
import MessageBox from './MessageBox'
import ACTIONS from '../Components/Actions'



function Chatspace({ socketRef, roomId, username }) {
  const [message, setMessage] = useState("");

  const [messageList, setMessageList] = useState([]);
  console.log(messageList)

  async function sendMessage() {
    const messageData = {
      roomId: roomId,
      username: username,
      message: message,
      time: (new Date()).getHours() + ":" + (new Date()).getMinutes()
    }
    setMessageList(prev => [...prev, {
      roomId: messageData.roomId,
      username: messageData.username,
      message: messageData.message,
      time:messageData.time,
      type:"send"}]);
    await socketRef.current.emit(ACTIONS.SENDMESSAGE, messageData);
  }

  function handleSendMessage() {
    sendMessage();
    setMessage("");
  }
  async function receiveMessage() {
    await socketRef.current.on(ACTIONS.RECEIVEMESSAGE, (data) => {
      const receiveMessage = {
        roomId: data.roomId,
        username: data.username,
        message: data.message,
        time: data.time
      }
      setMessageList(prev=>[...prev,{
        roomId: receiveMessage.roomId,
        username: receiveMessage.username,
        message: receiveMessage.message,
        time:receiveMessage.time,
        type:"receive"}])
      }
      );
    }
      useEffect(() => {
        receiveMessage();
        // eslint-disable-next-line
      }, [socketRef.current])

  return (
    <>
      <section className="chat">
        <header className="chat-header">
          <h1>Chat Space</h1>
          <p>Welcome!</p>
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
          <img src={send} alt="" srcset="" onClick={handleSendMessage}  />
        </div>

      </section>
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