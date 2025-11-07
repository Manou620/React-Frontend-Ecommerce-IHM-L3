import React, { useState } from 'react'
import StyledUserInfoLayout from '../Styled/StyledUserInfoLayout.styled'
import { useNavigate } from 'react-router-dom'
import {AnimatePresence} from 'framer-motion'
import {createPortal} from 'react-dom'
import { StyledModalOverlay, StyledLogoutModalContent, StyledModalContainer } from '../Common/Modals/StyledAuthRequiredModal'
import logoutLogo from '../../../../assets/icons/menu/exit_52px.png'

function MainInfoUser({className}) {

  const navigate = useNavigate();
  const [isOpenLogoutModal, setIsOpenLogoutModal] = useState(false);

  const handleCloseModal = () => {
    setIsOpenLogoutModal(false);
  }

  const handleOpenModal = () => {
    setIsOpenLogoutModal(true);
  }
  
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  }

  return (
    <div className={className}>
      <h2>userInfo</h2>
      <button className='logout' onClick={handleOpenModal}>
        <img src={logoutLogo} alt="" />
      </button>
      <LogOutQuestionModal isOpen={isOpenLogoutModal} handleClose={handleCloseModal} handleLogout={handleLogout}>
        <h2>Confirmer la deconnexion</h2>
        <p>Voulez-vous vraiment vous deconnecter ?</p>
      </LogOutQuestionModal>
    </div>
  )
}

const LogOutQuestionModal = ({isOpen, handleClose, handleLogout ,children}) => {

  return createPortal(
    <AnimatePresence>
      {
        isOpen && (<StyledModalOverlay
          initial = {{opacity : 0}}
            animate = {{opacity : 1}}
            exit = {{opacity : 0}}
        >
          <StyledLogoutModalContent
            initial = {{y : -50, opacity : 0}}
            animate = {{y : 0, opacity : 1}}
            exit = {{y : -50, opacity : 0}}
          >
            <StyledModalContainer>
                {children}
              <div className="button-container">
                <button className='cancel' onClick={handleClose}>Non</button>
                <button className='submit' onClick={handleLogout}>Oui</button>
              </div>
              
            </StyledModalContainer>
            
          </StyledLogoutModalContent>
        </StyledModalOverlay>)
      }
    </AnimatePresence>, document.body
  )

}

export default MainInfoUser