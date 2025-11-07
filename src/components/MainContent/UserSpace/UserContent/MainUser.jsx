import { useEffect, useState } from 'react'
import StyledPathShower from '../../Common/PathShower.styled'
import { NavLink, Outlet } from 'react-router-dom'

import AuthRequiredModal from '../Common/Modals/AuthRequiredModal'

function MainUser({className}) {

  const [isOpen, setIsOpen] = useState(false);
  const [userInfo, setUserInfo] = useState({});

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  
  const checkAuthenticatedUser = () => {
    
    const StoredDataString = localStorage.getItem('userInfo');
    const StoredDataObject = JSON.parse(StoredDataString);
    
      if(StoredDataObject){
        setUserInfo(StoredDataObject);
        console.log(StoredDataObject);
        //handleOpenModal();
        console.log(isOpen);
      }else{
        handleOpenModal();
      }
  }

    useEffect(() => {
      checkAuthenticatedUser();
    }, []);
    
    return (
      <div className={className}>
        <StyledPathShower>
          <NavLink className='links' to={"/"}>Acceuil</NavLink> &gt;
          <NavLink className='links' to={"/user_account"}>Espace Utilisateur</NavLink> &gt;
          <NavLink className='links'>Infos</NavLink>
        </StyledPathShower>
        <div className="main-user-container">
          {
           userInfo.user !== undefined && userInfo.user.ROLE === "administrateur" ? (<p className='Admin-Link'><NavLink to={"/admin/userList"}>Aller a l&apos;interface administrateur</NavLink></p> ) : <></>
          }
          <div className="">
            <div className="nested-links-group">
                <NavLink to={""}>Info</NavLink>
                <NavLink to={"payment"}>Payment</NavLink>
                <NavLink to={"achats"}>Achats</NavLink>
            </div>
            <div className="outlet">
              <Outlet/>
            </div>
          </div>
        </div>
        <AuthRequiredModal isOpen={isOpen} onClose={handleCloseModal}>
            <h2>Need Auth</h2>
        </AuthRequiredModal>
    </div>
  )
}



export default MainUser