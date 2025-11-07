import { AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { StyledModalOverlay, StyledModalContent } from "../../../UserSpace/Common/Modals/StyledAuthRequiredModal";
import { useEffect, useState } from "react";
import StyledCUProductForm from "./StyledCreateUpdateProductForm.styled";
import { useFormik } from "formik";
import { ProductValidationSchema } from "../../../../../../util/schema/formValidation";
import axios from "axios";

function CreateUpdateProductForm({ isOpen, onClose, displayResult}) {
    const StoredDataString = localStorage.getItem('userInfo');
    const StoredDataObject = JSON.parse(StoredDataString).accessToken;

    const [categories, setCategories] = useState(null)

    const [initialProductValues, setInitialProductValues] = useState({
        nom_produit : "",
        description : "",
        a_propos : "",
        materiel : "",
        marque : "",
        entretient : "",
        id_categorie : "",
        product_image : null 
    });
    
    const formHandleSubmit = async (values, {setSubmitting}) => {
        const formData = append_formData(values);
        console.log(formData);
        try {
            const result = await axios.post('http://localhost:5000/api/produits', formData, {
              headers: {
                'Content-Type': 'multipart/form-data',
                'authorization' : `Bearer ${StoredDataObject}`
              }
            });
            // Handle successful submission
            console.log(result);
            if(result.data.success === 1){
                displayResult("Info", result.data.message);
            }else{
                displayResult("Error", result.data.message);
            }
          } catch (error) {
            // Handle error
            console.log(error); 
          }
    }

    
    
    const setImageValue = (e) => {
        formik.setFieldValue('product_image', e.target.files[0]);
        console.log(formik.values.product_image);
    };

    const formik = useFormik({
        initialValues: initialProductValues,
       // validationSchema : ProductValidationSchema,
        onSubmit : formHandleSubmit
    });
    
    useEffect (()=> {
        getGategoriesList();
    }, [])

    const getGategoriesList = async () => {
        try {
            const result = await axios.get("http://localhost:5000/api/categories");
            console.log(result.data.data);
            setCategories(result.data.data);
        } catch (error) {
            console.log(error)
        }
    }

    
    
    
    // const handleOpenArticleForm = () => {
        //     setOpenArticleForm(true);
        // }
        
        // const handleCloseArticleForm = () => {
            //     setOpenArticleForm(false);
            // }
            
            return createPortal (
                <AnimatePresence>
        
                <StyledModalOverlay
                initial = {{opacity : 0}}
                animate = {{opacity : 1}}
                exit = {{opacity : 0}}
                >
                <StyledModalContent className="MainContent"
                    initial = {{y : -50, opacity : 0}}
                    animate = {{y : 0, opacity : 1}}
                    exit = {{y : -50, opacity : 0}}
                >

                <StyledCUProductForm>
                    <div className="header">
                        <h3>Ajout de nouveau produit</h3>
                    </div>
                    <div className="form-container">
                        <form onSubmit={formik.handleSubmit} autoComplete="off">
                            <div className="form-wrap">
                                <div className="form-group">
                                    <div className="input-group">
                                        <label htmlFor="id_categorie">Categorie</label>
                                        <select name="id_categorie" id="id_categorie" 
                                            className={`input-field ${formik.errors.id_categorie && formik.touched.id_categorie ? "input-error" : ""}`}
                                            value={formik.values.id_categorie}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            >
                                                <option value=""></option>
                                            {
                                                categories && (
                                                    categories.map((category, index) => {
                                                        return(
                                                            <option key={index} value={category.ID_CATEGORIE}>{category.NOM_CATEGORIE}</option>
                                                        )
                                                    })
                                                )
                                                
                                            }
                                        </select>
                                        {formik.errors.id_categorie && formik.touched.id_categorie ? (errorComponent(formik.errors.id_categorie)) : instructionComponent(".")}
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="nom_produit">Nom du produit</label>
                                        <input type="text" name="nom_produit" id="nom_produit" 
                                            className={`input-field ${formik.errors.nom_produit && formik.touched.nom_produit ? "input-error" : ""}`}
                                            value={formik.values.nom_produit}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.nom_produit && formik.touched.nom_produit ? (errorComponent(formik.errors.nom_produit)) : instructionComponent(".")}
                                    </div> 
                                    <div className="input-group">
                                        <label htmlFor="marque">Marque</label>
                                        <input type="text" name="marque" id="marque" 
                                            className={`input-field ${formik.errors.marque && formik.touched.marque ? "input-error" : ""}`} 
                                            value={formik.values.marque}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.marque && formik.touched.marque ? (errorComponent(formik.errors.marque)) : instructionComponent(".")}
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="materiel">Materiel</label>
                                        <input type="text" name="materiel" id="materiel" 
                                            className={`input-field ${formik.errors.materiel && formik.touched.materiel ? "input-error" : ""}`} 
                                            value={formik.values.materiel}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.materiel && formik.touched.materiel ? (errorComponent(formik.errors.materiel)) : instructionComponent(".")}
                                    </div>
                                </div> 
                                <div className="form-group">
                                    <div className="input-group ">
                                        <label htmlFor="description">Description</label>
                                        <input type="text" name="description" id="description" 
                                            className={`input-field ${formik.errors.description && formik.touched.description ? "input-error" : ""}`} 
                                            value={formik.values.description}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.description && formik.touched.description ? (errorComponent(formik.errors.description)) : instructionComponent("Decrivez son apparence, formes")}
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="a_propos">A propos</label>
                                        <input type="text" name="a_propos" id="a_propos" 
                                            className={`input-field ${formik.errors.a_propos && formik.touched.a_propos ? "input-error" : ""}`}
                                            value={formik.values.a_propos}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.a_propos && formik.touched.a_propos ? (errorComponent(formik.errors.a_propos)) : instructionComponent("Autres informations, cas d'utilisation")}
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="entretient">Entretient</label>
                                        <input type="text" name="entretient" id="entretient" 
                                            className={`input-field ${formik.errors.entretient && formik.touched.entretient ? "input-error" : ""}`}
                                            value={formik.values.entretient}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                            />
                                        {formik.errors.entretient && formik.touched.entretient ? (errorComponent(formik.errors.entretient)) : instructionComponent("Instruction pour la preservation")}
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="imageURL">Photo du produit</label>   
                                    <input type="file" name="imageURL" id="imageURL" 
                                        onChange={(e) => setImageValue(e)}
                                        onBlur={formik.handleBlur}
                                        />
                                </div>
                            </div>
                            <div className="button-container">
                                <button type="button" className="cancel" onClick={onClose}>Annuler</button>
                                <button type="button" className="reset" onClick={() => formik.resetForm()} >Réinitialiser</button>
                                <button type="submit" className="submit" >Enregistrer</button>
                            </div>
                        </form>
                    </div>
                            
                </StyledCUProductForm>
                </StyledModalContent>
                </StyledModalOverlay>
       
    </AnimatePresence>, document.body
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

const append_formData = (values) => {
    const formData = new FormData();
    formData.append('nom_produit', values.nom_produit);
    formData.append('description', values.description);
    formData.append('a_propos', values.a_propos);
    formData.append('materiel', values.materiel);
    formData.append('marque', values.marque);
    formData.append('entretient', values.entretient);
    formData.append('id_categorie', values.id_categorie);
    formData.append('product_image', values.product_image);
    //formData.append('date_vente', )
    //console.log(formData);
    return formData;
}

// const createDate = () => {
//     const currentDate = new Date();
// }

export default CreateUpdateProductForm