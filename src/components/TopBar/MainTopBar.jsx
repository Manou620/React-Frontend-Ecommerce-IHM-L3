import React, { useEffect, useState } from 'react'
import StyledButton from '../StyledComponents/StyledButton.styled'
import style from '../../Styles/TopBar/MainTopBar.module.css'
import StyledTopBar from './StyledMainTopBar.styled'

//icons
import searchIcon from '../../assets/icons/menu/search_30px.png'
import userIcon from '../../assets/icons/menu/user_64px.png'
import logoIcon from '../../assets/icons/menu/scarf_52px.png'
import ShopingCartIcon from '../../assets/icons/menu/shopping_bag_64px.png'

//navs
import {NavLink, useNavigate} from 'react-router-dom'

//auth required
import AuthRequiredModal from '../MainContent/UserSpace/Common/Modals/AuthRequiredModal'

function MainTopBar() {

    //auth modal gesture
    const [isOpenAuthModal, setIsOpenAuthModal] = useState(false);
    const [userInfo, setUserInfo] = useState({});
    const navigate = useNavigate();
    

    const handleOpenModal = () => {
        setIsOpenAuthModal(true);
    };
    
    const handleCloseModal = () => {
        setIsOpenAuthModal(false);
    };

    const handleAccountNavigation = ()  => {
        if(userInfo !== null){
            navigate('/user_account');
        }else{
            handleOpenModal();
        }
    }

    const checkAuthenticatedUser = () => {
        const StoredDataString = localStorage.getItem('userInfo');
        const StoredDataObject = JSON.parse(StoredDataString);
        
          if(StoredDataObject){
            console.log(StoredDataObject.accessToken);
            setUserInfo(StoredDataObject);
          }else{
            setUserInfo(null);
          }
      }

    useEffect(() => {
        checkAuthenticatedUser();
    }, [])


  return (
    <StyledTopBar>
        <section id='header'>
            <a href="#"> <img src={logoIcon} alt="logo" /> </a>

            <div className="">
                <ul id='navbar'>
                    <li><NavLink to={"/"} className="nav_link">Accueil</NavLink></li>
                    <li><NavLink to={"/vetements"} className="nav_link">Produits</NavLink></li>
                    <li><NavLink to={"/vendre"} className="nav_link">Vendre</NavLink></li>
                    <li><NavLink to={"/panier"} className="menu-icon"><img src={ShopingCartIcon} alt="UserImg" /></NavLink></li>
                    <li><NavLink to={"user_account"} className="menu-icon"><img src={userIcon} alt="UserImg" /></NavLink></li>
                </ul>
            </div>
        </section>
    </StyledTopBar>
        
  )
}

export default MainTopBar



{/* <div className="web_info"> {/** ito no manjavona am scroll */}
        //     <div className="logo_container">
        //         <img src={logoIcon} alt="" />
        //         <span className="logo_title">E-Wear</span>
        //     </div>
        //     <div className="web_tool_container">
        //         <div className="search_container">
        //             <img src={searchIcon} alt="search" className="search_icon" />
        //             <input type="text" name="" id="" placeholder='rechercher' className={style.search_input} />
        //         </div>
        //         <div className="account_container">
        //             <button className="menuBtn" onClick={handleAccountNavigation}>
        //                <NavLink to={"user_account"}>                         
        //                     <img src={userIcon} alt="UserImg" />
        //                 </NavLink> 
        //             </button>
        //             <span className="user_text">
        //                 Account Name
        //             </span>
        //         </div>
        //     </div>
        // </div>
        // <div className="nav_bar"> 
        //     <div className="nav_links_container">
        //         <NavLink to={"/"} className="nav_link active">ACCEUIL</NavLink>
        //         <NavLink to={"/vetements"} className="nav_link">Produits</NavLink>
        //         <NavLink to={"/accessoires"} className={style.nav_link}>Accessoires</NavLink>
        //         <NavLink to={"/sous_vetements"} className={style.nav_link}>sous-vetements</NavLink>
        //         <NavLink to={"/chaussures"} className={style.nav_link}>Chaussures</NavLink> 
        //     </div>
        //     <div className="function_links_container">
        //         <NavLink to={"/vendre"} className="nav_link">Vendre</NavLink>
        //         <button className="menuBtn">
        //             <NavLink to={"/panier"}><img src={ShopingCartIcon} alt="UserImg" /></NavLink>
        //         </button>
        //     </div>
        // </div>
        // <AuthRequiredModal isOpen={isOpenAuthModal} onClose={handleCloseModal}>
        //     <h2>Need Auth</h2>
        // </AuthRequiredModal> */