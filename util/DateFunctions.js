const dateConverter = (sqlDate) => {

    try {
        const {year, month, day} = dateSpliter(sqlDate);
        return dateStringBuilder(year, month, day);
    } catch (error) {
        console.log(error)
        return "indefini"
    }

    
} 

const dateSpliter = (sqlDate) => {
    try {
        var splitedDate = new Date(sqlDate)
        // var splitedDate = new Date(sqlDate).toISOString().split('T')[0];
        const year = splitedDate.getFullYear();
        let month = splitedDate.getMonth() + 1;
        if(month < 10) { month = '0' + month }
        let day = splitedDate.getDate();
        if(day < 10) { month = '0' + day }

        return {year, month, day}

    } catch (error) {
        console.log(error);
        return undefined
    }
}

const dateStringBuilder = (year, month , day) => {
    try {
        return `${day} ${monthBuilder(month)} ${year}`;
    } catch (error) {
        console.log(error)
        return `indefini`
    }

}

const monthBuilder = (month) => {
    switch (month) {
        case '01':
            return "Janvier";

        case '02':
            return "Fevrier"

        case '03':
            return "Mars"

        case '04':
            return "Avril"

        case '05':
            return "Mai"
            
        case '06':
            return "Juin"
            
        case '07':
            return "Juillet"
    
        case '08':
            return "Aout"
    
        case '09':
            return "Septembre"
    
        case '10':
            return "Octobre"
    
        case '11':
            return "Novembre"
    
        case '12':
            return "Decembre"
    
        default:
            return undefined
    }
}

export default dateConverter;