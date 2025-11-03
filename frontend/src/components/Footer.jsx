import { Link } from "react-router-dom";
import "./footer.css"




const footerList = [
  {
    name: "Home",
    icon: "",
    to: "/"
  },
  {
    name: "Menu",
    icon: "",
    to: "/menu"
  },
  {
    name: "Orders",
    icon: "",
    to: "/orders"
  },
  {
    name: "Profile",
    icon: "",
    to: "/profile"
  }
]

const Footer =()=>{
    return(
<footer>
        {footerList.map((list, idx) => {
          return (
            <div className="footer-option" key={idx}>
              <img src={list.icon} className="footer-icon" alt={list.name+" icon"} />
              <Link to={list.to}>{list.name}</Link>
            </div>
          )
        })}
      </footer>
    )
}

export default Footer;