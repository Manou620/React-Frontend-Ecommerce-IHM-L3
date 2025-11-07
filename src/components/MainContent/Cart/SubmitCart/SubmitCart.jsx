import { AnimatePresence } from "framer-motion"
import { createPortal } from "react-dom"
import { StyledModalContent, StyledModalOverlay } from "../../UserSpace/Common/Modals/StyledAuthRequiredModal"
import { useEffect, useState } from "react"
import axios from "axios"
import SubmitCartStyled from "./SubmitCartStyled.styled"
import StyledCUProductForm from "../../Vente/CRUD/Produit/StyledCreateUpdateProductForm.styled"

function SubmitCart({close, cartItems, ConfirmCartValidated, user}) {
    const accessToken = JSON.parse(localStorage.getItem('userInfo')).accessToken;
    const [selectedAdress, setSelectedAdress] = useState(null);
    const [availableAdress, setAvailableAdress] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [availablePayment, setAvailablePayment] = useState(null);

    const getUserAdresses = () => {
        console.log(user)
        axios.get('http://localhost:5000/api/adresses', {
            params : {id_user : user.ID_UTILISATEUR}
        }).then( res => {
            console.log(res.data);
            if(res.data.data && res.data.data.length > 0) {
               setAvailableAdress(res.data.data) 
               //hialana azy mba tsy ho null par defaut stria tsa mety ovaina am onchange reh resultat raika rery no haza
               setSelectedAdress(res.data.data[0].ID_ADRESSE)
            }
        }).catch(err => {
            console.log(err)
        })
    }
    
    const getUserPayments = () => {
        console.log(user)
        axios.get('http://localhost:5000/api/payments', {
            params : {id_user : user.ID_UTILISATEUR}
        }).then( res => {
            console.log(res.data);
            if(res.data.data && res.data.data.length > 0) {
                setAvailablePayment(res.data.data) 
                setSelectedPayment(res.data.data[0].ID_METHODE_PAYMENT)
            }
        }).catch(err => {
            console.log(err)
        })
    }

    const handlePaymentSelection = (e) => {
        console.log(e);
        setSelectedPayment(e.target.value);
    }
    
    const handleAdressSelection = (e) => {
        console.log(e);
        setSelectedAdress(e.target.value);
    }

    const handleCartCheckout = () => {
        console.log(cartItems);
        if(cartItems.length > 0){
            axios.post('http://localhost:5000/api/commandes',
                {
                    cartItems : cartItems,
                    id_adresse : selectedAdress,
                    id_payment : selectedPayment
                },
                {
                    headers : {
                        'Content-Type': 'application/json',
                        'authorization' : `Bearer ${accessToken}`
                    }
                }
            ).then(res => {
                console.log(res);
                if(res.data.success === 1){
                    ConfirmCartValidated("Info", res.data.message);
                }else{
                    ConfirmCartValidated("Error", res.data.message);
                }
            }).catch(err=> {
                console.log(err)
                ConfirmCartValidated("Error", "Erreur Lors de la Validation du panier");
            })
        }
        
    }

    useEffect(() => {
        getUserAdresses();
        getUserPayments();
    }, []);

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
            <StyledCUProductForm>
                    <h3>Validation du panier</h3>

                    <div className="input-group">
                        <label htmlFor="id_methode_payment" className="">Methode de payment</label>
                        <select name="id_methode_payment" id="id_methode_payment" value={selectedPayment} onChange={handlePaymentSelection}>
                            {
                                (availablePayment !== null) && availablePayment.map((payment, index) => {
                                    return(
                                        <option key={index} value={payment.ID_METHODE_PAYMENT}>{payment.TYPE_COMPTE}, {payment.NUMERO_COMPTE}</option>
                                    )
                                })
                            }
                        </select>
                    </div>
                    <div className="input-group">
                        <label htmlFor="id_adresse" className="">Adresse de livraison</label>
                        <select name="id_adresse" id="id_adresse" value={selectedAdress} onChange={handleAdressSelection}>
                            {
                                (availableAdress !== null) && availableAdress.map((adress, index) => {
                                    return(
                                        <option key={index} value={adress.ID_ADRESSE}>{adress.VILLE}, {adress.LOT}</option>
                                    )
                                })
                            }
                        </select>
                    </div>
                    <div className="button-container">
                        <button className="submit" onClick={handleCartCheckout}>Valider</button>
                        <button className="cancel" onClick={close}>Annuler</button>
                    </div>
                    
            </StyledCUProductForm>
        </StyledModalContent>
        </StyledModalOverlay>
        
    </AnimatePresence> , document.body
    
  )
}

export default SubmitCart