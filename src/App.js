import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import Home from './Pages/Home'
import EditorPage from './Pages/EditorPage';
import CreateRoom from './Pages/CreateRoom';
import Register from './Pages/Register';
import Login from './Pages/Login';
import About from './Pages/About'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar';
import './css/index.css'
import './css/home.css'
import './css/Editor.css'
import './css/register.css'
import './css/Responsive.css'
import RunContextProvider from "./Context/RunContextProvider";
function App() {
  return (
    <>
    <div>
      <Toaster position='top-right'
      toastOptions={{
         success:{
          iconTheme:{
            primary:"#0053a6"
          }
         },
         error:{
          iconTheme:{
            primary:"#0053a6"
          }
         }
      }}/>
    </div>
    <RunContextProvider>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route index path="/" element={<Home/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/sign-up" element={<Register/>}/>
      <Route path="/create-room" element={<CreateRoom/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/editor/:roomId" element={<EditorPage/>}/>
    </Routes>
    </BrowserRouter>
    </RunContextProvider>
    </>
  );
}

export default App;
