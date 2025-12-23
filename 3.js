// Write a function  that merges two objects into a new object using the spread operator
const patient = {
    PatientName : "Sara",
    TokenNumber : 20
}

const disease = {
    DiseaseName : "Fever",
    DoctorName : "Dhas"
}

const hospital = {...patient,...disease}
console.log(hospital)