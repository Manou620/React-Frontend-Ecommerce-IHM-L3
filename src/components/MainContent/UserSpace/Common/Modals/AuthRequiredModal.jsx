import {StyledModalOverlay, StyledModalContent, StyledModalContainer} from './StyledAuthRequiredModal'
import {AnimatePresence} from 'framer-motion'
import { useEffect } from 'react';
import {createPortal} from 'react-dom'
import { useNavigate } from 'react-router-dom'

function AuthRequiredModal({isOpen, onClose, children}) {

  const navigate = useNavigate();

  const goToLogin = () => {
    onClose();
    navigate('/login');
  }

  useEffect(()=>{
    console.log("auth required Modal")
  }, [])

  return createPortal(
      <AnimatePresence>
        {
          isOpen && (<StyledModalOverlay
            initial = {{opacity : 0}}
            animate = {{opacity : 1}}
            exit = {{opacity : 0}} 
          >
            <StyledModalContent
              initial = {{y : -50, opacity : 0}}
              animate = {{y : 0, opacity : 1}}
              exit = {{y : -50, opacity : 0}}
            >
              <StyledModalContainer>
                {children}
                <div className="button-container">
                  <button onClick={onClose}>Rester deconnecter</button>
                  <button onClick={goToLogin}>s&apos;authentifier</button>
                </div>
              </StyledModalContainer>
              
            </StyledModalContent>
          </StyledModalOverlay>)
        }
      </AnimatePresence>, document.body
    )
  
}

export default AuthRequiredModal