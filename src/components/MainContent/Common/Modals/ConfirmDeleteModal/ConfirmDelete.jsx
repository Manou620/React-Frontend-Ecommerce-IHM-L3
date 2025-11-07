import { createPortal } from "react-dom"
import ConfirmDeleteModalStyled from "./CofirmDeleteStyled.styled"
import { AnimatePresence } from "framer-motion"
import { StyledModalContent, StyledModalOverlay } from "../../../UserSpace/Common/Modals/StyledAuthRequiredModal"

function ConfirmDelete({close, confirm, item, index}) {

const handleDelete = () => {
    confirm(index);
    close();
}

  return createPortal (
    <AnimatePresence>
        <StyledModalOverlay
            initial = {{opacity : 0}}
            animate = {{opacity : 1}}
            exit = {{opacity : 0}}
        >
        <StyledModalContent
            initial = {{y : -50, opacity : 0}}
            animate = {{y : 0, opacity : 1}}
            exit = {{y : -50, opacity : 0}}
        >
            <ConfirmDeleteModalStyled>
                    <div className="">
                        <p>Voulez-vous vraiment supprimer cet article : {item.nom_produit} du panier</p>
                        <button onClick={close}>X</button>
                    </div>
                    <div className="">
                        <button onClick={handleDelete}>Confirmer</button>
                        <button onClick={close}>Annuler</button>
                    </div>
                
            </ConfirmDeleteModalStyled>
        </StyledModalContent>
        </StyledModalOverlay>
        
    </AnimatePresence>, document.body

    // <div className="0">
    //     cbhb
    // </div>

    
  )
}

export default ConfirmDelete