import "./login.css"
import {Link} from "react-router-dom"

const handleSubmit = (e) => {
    e.preventDefault()
    // API Request to localhost:5000 (flask app)
}

const Login = () => {
    return (
        <>
            <form method="POST">
                <div className="login-container"> 
                    <h3>Login</h3>
                    <label htmlFor="username">
                        Username:
                        <input type="text" name="username" min={8} required />
                    </label>
                    <label htmlFor="password">
                        Password:
                        <input type="password" name="password" min={8} required />
                    </label>
                    <div className="flex-r">
                             <button onClick={handleSubmit}>Login</button>
                             <button><Link to="/signup">Create</Link></button>
                    </div>
               </div>
            </form>
        </>
    )
}

export default Login;