import React, { useEffect, useState } from 'react'
import StyledCartProductDetails from '../Cart-product-details/StyledCartProductDetails.styled'
import CardItemClass from '../../../../../util/Classes/CardItemClasse';
import ConfirmDelete from '../../Common/Modals/ConfirmDeleteModal/ConfirmDelete';
// import BasicNotification from '../../Common/Notifications/BasicNotification/BasicNotification';
// import { createPortal } from 'react-dom';
// import { AnimatePresence } from 'framer-motion';
// import { StyledModalContent, StyledModalOverlay } from '../../UserSpace/Common/Modals/StyledAuthRequiredModal';



function CartItem({className, index ,item, updateLocalstorageItem, removeLocalStorageItem}) {

    const [currentItem, setCurrentItem] = useState(new CardItemClass(null, null, null, item));
    const [commandedQuantity, setCommandedQuantity] = useState(item.quantite_commande);
    const [displayDeleteArticleModal, setDisplayDeleteArticleModal] = useState(false);
    //currentItem.getNumberOfCommand();

    const handleCloseDeleteConfirmModal = () => {
        setDisplayDeleteArticleModal(false);
    }

    
    
    const confirmRemoveLocalStorageItem = (index) => {
        removeLocalStorageItem(index);
    //     setIsNotifModalOpen(true)
    //     console.log("bhbjkbbjkbkjbjkb")
    //     console.log(isNotifModalOpen);
    }

    const reduceQteCmd = async () => {
        let lastQte = item.quantite_commande;
        //console.log()
        if(lastQte - 1 > 0){
            try {
                console.log("reduce");
                // setCurrentItem(prevState => ({ ...prevState, quantite_commande: prevState.quantite_commande--}));
                const result = await item.setQteCmd(lastQte - 1);
                if(result.code == "success"){
                    setCommandedQuantity(lastQte - 1 );
                    updateLocalstorageItem(index, item);
                }
                //item.setQteCmd(currentItem.quantite_commande);
            } catch (error) {
                console.log(error);
            }
        }

        console.log(item);
        //console.log(currentItem.quantite_commande);
    }
    
    const  incrementQteCmd = async () => {
        let lastQte = item.quantite_commande;
        // let lastQte = currentItem.quantite_commande;
        console.log(lastQte);
        try { 
            //setCurrentItem(prevState => ({ ...prevState, quantite_commande: lastQte++ }));
            const result = await item.setQteCmd(lastQte + 1);
            if(result.code == "success"){
                setCommandedQuantity(lastQte + 1)
                updateLocalstorageItem(index, item);
                //updatena ny ary am localstorage sy am parent
            }else{
                console.log(result.message);
                //Miaffiche popup
            }
            // console.log(result);
            item.getNumberOfCommand();
        } catch (error) {
            console.log(error);
        }
        
        //console.log(currentItem.quantite_commande);
        console.log(item);
    }
    
    // const setQteCmd = (e) => {
    //     if(e.target.value === ''){
    //         setCurrentItem(prevState => ({ ...prevState, quantite_commande: 0 }))
    //     }else{
    //         setCurrentItem(prevState => ({ ...prevState, quantite_commande: e.target.value }))
    //     }
    //     item.setQteCmd(currentItem.quantite_commande);
    //     console.log(currentItem.quantite_commande);
    // }
    const  setQteCmd = async (e) => {
        if(e.target.value === ''){
            //setCurrentItem(prevState => ({ ...prevState, quantite_commande: 0 }))
            item.setQteCmd(0);
            setCommandedQuantity(0);
            updateLocalstorageItem(index, item);
        }else{
            //setCurrentItem(prevState => ({ ...prevState, quantite_commande: e.target.value }))
            const result = await item.setQteCmd(e.target.value);
            if(result.code == "success"){
                //updatena ny ary am localstorage sy am parent
                setCommandedQuantity(e.target.value);
                updateLocalstorageItem(index, item);
            }else{
                console.log(result.message);
            }
        }
        console.log(item.quantite_commande);
    }

    

    // const returnArticleImage = () => {
    //     console.log(currentItem)
    //     currentItem.getNumberOfCommand();
    //     console.log(index)
    //     if(currentItem.article_image){
    //         return 'http://localhost:5000/images/product_image/' + currentItem.article_image
    //     }else if (currentItem.product_image) {
    //         return 'http://localhost:5000/images/product_image/' + currentItem.product_image
    //     }else{
    //         return undefined
    //     }
    // }
    const returnArticleImage = (item) => {
        //console.log(item)
        //item.getNumberOfCommand();
        //console.log(index)
        if(item.article_image){
            return 'http://localhost:5000/images/product_image/' + item.article_image
        }else if (item.product_image) {
            return 'http://localhost:5000/images/product_image/' + item.product_image
        }else{
            return undefined
        }
    }

    useEffect(()=> {
        //console.log("rendered")
    }, []);

  return (
    <div className={className}>
        <StyledCartProductDetails>
            <img src={returnArticleImage(item)} alt="pas d'iamge"/>
            <div className="product-details">
                <span className='nom-produit'>{item.nom_produit}</span>
                <span className='marque'>{item.marque}</span>
                <div className="variations">
                {
                    item.variations.map((variation, index) => {
                        //console.log(variation)
                        return(
                            //BRACKET NOTATION
                            <span key={index}>{variation} : {item[variation]}</span>
                        )
                    })
                }
                </div>
            </div>
        </StyledCartProductDetails>
        <div className="quantite">
            <span className='infos'>Quantité</span>
            <div className="qte-value">
                <button onClick={reduceQteCmd}>-</button>
                <input type="text" value={commandedQuantity} onChange={(e) => setQteCmd(e)}/>
                <button onClick={incrementQteCmd}>+</button>
            </div>
        </div>
        <div className="prix-unitaire">
            <span className='infos'>Prix Unitaire</span>
            <div className="price-shower">
                <span className="original price">$ {item.prix_original}</span>
                <span className='promo-price'>$ {item.prix_unitaire}</span>
            </div>
        </div>
        <div className="total-unit">
            <span className='infos'>
                Total
            </span>
            <span>$ {item.prix_unitaire * item.quantite_commande}</span>
        </div>
        <div className="action">
            <button onClick={() => setDisplayDeleteArticleModal(true)}>delete</button>
        </div>
        {
            displayDeleteArticleModal && (
                <ConfirmDelete
                    close={handleCloseDeleteConfirmModal}
                    confirm={confirmRemoveLocalStorageItem}
                    item={item}
                    index={index}
                >
                </ConfirmDelete>
            )
        }

        
    </div>


  )
}



export default CartItem