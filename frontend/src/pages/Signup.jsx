import { Link } from "react-router-dom";
import "./signup.css"

const Signup = () => {
    return (
        <form method="POST">
            <div className="signup-container">
                <h3>Signup</h3>
                <label htmlFor="username">
                    Username:
                    <input type="text" name="username" min={8} required />
                </label>
                <label htmlFor="password">
                    Password:
                    <input type="password" name="password" min={8} required />
                </label>
                <label>
                    Confirm:
                    <input type="password" min={8} required />
                </label>

                <div className="flex-r">
                    <button>
                        <Link to="/signup">Create</Link>
                    </button>
                </div>
            </div>
        </form>
    )
}

export default Signup;