import * as yup from 'yup';

const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;

const InscriptionValidationSchema = yup.object().shape({
    nom_utilisateur : yup.string("le nom doit etre une chaine de caractere")
        .required("Le nom est requis"),
    contact: yup.number("le numero de telephome doit etre un nombre")
        .required("Le contact est requis"),
    mail : yup.string().email("entrez un email valide")
        .required("L'e-mail est requis"),
    mot_de_passe : yup.string()
        .min(6, "le mot de passe doit avoir au mois 6 caracteres")
        .matches(passwordRules, {
            message : "doit contenir 1 majuscul, 1 miniscule, 1 nombre"
        }).required("Le mot de passe est requis"),
    confirmer_mot_de_passe : yup.string()
        .oneOf([
            yup.ref('mot_de_passe'),
            null
        ], "mot de pase non-confirmé")
        .required("Confirmez votre mot de passe")
});

const  ProductValidationSchema = yup.object().shape({
    nom_produit : yup.string("le nom  doit etre une chaine de caractere")
        .required("le nom est requis"),
    description : yup.string()
        .required("La description est requise")
        .max(100, "100 caractères maximum"),
    materiel : yup.string()
        .required("Veuillez preciser le materiel")
        .max(200, "200 caractères maximum"),
    a_propos : yup.string()
        .max(250, "250 caractères maximum"),
    marque : yup.string()
        .max(30, "200 caractères maximum")
        .required("Requis, preciser pour fabrication artisanale"),
    entretien : yup.string()
        .required("Donnez un consigne d'entretient")
        .max(250, "250 caractères maximum"),
    id_categorie : yup.number("La categorie doit-etre un nombre")
        .required("Veuillez choisir une categorie")
});

const ArticleValidationSchema = yup.object().shape({
    //id_produit : yup.number("Nombre requis").required("Veuillez preciser le produit"),
    couleur : yup.string()
        .required("Veuillez preciser la couleur")
        .max(50, "50 caractères maximum"),
    prix_original : yup.number("Nombre requis")
        .moreThan(0, "Le prix doit-etre plus de 0")
        .required("Veuillez preciser le prix"),
    prix_de_vente : yup.number("Nombre requis")
        .moreThan(0, "Le prix doit-etre plus de 0")
        .required("Veuillez preciser le prix"),
    qte_importe : yup.number("Nombre requis")
        .moreThan(0, "La quantité doit-etre plus de 0")
        .required("Veuillez preciser le quantité"),
    // qteDispo : yup.number("Nombre requis"),
    // devise : yup.string()
})

export {
    InscriptionValidationSchema,
    ProductValidationSchema,
    ArticleValidationSchema
};