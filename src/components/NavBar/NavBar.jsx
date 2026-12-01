import {Link} from 'react-router-dom'

import './NavBar.css'

const NavBar = () => {

    return(
        <div className='NavBar'>
            <div className='NavBar__Title'>Game Studio</div>
            <div className="NavBar__Buttons">
                <Link to = {"/"} className="NavBar__Button">Home</Link>
                <Link to = {"/shop"} className="NavBar__Button">Shop</Link>
                <Link to = {"/account"} className="NavBar__Button">Account</Link>
            </div>
        </div>
    )

}

export default NavBar;