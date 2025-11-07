import { createPortal } from "react-dom"
import { StyledModalContent, StyledClearModalOverlay, StyledClearModalContent } from "../../../UserSpace/Common/Modals/StyledAuthRequiredModal"
import { AnimatePresence } from "framer-motion"
import StyledBasicNotification from "./StyledBasicNotification.styled"
import { useEffect } from "react"
import InfoIcon from '../../../../../assets/icons/menu/info_48px.png'
import SuccessIcon from '../../../../../assets/icons/menu/ok_60px.png'
import WarningIcon from '../../../../../assets/icons/menu/error_100px.png'

function BasicNotification({message, code, closeNotif}) {

    useEffect(()=>{
        console.log("Notif Modal");
    }, []); 

    const newLocal = <div className="title-content"></div>
  return createPortal (
    <AnimatePresence>
        <StyledClearModalOverlay onClick={closeNotif}
            initial = {{opacity : 0}}
            animate = {{opacity : 1}}
            exit = {{opacity : 0}}
        >
        <StyledClearModalContent
            initial = {{y : -50, opacity : 0}}
            animate = {{y : 0, opacity : 1}}
            exit = {{y : -50, opacity : 0}} 
        >
        
        <StyledBasicNotification>
            {
                (code === "Success") && (
                    <div className={`container ${code}`}>
                        <div className="content-message">
                            <img src={SuccessIcon} alt="" />
                            <div className="message">
                                {message}
                            </div>
                            <button className="close" onClick={closeNotif}>X</button>
                        </div>
                        
                    </div>
                )
            }
            {
                (code === "Info") && (
                    <div className={`container ${code}`}>
                        <div className="content-message">
                            <img src={InfoIcon} alt="Info" />
                            <div className="message">
                                {message}
                            </div>
                                <button className="close" onClick={closeNotif}>X</button>
                        </div>
                        
                    </div>
                )
            }
            {
                (code === "Error") && (
                    <div className={`container ${code}`}>
                        <div className="content-message">
                            <img src={WarningIcon} alt="Erreur" />
                            <div className="message">
                                {message}
                            </div>
                                <button className="close" onClick={closeNotif}>X</button>
                        </div>
                        
                    </div>
                )
            }
            
        </StyledBasicNotification>

        </StyledClearModalContent>
        </StyledClearModalOverlay>
    </AnimatePresence>, document.body
  )
}

export default BasicNotification