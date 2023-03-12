import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./Pages/Home";
import EditorPage from "./Pages/EditorPage";
import CreateRoom from "./Pages/CreateRoom";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Navbar from "./Components/Navbar";
import "./css/index.css";
import "./css/home.css";
import "./css/Editor.css";
import "./css/register.css";
import "./css/Responsive.css";
import "./css/chat.css";
import RunContextProvider from "./Context/RunContextProvider";
import PrevDataProvider from "./Context/PrevDataProvider";
import ChatContextProvider from "./Context/ChatContextProvider";
function App() {
  return (
    <>
      <div>
        <Toaster
          position="top-right"
          toastOptions={{
            success: {
              iconTheme: {
                primary: "#0053a6",
              },
            },
            error: {
              iconTheme: {
                primary: "#0053a6",
              },
            },
          }}
        />
      </div>
      <RunContextProvider>
        <BrowserRouter>
          <Navbar />
          <PrevDataProvider>
            <ChatContextProvider>
              <Routes>
                <Route index path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/sign-up" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/create-room" element={<CreateRoom />} />
                <Route path="/editor/:roomId" element={<EditorPage />} />
              </Routes>
            </ChatContextProvider>
          </PrevDataProvider>
        </BrowserRouter>
      </RunContextProvider>
    </>
  );
}

export default App;
