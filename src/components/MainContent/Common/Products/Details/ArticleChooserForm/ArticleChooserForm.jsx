import { useEffect, useState } from "react"
import { StyledModalOverlay, StyledModalContent } from "../../../../UserSpace/Common/Modals/StyledAuthRequiredModal"
import StyledProductChooser from "./StyledArticleChooserForm.styled"
import { AnimatePresence } from "framer-motion"
import { createPortal } from "react-dom"
import axios from "axios"
import extractVariationName from "../../../../../../../util/VariationsHelper"
import chooseIcon from '../../../../../../assets/icons/menu/select_48px.png'
import closeBtn from '../../../../../../assets/icons/menu/close_window_32px.png'

function ArticleChooserForm({onClose, product, variations, selectAnArticle}) {

const [productArticles, setProductArticles] = useState(null);

const getAllArticleOfTheProduct = async () => {
    try {
        axios.get('http://localhost:5000/api/articles/allProductArticles', {
        params : {
          id_category : product.ID_CATEGORIE,
          id_produit : product.ID_PRODUIT
        }
      }).then(res=>{
        console.log(res.data.data);
        setProductArticles(res.data.data);
        console.log(productArticles);
      });
      
    } catch (error) {
        console.log(error);
    }
}

const handleSelectedArticle = (article) => {
    let selectedArticle = article;
    selectedArticle.nom_produit = product.NOM_PRODUIT ;
    selectedArticle.marque = product.MARQUE ;
    selectedArticle.variations = extractVariationName(variations);
    selectedArticle.variations.forEach(variation => {
        console.log(variation)
        selectedArticle[variation] = article[variation];
        console.log(selectedArticle[variation])
    });
    selectAnArticle(selectedArticle);
    console.log(selectedArticle);
    onClose(false);
}

useEffect(()=>{
    getAllArticleOfTheProduct();
    //console.log(productArticles);
}, [])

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
            <StyledProductChooser>
                <div className="header">
                    <span>Choisissez votre arricle</span>
                    <button className="close-btn" onClick={() => onClose(false)}>
                        <img src={closeBtn} alt="X" />
                    </button>
                </div>
                <div className="modal-body">
                    <div className="title-group">
                        {
                            product && (
                                <div className="list-announcer">Lise des articles disponibles pour le produit : <strong>{product.NOM_PRODUIT}</strong> </div>
                            )
                        }
                    </div>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <td></td>
                                    <td>Couleur</td>
                                    <td>Prix de vente (Ar)</td>
                                    {
                                        variations && (
                                            variations.map((variation, index) => {
                                                return(
                                                    <td key={index}>{variation.nom_variation}</td>
                                                )
                                            })
                                        )
                                        
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    productArticles && (
                                        //console.log("ato")
                                        productArticles.map((article,index) => {
                                            return(
                                                <tr key={index}>
                                                    <td className="image-cell"><img className="article-image" src={`http://localhost:5000/images/article_image/${article.ARTICLE_IMAGE}`} alt="" /></td>
                                                    <td>{article.COULEUR}</td>
                                                    <td>{article.PRIX_DE_VENTE}</td>
                                                    {
                                                        variations.map((variation, index) => {
                                                            return(
                                                                //BRACKET NOTATION
                                                                <td key={index}>{article[variation.nom_variation]}</td>
                                                            )
                                                        })
                                                    }
                                                    <td>
                                                        <button className="choose-btn" onClick={() => handleSelectedArticle(article)}>
                                                            <img src={chooseIcon} alt="Choisir" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                            
                                        })
                                        //typeof(productArticles)
                                        //console.log(productArticles)
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </StyledProductChooser>

        </StyledModalContent>
        </StyledModalOverlay>
    </AnimatePresence> , document.body
  )
}

export default ArticleChooserForm