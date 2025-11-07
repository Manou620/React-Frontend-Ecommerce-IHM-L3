import SyledSideBar from "./StyledSideBarAdmin.styled"
import { NavLink } from "react-router-dom"
import Logo from '../../../../../assets/icons/menu/scarf_52px.png'


function SideBar({toggleSideBar}) {

    const togglingSideBar = () => {
        toggleSideBar();
    }

  return (
    <SyledSideBar>
        <div className="sideBar_title">

            <img className="closing_icon" src="" alt="close" onClick={togglingSideBar}/>

            <div className="brand_container">
                <div className="sideBar_brand">
                    <img src={Logo} alt="close" /> 
                </div>
                <span className="brand_name" >E-Wear</span>
            </div>

        </div>

        <ul className="sideBar_list">
            {/* <li className={style.sideBar_list_item}>
                <NavLink to={"/login"} className={style.links}>Login</NavLink>
            </li> */}
            <li className="sideBar_list_item">
                <div className="menuContent">
                    <img src="" alt="" />
                    <NavLink to={"/"} className="links">Acceuil</NavLink>
                </div>
            </li>
            <li className="sideBar_list_item">
                <div className="menuContent">
                    <img src="pretMenuIcon" alt="" />
                    <NavLink to={"/user_account"} className="links">Compte simple</NavLink>
                </div>
            </li>
        </ul>
    </SyledSideBar>
  )
}

export default SideBar