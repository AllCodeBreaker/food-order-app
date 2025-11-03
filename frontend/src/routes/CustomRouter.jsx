import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import Foods from "../pages/Foods"
import NotFound from "../pages/NotFound"
import Login from "../pages/Login"
import Signup from "../pages/Signup"
const CustomRouter = ()=>{
    return(
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/foods" element={<Foods />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />}/>
                <Route path="*" element={<NotFound />} />
            </Routes>
    )
}


export default CustomRouter;