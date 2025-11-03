import { Link } from "react-router-dom"
import FrenchFries from "../assets/french-fries.png"
import "./foodcard.css"

const FoodCard = () => {
    return (
        <div className="food-card">
            <div className="flex-c">
                <div>
                    <img className="food-image" src={FrenchFries} alt="French Fries" />
                    <h4 className="food-prize">AT $99</h4>
                </div>
                <h3 className="food-name">French Fries</h3>
                <Link to="/" className="food-order-btn">Order Now</Link>
            </div>
            {/* <p></p> */}
        </div>
    )
}


export default FoodCard;