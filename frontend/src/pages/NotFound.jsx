import { useLocation } from "react-router-dom";

const NotFound =()=>{
    return(
        <>
        <header>
            <h2>404 ERROR Page Not Found</h2>
            <h4>No page found for {useLocation().pathname}</h4>
        </header>
        </>
    )
}

export default NotFound;