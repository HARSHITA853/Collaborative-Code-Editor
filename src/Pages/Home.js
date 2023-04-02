import React,{useEffect} from 'react'
import MidHome from '../Components/MidHome'
import { useNavigate } from 'react-router-dom'


export default function Home() {
  const navigator = useNavigate()
 useEffect(()=>{
    if(localStorage.getItem("authToken")){
        navigator("/repls");
    }
  })
  return (
    <>
    <MidHome/>
    </>
  )
}
