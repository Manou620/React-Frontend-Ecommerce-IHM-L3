import { useEffect } from 'react'
import logo from '../../../assets/icons/menu/scarf_52px.png'
import { NavLink } from 'react-router-dom'
import StyledAuthLayout from '../Styled/StyledAuthLayout.styled'
import { useFormik } from 'formik'
import {InscriptionValidationSchema} from '../../../../util/schema/formValidation'
import axios from 'axios'
import SingUpImage from '../../../assets/images/img/Sign up-bro.svg'



function MainInscription({className}) {

    const formik = useFormik({
        initialValues: {
            nom_utilisateur : "",
            contact: "",
            mail : "",
            mot_de_passe : "",
            confirmer_mot_de_passe : ""
        },
        validationSchema : InscriptionValidationSchema,
        onSubmit: async (values) => {
            await handleSubmit(values);
        }
        
    })

    const handleSubmit = async (values) => {
        try{
            const result = await axios.post("http://localhost:5000/api/users/inscription", {
                data : values,
                situation : "inscription"
            });
            console.log(result);
        }catch(err){
            console.log(err);
        }
    }
    //console.log(formik.errors);

  useEffect(()=> {
    const inputs = document.querySelectorAll(".input-field");
    inputs.forEach((inp) => {
        inp.addEventListener("focus", () => {
            inp.classList.add("active");
        });
        inp.addEventListener("blur", () => {
            if(inp.value === ""){
                inp.classList.remove("active");
            }
        })
    })
  }, [])

//   console.log(formik.values);

  return (
    <div className={className}>
      <StyledAuthLayout>
        <main>
            <div className="box">
                      <div className="inner-box">
                          <div className="forms-wrap">
                                  <form onSubmit={formik.handleSubmit} autoComplete='off' className='sing-in-form'>
                                      <div className="logo">
                                          <img src={logo} alt="E" />
                                          <h3>E-Wear</h3>
                                      </div>
                                      <div className="heading">
                                          <h2>Inscrivez-vous</h2>
                                          <h6>Vous avez deja un compte?</h6>
                                          {/* <a href="#" className='toggle'>S&apos;inscrire</a> */}
                                          <NavLink to={"/login"} className='toggle'>Se connecter</NavLink>
                                      </div>

                                      <div className="actual-form">
                                          <div className="input-wrap">
                                              <input type="text" id='nom_utilisateur' minLength={4}  autoComplete='off' required 
                                                className={`input-field 
                                                    ${formik.errors.nom_utilisateur && formik.touched.nom_utilisateur ? "input-error" : ""}
                                                    ${formik.values.nom_utilisateur !== "" ? "active" : ""}`} 
                                                value={formik.values.nom_utilisateur}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                              />
                                              <label >Nom d&apos;utilisateur</label>
                                                {formik.errors.nom_utilisateur && formik.touched.nom_utilisateur ? errorDiv(formik.errors.nom_utilisateur) : instructionDiv("caractères speciaux interdits")}
                                          </div>
                                          <div className="input-wrap">
                                              <input type="email" id='mail' minLength={4} autoComplete='off' required
                                                className={`input-field ${formik.errors.mail && formik.touched.mail ? "input-error" : ""}
                                                    ${formik.values.mail !== "" ? "active" : ""}`}   
                                                value={formik.values.mail}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                              />
                                              <label >E-Mail</label>
                                                {formik.errors.mail && formik.touched.mail ? errorDiv(formik.errors.mail) : instructionDiv("exemple@exemple.exemple")}
                                          </div>
                                          <div className="input-wrap">
                                              <input type="text" id='contact' minLength={4} autoComplete='off' required 
                                                className={`input-field ${formik.errors.contact && formik.touched.contact  ? "input-error " : ""}
                                                    ${formik.values.contact !== "" ? "active" : ""}`}  
                                                value={formik.values.contact}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                              />
                                              <label >Telephone</label>
                                              {formik.errors.contact && formik.touched.contact ? errorDiv(formik.errors.contact) : ""}
                                          </div>
                                          <div className="input-wrap">
                                              <input type="password" id='mot_de_passe' minLength={4} autoComplete='off' required 
                                                className={`input-field ${formik.errors.mot_de_passe && formik.touched.mot_de_passe ? "input-error " : ""}
                                                    ${formik.values.mot_de_passe !== "" ? "active" : ""}`}  
                                                value={formik.values.mot_de_passe}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                            />
                                              <label >Mot de passe</label>
                                              {formik.errors.mot_de_passe && formik.touched.mot_de_passe ? errorDiv(formik.errors.mot_de_passe) : instructionDiv("minimum 6 caractères ")}
                                          </div>
                                          <div className="input-wrap">
                                              <input type="password" id='confirmer_mot_de_passe' minLength={4} autoComplete='off' required 
                                                className={`input-field ${formik.errors.confirmer_mot_de_passe && formik.touched.confirmer_mot_de_passe ? "input-error " : ""}
                                                    ${formik.values.confirmer_mot_de_passe !== "" ? "active" : ""}`} 
                                                value={formik.values.confirmer_mot_de_passe}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                              />
                                              <label >Confirmer mot de passe</label>
                                              {formik.errors.confirmer_mot_de_passe && formik.touched.confirmer_mot_de_passe ? errorDiv(formik.errors.confirmer_mot_de_passe) : instructionDiv("confirmer votre mot de passe")}
                                          </div>
                                          <input type="submit" value="S'inscrire" className='sing-btn'/>
                                      </div>
                                      
                                  </form>
                              </div>
                          <div className="carousel">
                                <img src={SingUpImage} alt="#Rejoignez-nous" />
                          </div>
                      </div>
            </div>
        </main>
        </StyledAuthLayout>
    </div>
  )
}

const errorDiv = (errorMessage) => {
    return (
        <div className="errors">
            {errorMessage}
        </div>
    )
}

const instructionDiv = (instruction) => {
    return (
        <div className="instructions">
            {instruction}
        </div>
    )
}

// const notifModal = (code ,message) => {
//     return(
//         <div className=""></div>
//     )
// }



export default MainInscription;