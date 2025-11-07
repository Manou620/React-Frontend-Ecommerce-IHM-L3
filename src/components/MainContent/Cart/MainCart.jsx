import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import CardItemClass from '../../../../util/Classes/CardItemClasse'

//components
import StyledPathShower from '../Common/PathShower.styled'
import CartItem from './Cart-items/CartItem.styled'
import StyledSummaryInfo from './Summary/StyledSummaryInfo.styled'
import ConfirmDelete from '../Common/Modals/ConfirmDeleteModal/ConfirmDelete'
import BasicNotification from '../Common/Notifications/BasicNotification/BasicNotification'
import SubmitCart from './SubmitCart/SubmitCart'

function MainCart({className}) {
    
    const connectedUser = JSON.parse(localStorage.getItem('userInfo')).user;

    const [cardItems, setCardItems] = useState([]);
    const [cartDetails, setCartDetails] = useState(null);
    const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);
    const [displaySubmitting, setDisplaySubmitting] = useState(false);
    const [displayCheckoutResult, setDisplayCheckoutResult] = useState(null);

    const handleCloseNotifModal = () => {
        setIsNotifModalOpen(false)
    }

    const handleCloseSubmitCard = () => {
        setDisplaySubmitting(false);
    }

    const handleCloseCheckoutNotifModal = () => {
        setDisplayCheckoutResult(null);
    }

    const handleCheckoutValidation = (code, message) => {
        handleCloseSubmitCard();
        setDisplayCheckoutResult({
            code : code,
            message : message,
            display : true
        });
        if(code === "Info"){
            emptyLocalSoratgeItem();
        }
    }

    const emptyLocalSoratgeItem = () => {
        if(cardItems && connectedUser){
            localStorage.removeItem('cart' + connectedUser.ID_UTILISATEUR);
            setCardItems([]);
        }
    }

    //const [connectedUser, setConnectedUser] = useState(null);
    //const [displayDeleteArticleModal, setDisplayDeleteArticleModal] = useState(false);
    //const [selectedItem, setSelectedItem] = useState(null);

    useEffect(()=>{
        //getConnectedUser();
        //console.log(connectedUser)
        buildItemsList();

    }, []);

    const buildItemsList = () => {
        if(connectedUser){
            const localSorageItems = localStorage.getItem('cart' + connectedUser.ID_UTILISATEUR)
            if(localSorageItems){
                const parsedData = JSON.parse(localSorageItems);
                const ItemsObjectsArray = parsedData.map(Item => {
                    return new CardItemClass(null, null, null, Item);
                })
                //console.log(first)
                //console.log(ItemsObjectsArray);
                setCardItems(ItemsObjectsArray);
                //console.log(cardItems)
            }
        }  
    }

    const updateLocalstorageItem = (index, updatedItem) => {
        // Update item in state
        const updatedData = [...cardItems];
        updatedData[index] = updatedItem;
        setCardItems(updatedData);
        // Update localStorage
        localStorage.setItem('cart' + connectedUser.ID_UTILISATEUR, JSON.stringify(updatedData));
        console.log(JSON.parse(localStorage.getItem('cart' + connectedUser.ID_UTILISATEUR)))
    }

    const removeLocalStorageItem = (indexToRemove) => {
        // Remove item from state
        const filteredData = cardItems.filter((item, index) => index !== indexToRemove);
        setCardItems(filteredData);
        // Update localStorage
        localStorage.setItem('cart' + connectedUser.ID_UTILISATEUR, JSON.stringify(filteredData));
        setIsNotifModalOpen(true);
    }

    const handleSubmitCart = () => {
         
    }

    // const getConnectedUser = () => {
    //     const userData = JSON.parse(localStorage.getItem('userInfo')).user;
    //     console.log(userData)
    //     setConnectedUser(userData.user);
    //     console.log(connectedUser)
    // }

    // const removeItemAdvertissement = (closeNotif, confirmDelete) => {
    //     return createPortal (
    //         <AnimatePresence>
    //             <StyledModalOverlay
    //                 onClick={closeNotif}
    //                 initial = {{opacity : 0}}
    //                 animate = {{opacity : 1}}
    //                 exit = {{opacity : 0}}
    //             >
    //             <StyledModalContent
    //                 initial = {{y : -50, opacity : 0}}
    //                 animate = {{y : 0, opacity : 1}}
    //                 exit = {{y : -50, opacity : 0}}
    //             >
    //                 <div className="">X</div>
    //                 <div className="Buttons">
    //                     <button>Supprimer</button>
    //                     <button onClick={closeNotif}>Annuler</button>
    //                 </div>
    //             </StyledModalContent>
    //             </StyledModalOverlay>
    //         </AnimatePresence>
    //     )
    // }
    // const handleCloseDeleteConfirmModal = () => {
    //     setDisplayDeleteArticleModal(false);
    // }

  return (
    <div className={className}>
        <StyledPathShower>
            <NavLink className={"links"} to={"/"}>Accueil</NavLink> &gt;
            <NavLink className={"links"} to={"/panier"}>Panier</NavLink>
        </StyledPathShower>

        <div className="main-cart-container">
            <div className="order-list">
                <div className="title">
                    <span className='title--'>Panier d&apos;achat</span>
                </div>

                <div className="cart-list">
                    {
                        cardItems && cardItems.length > 0 ? (
                            cardItems.map((item, index) => {
                                return ( <CartItem key={index} index={index} item={item} 
                                            updateLocalstorageItem={updateLocalstorageItem} 
                                            removeLocalStorageItem={removeLocalStorageItem}
                                           // displayConfirmDeleteModal={setDisplayDeleteArticleModal}
                                        ></CartItem>
                                        )
                            })
                        ): "Pas d'article dans le panier "
                    }
                </div>
                
            </div>
            <div className="order-summary">
                <span className="title--">Details du panier</span>
                <div className="order-summary-details">
                    <div className="infos">
                        <StyledSummaryInfo>
                            <span className='attribute'>Nombre de commande</span>
                            <span className='number-value'>3</span>
                        </StyledSummaryInfo>
                            <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Categories</span>
                            <span className='number-value'>2</span>
                        </StyledSummaryInfo>
                            <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Réduction</span>
                            <span className='number-value'>$ 45.00</span>
                        </StyledSummaryInfo>
                            <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Commande la plus chère</span>
                            <span className='text-value'>Air Jordan 4</span>
                        </StyledSummaryInfo>
                            <hr />
                        <StyledSummaryInfo>
                            <div className="t-container">
                                <span className='attribute'>Total</span>
                                <span className='number-value'>$ 160.00</span>
                            </div>
                            <div className="t-container">
                                <span className='attribute'>Quantité</span>
                                <span className='number-value'>5</span>
                            </div>
                        </StyledSummaryInfo>
                    </div>
                    
                    <div className="cart-action">
                        <button className='cancel' onClick={emptyLocalSoratgeItem}>Tout retirer</button>
                        <button className='submit' onClick={() => setDisplaySubmitting(true)} >Soumettre</button>
                    </div>

                    <hr />

                    <div className="options">
                        <NavLink className={"links"} to={"/vetements"}> &lt;&lt;--Continuer l&apos;achat</NavLink>
                        <NavLink className={"links"} to={"#"}> Vos achats--&gt;&gt;</NavLink>
                    </div>
                </div>
            </div>
        </div>

        {
            isNotifModalOpen && (
            <BasicNotification 
                message={"Article supprimé du panier"}
                code="Info"
                closeNotif={handleCloseNotifModal}></BasicNotification>
            )
        }

        {
            displaySubmitting && (
                <SubmitCart
                    close={handleCloseSubmitCard}
                    user={connectedUser}
                    cartItems={cardItems}
                    ConfirmCartValidated={handleCheckoutValidation}
                >

                </SubmitCart>
            )
        }

        {
            displayCheckoutResult && (
                <BasicNotification
                    message={displayCheckoutResult.message}
                    code={displayCheckoutResult.code}
                    closeNotif={handleCloseCheckoutNotifModal}
                >

                </BasicNotification>
            )
        }
            
    </div>
  )
}

export default MainCart