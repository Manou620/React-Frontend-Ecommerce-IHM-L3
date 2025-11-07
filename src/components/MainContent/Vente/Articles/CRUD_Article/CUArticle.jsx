import { createPortal } from "react-dom"
import { StyledModalContent, StyledModalOverlay } from "../../../UserSpace/Common/Modals/StyledAuthRequiredModal"
import { useEffect, useState } from "react"
import { useFormik } from "formik";
import CUArticleStyled from "./CUArticleStyled.styled";
import { ArticleValidationSchema } from "../../../../../../util/schema/formValidation";
import axios from "axios";
import StyledCUProductForm from "../../CRUD/Produit/StyledCreateUpdateProductForm.styled";

function CUArticle({closeForm, variations, id_produit}) {
    
    const settingVariationConfigInitialValues = () => {
        let config = [];
        if(variations && variations.length > 0){
           variations.map((variation, index) => {
            config.push(variation.options[0].id_option);
            //setInitialArticleValues(prevState => ({...prevState, config_options : prevState.config_options.push(variation.options[0].id_option)}));
        }); 
        }
        console.log(config);
        return config;
    }

    //const StoredUserData = localStorage.getItem('userInfo');
    //const StoredDataObject = JSON.parse(StoredDataString).accessToken;
    console.log(variations);

    const [storedUserData, setStoredUserData] = useState(null);
    const [initialArticleValues, setInitialArticleValues] = useState({
        id_produit : id_produit, 
        couleur : "",
        article_image : null,
        prix_original : 0,
        prix_de_vente : 0,
        qte_importe : 0,
        qteDispo : 0,
        devise : "Ariary",
        config_options : settingVariationConfigInitialValues()
    });

    const formHandleSubmit = async (values, {setSubmitting}) => {
        const formData = append_formData(values);
        console.log(formData);
        if(storedUserData){
            try {
                const accesToken = JSON.parse(storedUserData).accessToken;
                const result = await axios.post(`http://localhost:5000/api/articles`, formData, {
                    headers : {
                        'Content-Type' : 'multipart/form-data',
                        'authorization' : `Bearer ${accesToken}`  
                    }
                })
                console.log(result)
            } catch(error) {
                console.log(error.response);
                if(error.response.status ===  403){
                    console.log("Delai de connexion expire");
                }
            }
        }else{
            console.log("auth required")
        }
    }

    //settingVariationConfigInitialValues();

    const formik = useFormik({
        initialValues : initialArticleValues,
        validationSchema : ArticleValidationSchema,
        onSubmit : formHandleSubmit
    })

    const setArticleImage = (e) => {
        formik.setFieldValue('article_image', e.target.files[0]);
        console.log(formik.values);
    }


    const append_formData = (values) => {
        const formData = new FormData();
        formData.append('id_produit', values.id_produit);
        formData.append('couleur', values.couleur);
        formData.append('article_image', values.article_image);
        formData.append('prix_original', values.prix_original);
        formData.append('prix_de_vente', values.prix_de_vente);
        formData.append('qteDispo', values.qteDispo);
        formData.append('devise', values.devise);
        formData.append('qte_importe', values.qte_importe);
        formData.append('config_options', values.config_options);

        return formData;
    }


    useEffect(() => {
        setStoredUserData(localStorage.getItem('userInfo'));
    }, [])

  return createPortal (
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

            <div className="" onClick={() => closeForm()}>X</div>
            <div className="">
                <StyledCUProductForm>
                    <div className="header">
                        <h3>Ajout de nouveau article</h3>
                    </div>
                    <div className="form-container">
                        <form onSubmit={formik.handleSubmit} autoComplete="off">
                            <div className="form-wrap">
                                <div className="form-group">
                                    <div className="input-group">
                                        <label htmlFor="couleur">Couleur</label>
                                        <input type="text" name="couleur" id="couleur" 
                                            className={`input-field ${formik.errors.couleur && formik.touched.couleur ? "input-error" : ""}`}
                                            value={formik.values.couleur}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {formik.errors.couleur && formik.touched.couleur ? (errorComponent(formik.errors.couleur)) : <>.</>}
                                    </div>    
                                    {/* <div className="input-group">
                                        <label htmlFor="prix_original">Prix de départ</label>
                                        <input type="text" name="prix_original" id="prix_original" 
                                            className={`input-field ${formik.errors.prix_original && formik.touched.prix_original ? "input-error" : ""}`}
                                            value={formik.values.prix_original}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {formik.errors.prix_original && formik.touched.prix_original ? (errorComponent(formik.errors.prix_original)) : (instructionComponent(" format : Nombre"))}
                                    </div>     */}
                                    <div className="input-group">
                                        <label htmlFor="prix_de_vente">Prix de vente </label>
                                        <input type="text" name="prix_de_vente" id="prix_de_vente" 
                                            className={`input-field ${formik.errors.prix_de_vente && formik.touched.prix_de_vente ? "input-error" : ""}`}
                                            value={formik.values.prix_de_vente}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {formik.errors.prix_de_vente && formik.touched.prix_de_vente ? (errorComponent(formik.errors.prix_de_vente)) : (instructionComponent("."))}
                                    </div>    
                                    <div className="input-group">
                                        <label htmlFor="qte_importe">Quantité</label>
                                        <input type="text" name="qte_importe" id="qte_importe" 
                                            className={`input-field ${formik.errors.qte_importe && formik.touched.qte_importe ? "input-error" : ""}`}
                                            value={formik.values.qte_importe}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {formik.errors.qte_importe && formik.touched.qte_importe ? (errorComponent(formik.errors.qte_importe)) : (instructionComponent("."))}
                                    </div>    
                                    {
                                        variations && variations.map( (variation, index )=> (
                                            <div className="input-group" key={variation.id_variation}>
                                                <label htmlFor={`variationId-${variation.id_variation}`}>{variation.nom_variation}</label>
                                                <select 
                                                        name={`config_options[${index}]`} id={`config_options[${index}]`}
                                                        //name={`variationId-${variation.id_variation}`} id={`variationId-${variation.id_variation}`}
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.config_options[index]}
                                                        //value={formik.values[`variationId-${variation.id_variation}`] || variation.options[0].id_option}
                                                >
                                                    {
                                                        variation.options.map((option, index) => (
                                                            <option value={option.id_option} key={index}>
                                                                {option.valeur_option}
                                                            </option>
                                                        ))
                                                    }
                                                </select>
                                            </div>
                                        ))
                                    }
                                </div>
                                <div className="form-group">
                                    <label htmlFor="article_image">Photo de l&apos;  article</label>   
                                    <input type="file" name="article_image" id="article_image" 
                                        onChange={(e) => setArticleImage(e)}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>
                                


                                {/* <div className="form-group">

                                

                                    <div className="input-group">
                                        <label htmlFor="id_produit">Categorie</label>
                                        <select name="id_produit" id="id_produit" 
                                            className={`input-field ${formik.errors.id_produit && formik.touched.id_produit ? "input-error" : ""}`}
                                            value={formik.values.id_produit}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            >
                                            {
                                                categories.map((category, index) => {
                                                    return(
                                                        <option key={index} value={category.ID_CATEGORIE}>{category.NOM_CATEGORIE}</option>
                                                    )
                                                })
                                            }
                                        </select>
                                        {formik.errors.id_categorie && formik.touched.id_categorie ? (errorComponent(formik.errors.id_categorie)) : instructionComponent("Choisissez une categorie")}
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="nom_produit">Nom du produit</label>
                                        <input type="text" name="nom_produit" id="nom_produit" 
                                            className={`input-field ${formik.errors.nom_produit && formik.touched.nom_produit ? "input-error" : ""}`}
                                            value={formik.values.nom_produit}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.nom_produit && formik.touched.nom_produit ? (errorComponent(formik.errors.nom_produit)) : instructionComponent("Donnez le nom du produit")}
                                    </div> 
                                    
                                </div> 
                                <div className="form-group">
                                    <label htmlFor="imageURL">Photo du produit</label>   
                                    <input type="file" name="imageURL" id="imageURL" 
                                        onChange={(e) => setImageValue(e)}
                                        onBlur={formik.handleBlur}
                                        />
                                </div> */}
                            </div>
                            <div className="button-container">
                                <button onClick={() => closeForm()} className="cancel" >Annuler</button>
                                <button type="button" className="reset" onClick={() => formik.resetForm()} >Réinitialiser</button>
                                <button type="submit" className="submit" disabled={formik.isSubmitting}>Enregistrer</button>
                            </div>
                        </form>
                    </div>
                </StyledCUProductForm>
            </div>

    </StyledModalContent>
    </StyledModalOverlay> , document.body
  )
}

const errorComponent = (errorMessage) => {
    return(
        <small className="error">
            {errorMessage}
        </small>
    )
}

const instructionComponent = (instruction) => {
    return (
        <small className="instructions">
            {instruction}
        </small>
    )
}

export default CUArticle