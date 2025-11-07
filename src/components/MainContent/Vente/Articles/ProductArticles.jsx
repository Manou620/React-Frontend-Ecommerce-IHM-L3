import { useEffect, useState } from "react"
import StyledProductArticles from "./StyledProductArticles.styled"
import { useParams } from "react-router-dom";
import axios from "axios";
import CUArticle from "./CRUD_Article/CUArticle";

function ProductArticles() {

    const {product_id} = useParams();
    
    const [isOpenCUArticle, setIsOpenCUArticle] = useState(false);

    const [articles, setArticles] = useState(null);
    const [getArticleParams, setGetArticleParams] = useState({
        order_by : 'ID_PRODUIT',
        limit : 15,
        //offset : 0,
        additional_parameter : 0,
        id_category : null
    });
    const [productVariationsAndOptions, setProductVariationsAndOptions] = useState(null);
    const [productInfo, setProductInfo] = useState(null);

    useEffect(() => {
        //getArticlesOfProduct();
        getProductInfo();
    }, []);

    const getArticlesOfProduct = async (offset = 0, id_category = getArticleParams.id_category, id_produit = product_id) => {
        try{
            const result = await axios.get("http://localhost:5000/api/articles/allProductArticles", {
                params : {
                    order_by : getArticleParams.order_by,
                    limit : getArticleParams.limit,
                    offset : offset,
                    additional_parameter : getArticleParams.additional_parameter,
                    id_category : id_category,
                    id_produit : id_produit
                }
            });
            console.log(result)
            console.log(result.data.data);
            if(result.data.success === 1) {
                const processedData = await processResponse(result.data.data)
                setArticles(processedData);
            }
            
        }catch(err){
            console.log(err);
        }
    }

    const processResponse = async (data) => {
        try {
            const processedArray = await Promise.all(
                data.map( async (element) => {
                    try {
                        const response = await axios.get("http://localhost:5000/api/articles/totalQteCommanded", {
                            params : {
                                id_article : element.ID_ARTICLE
                            }
                        })
                        
                        return formatProcessData(element, response.data.data[0].total_Commande);
                        
                    } catch (error) {
                        console.log(error);
                        return "Error";
                    }
                })
            )
            return processedArray;
        } catch (error) {
            console.log(error);
            return [];
        }
    }

    const formatProcessData = (element, qte_commande) => {
        const importation = parseInt (element.QUANTITE_IMPORTE);
        if(qte_commande){
            const qte = parseInt(qte_commande);
            if(importation >= qte){
                return { ...element, qteDispo : importation - qte }
            }else{
                return { ...element, qteDispo : "Erreur de donées" }
            }
        }else{
            return { ...element, qteDispo : importation}
        } 
    }

    const getProductInfo = async (offset = 0) => {
        try {
            const result = await axios.get("http://localhost:5000/api/produits", {
                params : {
                    id_produit : product_id,
                    limit : 1,
                    offset : offset,
                    order_by : getArticleParams.order_by
                }
            });
            console.log(result.data.data);
            if(result.data.data.produitList && result.data.data.produitList.length > 0){
                setProductInfo(result.data.data.produitList[0]);
                setGetArticleParams(prevState => ({...prevState, id_category : result.data.data.produitList[0].ID_CATEGORIE}))
                getProductVariations(result.data.data.produitList[0].ID_CATEGORIE);
                getArticlesOfProduct(0, result.data.data.produitList[0].ID_CATEGORIE, product_id);
            }
        } catch (error) {
            console.log(error);
        }
    }
    
    //atsoina am getProductInfo
    const getProductVariations = async (product_category_id) => {
        try {
            const result = await axios.get("http://localhost:5000/api/variations", {
                params : {
                    id_category : product_category_id,
                }
            });
            console.log(result.data.data);
            setProductVariationsAndOptions(result.data.data);
        } catch (error) {
            console.log(error)
        }
    }

    //Atao am article tsirairay
    const getQteDispoOfAnArticle = (id_article, Qte_importe) => {
        console.log("first")
            axios.get("http://localhost:5000/api/articles/totalQteCommanded", {
                params : {
                    id_article : id_article
                }
            }).then(res => {
                //console.log("Id Article : " + id_article)
                console.log(res.data.data[0].total_Commande);
                if(res.data.data[0].total_Commande && parseInt(Qte_importe) >= parseInt(res.data.data[0].total_Commande)){
                   console.log(parseInt(Qte_importe) - parseInt(res.data.data[0].total_Commande))
                    return parseInt(Qte_importe) - parseInt(res.data.data[0].total_Commande);
                }else{
                    console.log("Erreur de données")
                    return "Erreur de données"
                }
            }).catch(err => {
                console.log(err);
            })
            
            //return(result.data.data.total_Commande);

    }

    const dislayArticleImage = (article) => {
        if(article.ARTICLE_IMAGE){
            return `http://localhost:5000/images/article_image/` + article.ARTICLE_IMAGE;
        }else{
            return 'http://localhost:5000/images/product_image/' + productInfo.produiList[0].IMAGE
        }
    }
    
    // const getQteDispoOfAnArticle = async (id_article) => {
    //     console.log("first")
    //     try{
    //         const result = await axios.get("http://localhost:5000/api/articles/totalQteCommanded", {
    //             params : {
    //                 id_article : id_article
    //             }
    //         });
    //         console.log(result.data.data);
    //         //return(result.data.data.total_Commande);
    //     }catch(error){
    //         // console.log(error);
    //         // return "Indétérminé";
    //     }
    // }

    const handleCloseArticle = () => {
        setIsOpenCUArticle(false)
    }

    const hanldeOpenCUArticleForm = () => {

    }


  return (
    <StyledProductArticles>
        <div>
        <div className="header">
            Articles du produit
            <button onClick={() => setIsOpenCUArticle(true)} >Nouveau Article</button>
        </div>
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                    <td></td>
                    {
                        productVariationsAndOptions && (
                            productVariationsAndOptions.map((variation, index) => {
                                return (
                                    <td key={index}>{variation.nom_variation}</td>
                                )
                            })
                        )
                    }
                    <td>Prix original</td>
                    <td>Prix de Vente</td>
                    <td>Total</td>
                    <td>Disponible</td>
                    <td></td>
                    </tr>
                </thead>
                <tbody>
                    {/* {
                    articles && (
                        articles.map((article, index) => {
                        return(
                            <tr key={index}>
                                <td className="image-cell"><img src={`http://localhost:5000/images/product_image/` + article.ARTICLE_IMAGE} alt="" /></td>
                                {
                                    productVariationsAndOptions && (
                                        productVariationsAndOptions.map((variation, index) => {
                                            return(
                                                <td key={index}>{article[variation.nom_variation]}</td>
                                            )
                                        })
                                    )
                                }
                                <td>{article.PRIX_ORIGINAL}</td>
                                <td>{article.PRIX_DE_VENTE}</td>
                                <td>{article.QUANTITE_IMPORTE}</td>
                                <td>{getQteDispoOfAnArticle(article.ID_ARTICLE, article.QUANTITE_IMPORTE)}</td>
                                
                                </tr>
                            )
                        })
                    )
                    } */}
                    {
                    articles && (
                        articles.map((article, index) => {
                            return (
                                <tr key={index}>
                                    <td className="image-cell"><img src={dislayArticleImage(article)} alt="" /></td>
                                    {
                                        productVariationsAndOptions && (
                                            productVariationsAndOptions.map((variation, index) => {
                                                return(
                                                    <td key={index}>{article[variation.nom_variation]}</td>
                                                )
                                            })
                                        )
                                    }
                                    <td>{article.PRIX_ORIGINAL}</td>
                                    <td>{article.PRIX_DE_VENTE}</td>
                                    <td>{article.QUANTITE_IMPORTE}</td>
                                    <td>{article.qteDispo}</td>
                                </tr>
                            )
                        })
                    )
                    }
                </tbody>
            </table>
        </div>
      {
        isOpenCUArticle && (
            <CUArticle
                closeForm={handleCloseArticle}
                variations={productVariationsAndOptions}
                id_produit={product_id}
            ></CUArticle>
        )
      }
        </div>
    </StyledProductArticles>
    
  )
}

export default ProductArticles