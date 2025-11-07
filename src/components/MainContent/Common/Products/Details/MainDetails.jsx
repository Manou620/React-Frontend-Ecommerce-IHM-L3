import React, { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import extraImg from '../../../../../assets/images/FB_IMG_16279288839869854.jpg'
import mainImg from '../../../../../assets/images/FB_IMG_16319062175795659.jpg'
import axios from 'axios';
import ArticleChooserForm from './ArticleChooserForm/ArticleChooserForm';
import CardItemClass from '../../../../../../util/Classes/CardItemClasse';
//components
import StyledPathShower from '../../PathShower.styled'
import StyledDetailsBlock from './StyledDetailsBlock.styled'; 
import AuthRequiredModal from '../../../UserSpace/Common/Modals/AuthRequiredModal';
import BasicNotification from '../../Notifications/BasicNotification/BasicNotification';
// import { createPortal } from 'react-dom';
// import { AnimatePresence } from 'framer-motion';
// import { StyledModalContent, StyledModalOverlay } from '../../../UserSpace/Common/Modals/StyledAuthRequiredModal';

//icon
import AddShoppingCartIcon from '../../../../../assets/icons/menu/add_shopping_cart_64px.png'

function MainDetails({className}) {

  let connectedUser = null;

  try {
    connectedUser = JSON.parse(localStorage.getItem('userInfo')).user;
  } catch (error) {
    console.log(error);
  }

  const {product_id, category_id} = useParams();

  const [isOpenArticleChooser, setIsOpenArticleChooser] = useState(false)
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [product, setProduct] = useState(null);
  const [variations, setVariations] = useState(null);
  const [displayAuthRequired, setDisplayAuthrequired] = useState(false);
  const [cart, setCart] = useState([]);
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);
  //const [selectedArticleAlreadyExists, setSelectedArticleAlreadyExists] = useState(false);

  const openArticleChooser = () => {
    setIsOpenArticleChooser(true);
  }


  const handleCloseAuthRequiredModal = () => {
    setDisplayAuthrequired(false);
  }
  const handleCloseNotifModal = () => {
    setIsNotifModalOpen(false);
  }

  const getProductInfo = async () => {
    try{
      const result = await axios.get('http://localhost:5000/api/produits', {
        params : {
          order_by : 'ID_PRODUIT',
          limit : 1,
          offset : 0,
          additional_parameter : 1,
          id_produit : product_id
        }
      });
      console.log(result.data.data.produitList[0]);
      setProduct(result.data.data.produitList[0])

      //getProductVariationsAndOptions(result.data.data.produitList[0].ID_CATEGORIE);

    }catch (err) {
      console.log(err);
    }
  }

  const getProductVariationsAndOptions = async (id_category) => {
    try{
      const result = await axios.get('http://localhost:5000/api/variations', {
        params : { id_category : id_category}
      });
      console.log(result.data.data);
      setVariations(result.data.data)
    }catch (err) {
      console.log(err);
    }
  }

  const ajouterAuPanier = () => {
    if(connectedUser){
      // const updatedCart = [...cart, selectedArticle];
      // setCart(updatedCart);
      // localStorage.setItem('cart' + connectedUser.ID_UTILISATEUR, JSON.stringify(updatedCart));
      getTotalQteCommandedOfAnArticle();
      //setIsNotifModalOpen(true);
    }else{
      console.log("first")
      setDisplayAuthrequired(true);
    } 
  }

  const getTotalQteCommandedOfAnArticle = async () => {
    try{
      const result = await axios.get(`http://localhost:5000/api/articles/totalQteCommanded` , 
      {
        query : {id_article : selectedArticle.ID_ARTICLE}
      })
      console.log(result.data.data[0].total_Commande);

      if(result.data.data[0].total_Commande === null || result.data.data[0].total_Commande < selectedArticle.QUANTITE_IMPORTE){
        const cardItem = new CardItemClass(selectedArticle, connectedUser.ID_UTILISATEUR, product.IMAGE);

        //Paecourevana ny items am cart eto de jerena reh efa ao le article
        let itemsExists = cart.some(item => {
          if(item.id_article == cardItem.id_article){
            item.quantite_commande++;
            //setSelectedArticleAlreadyExists(true);
            return true;
          }
          return false;
        })

        let updatedCart = cart;
        if(!itemsExists){
          updatedCart = [...cart, cardItem];
          console.log(updatedCart);
          setCart(updatedCart);
        }

        
        
        
        
        localStorage.setItem('cart' + connectedUser.ID_UTILISATEUR, JSON.stringify(updatedCart));
        console.log(localStorage.getItem('cart' + connectedUser.ID_UTILISATEUR))
        setIsNotifModalOpen({
          code : "Success",
          message : "Article Ajouté au panier",
          display : true
        });
      }else{
        setIsNotifModalOpen({
          code : "Error",
          message : "Cet article n'est plus disponible",
          display : true
        });
      }

    }catch(err){
      console.log(err)
    }
    // axios.get(`http://localhost:5000/api/articles/totalQteCommanded` , 
    //   {
    //     query : {id_article : selectedArticle.ID_ARTICLE}
    //   }).then((res)=>{
    //     console.log(res.data.data[0].total_Commande)
    //     if(res.data.data[0].total_Commande === null || res.data.data[0].total_Commande < selectedArticle.QUANTITE_IMPORTE){
    //       const cardItem = new CardItemClass(selectedArticle, connectedUser.ID_UTILISATEUR);
    //       const updatedCart = [...cart, cardItem];
    //       setCart(updatedCart);
    //       localStorage.setItem('cart' + connectedUser.ID_UTILISATEUR, JSON.stringify(updatedCart));
    //       console.log(localStorage.getItem('cart' + connectedUser.ID_UTILISATEUR))
    //       setIsNotifModalOpen(true);
    //     }
    //   }).catch(err => {
    //     console.log(err);
    //   })
  }

  const isUserPermitedToAddToCart = () => {
    console.log("check auth");
    if(connectedUser.ID_UTILISATEUR == product.ID_UTILISATEUR){
      console.log("userNotPermitted");
      return false
    }else{
      console.log("user Permitted");
      return true;
    }
  }

  const chekcIfItemsAlreadyInCard = () => {
    let itemAlreadyExist = false
    const itemcards = cart;
    itemcards.forEach(item => {
      if(item.id_article === selectedArticle.ID_ARTICLE){
        //setSelectedArticleAlreadyExists(true);
        itemAlreadyExist = true;
      }
    });
    return itemAlreadyExist;
  }



  // const configFunction = async () => {
  //   await getProductInfo();
  //   await getProductVariationsAndOptions();
  // }

  useEffect( ()=>{
    getProductInfo();
    getProductVariationsAndOptions(category_id);
    const storedCart = JSON.parse(localStorage.getItem('cart' + connectedUser.ID_UTILISATEUR)) || [];
    setCart(storedCart);
  }, [])

  return (
    <div className={className}>
      <StyledPathShower>
        <NavLink to ={"/"} className="links">Acceuil</NavLink> &gt;
        <NavLink to ={"/vetements"} className="links">Vetements</NavLink> &gt;
        <NavLink to ={`/details/${product_id}`} className="links">Details De Produit</NavLink>
      </StyledPathShower>

      <div className="page-title">
        <h3>Détails de produit</h3>
      </div>

      <div className="prodetails">
        <div className="single-pro-image">
          {
            product ? (
              <img className="main-img" src={`http://localhost:5000/images/product_image/${product.IMAGE}`} alt="Image" />
            ) : <img className="main-img" src={mainImg} ></img>
          }
        </div>
          <div className="pro-actions">
            {
              product ? (
                <div className="base-info">
                  <h6>{product.NOM_CATEGORIE}</h6>
                  <h5>{product.MARQUE}</h5>
                  <h4>{product.NOM_PRODUIT}</h4>
                  <button className='article-chooser-btn' onClick={() => setIsOpenArticleChooser(true)}>Selectionnez un article</button>
                </div>
              ) : (
                <>

                </>
              )
            }
            
            {
              selectedArticle && (
                <div className="selectedConfig">
                  <span className='announce'>Article Selectionnée :</span>
                  
                  <table>
                    <thead>
                      <tr>
                        {
                        variations && (
                          variations.map((variation, index) => {
                            return(
                              <td key={index}> {variation.nom_variation} </td>
                            )
                          })
                        )
                      }
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {
                          
                            variations.map((variation, index) => {
                              return(
                                <td key={index}> {selectedArticle[variation.nom_variation]} </td>
                              )
                            })
                          
                        }
                      </tr>
                    </tbody>
                  </table>
                </div>
              )
            }

{
              selectedArticle && (
                <div className="cart-action">
                  <span className='price'><h2>Ar {selectedArticle.PRIX_DE_VENTE}</h2></span>
                  {
                    isUserPermitedToAddToCart() ?  (
                      <button className='addCart-btn' onClick={ajouterAuPanier} >
                        <img src={AddShoppingCartIcon} alt="Ajouter au panier" />
                      </button>
                    ) : <span className='warning'>! Vous ne pouvez pas achter votre propre produit</span>
                  }
                  {
                    (isUserPermitedToAddToCart() && chekcIfItemsAlreadyInCard()) ?  (
                      <span className='similiarity-info' > Article similaire deja ajouté au panier </span>
                    ) : <></>
                  }
                </div>
                
              )
            }
            
            </div>
          
          <div className="pro-main-details">
            {
              product && (
                <>
                  <p><strong>Déscription : </strong> {product.DESCRIPTION_PRODUIT}</p>
                  <p><strong>Matériel : </strong> {product.MATERIEL}</p>
                  <p><strong>A propos : </strong> {product.A_PROPOS}</p>
                  <p><strong>Consigne : </strong> {product.CONSIGNE_ENTRETIENT}</p>
                </>
              )
            }
          </div>
      </div>

      {
        isOpenArticleChooser && (
          <ArticleChooserForm onClose={setIsOpenArticleChooser} product={product} variations={variations} selectAnArticle={setSelectedArticle}> </ArticleChooserForm>
        )
      }

      {
        displayAuthRequired && (
          <AuthRequiredModal isOpen={displayAuthRequired} onClose={handleCloseAuthRequiredModal}>
            Vous devez vous authentifier avant d'entammer une achat
          </AuthRequiredModal>
        )
      }

      {
        isNotifModalOpen && (
          <BasicNotification 
            message={isNotifModalOpen.message}
            code={isNotifModalOpen.code}
            closeNotif={handleCloseNotifModal}></BasicNotification>
        )
      }

    </div>
  )
}

// const AuthRequiredModal = ({setDisplayAuthrequired}) => {
//   const navigate = useNavigate()

//   const goToLogin = () => {
//     setDisplayAuthrequired(false);
//     navigate('/login');
//   }

//   return createPortal(
//     <AnimatePresence>
//       <StyledModalOverlay
//         initial = {{opacity : 0}}
//         animate = {{opacity : 1}}
//         exit = {{opacity : 0}}
//       >
//       <StyledModalContent
//         initial = {{y : -50, opacity : 0}}
//         animate = {{y : 0, opacity : 1}}
//         exit = {{y : -50, opacity : 0}}
//       >

//         <div className="">
//           <div className="">
//             Vous devez d'abord vous authentifié avant d'effectuer un achat
//           </div>
//           <div className="buttons">
//             <button onClick={() => goToLogin}>S'authentifier</button>
//             <button onClick={() => setDisplayAuthrequired(false)}>Rester deconnecté</button>
//           </div>
          
//         </div>

//       </StyledModalContent>

//       </StyledModalOverlay>
//     </AnimatePresence>, document.body
//   )
// }


export default MainDetails