import React, { useEffect } from 'react'
import StyledAuthLayout from './Styled/StyledAuthLayout.styled'
import logo from '../../assets/icons/menu/scarf_52px.png'
import { NavLink, useNavigate } from 'react-router-dom';
import {useFormik} from 'formik'
import axios from 'axios';

import LoginImg from '../../assets/images/img/Mobile login-bro.svg'


function MainLogin({className}) {

    const navigate = useNavigate(); 

    const formik = useFormik({
        initialValues: {
            credential : "",
            mot_de_passe : ""
        },
        onSubmit: async (values) => {
            console.log(values);
            await handleLoginSubmit(values);
        }
    })
    
    // const handleInputChanges = () => {
        //     inputs.forEach((inp) => {
    //         inp.addEventListener("focus", () => {
    //             inp.classList.add("active");
    //         });
    //         inp.addEventListener("blur", () => {
    //             if(inp.value !== "")return
    //             inp.classList.remove("active");
    //         })
    //     })
    // }

    const handleLoginSubmit = async (values) => {
        try{
            const result = await axios.post("http://localhost:5000/api/users/login", values);
            console.log(result.data);
            setLocalStorage(result.data);
            navigate('/');
        }catch(err){
            console.log(err);
        }
    }

    const setLocalStorage = (data) => {
        localStorage.setItem('userInfo', JSON.stringify(data));
        console.log(localStorage.userInfo);
    }
    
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
        // handleInputChanges();
     }, [])

    // console.log(formik.values)

  return (
    <div className={className}>
        <StyledAuthLayout>
            <main>
                <div className="box">
                    <div className="inner-box">
                        <div className="forms-wrap">
                                <form onSubmit={formik.handleSubmit}  autoComplete='off' className='sing-in-form'>
                                    <div className="logo">
                                        <img src={logo} alt="E" />
                                        <h3>E-Wear</h3>
                                    </div>
                                    <div className="heading">
                                        <h2>Heureux de vous retrouver</h2>
                                        <h6>Pas encore de compte?</h6>
                                        {/* <a href="#" className='toggle'>S&apos;inscrire</a> */}
                                        <NavLink to={"/inscription"} className='toggle'>S&apos;inscrire</NavLink>
                                    </div>

                                    <div className="actual-form">
                                        <div className="input-wrap-login">
                                            <input type="text" id='credential' minLength={3} className='input-field' autoComplete='off' required  
                                                value={formik.values.credential}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                            />
                                            <label >E-mail ou Telephone</label>
                                        </div>
                                        <div className="input-wrap-login">
                                            <input type="password" id='mot_de_passe' minLength={3} className='input-field' autoComplete='off' required  
                                                value={formik.values.mot_de_passe}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                            />
                                            <label >Mot de passe</label>
                                        </div>
                                        <input type="submit" value="Se connecter" className='sing-btn'/>
                                    </div>
                                    
                                </form>
                            </div>
                        <div className="carousel">
                            <img src={LoginImg} alt="#Authentification" />
                        </div>
                    </div>
                </div>
            </main>
        </StyledAuthLayout>
    </div>
  )
}

export default MainLogin