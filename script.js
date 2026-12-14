var inputs = document.querySelectorAll('input')
var studentInfo = document.querySelectorAll('#student-info td')
var studentAcademic = document.querySelectorAll('#student-academic td')
var form = document.querySelector('.hero')
var certificate = document.querySelector('.certificate')

var btnSave = document.getElementById('btn-save')
btnSave.addEventListener('click', createCertificate)
var percentage = document.getElementById('percentage')
var overallGrade = document.getElementById('overall-grade')
btnSave.addEventListener('click', overall)

function createCertificate() {

    var stdName = inputs[0].value
    var stdClass = inputs[1].value
    var stdRollNo = inputs[2].value
    var subMaths = inputs[3].value
    var subEnglish = inputs[4].value
    var subScience = inputs[5].value
    var subSocial = inputs[6].value
    var subMalayalam = inputs[7].value

    studentInfo[0].innerText = stdName
    studentInfo[1].innerText = stdClass
    studentInfo[2].innerText = stdRollNo
    studentAcademic[0].innerText = subMaths
    studentAcademic[2].innerText = subEnglish
    studentAcademic[4].innerText = subScience
    studentAcademic[6].innerText = subSocial
    studentAcademic[8].innerText = subMalayalam

    form.style.display = 'none'
    certificate.style.display = 'block'

    if (subMaths >= 90) {
        studentAcademic[1].innerText = 'A+'
    } else if (subMaths >= 80) {
        studentAcademic[1].innerText = 'A'
    } else if (subMaths >= 70) {
        studentAcademic[1].innerText = 'B+'
    } else if (subMaths >= 60) {
        studentAcademic[1].innerText = 'B'
    } else if (subMaths >= 50) {
        studentAcademic[1].innerText = 'C'
    } else if (subMaths >= 40) {
        studentAcademic[1].innerText = 'D'
    } else if (subMaths < 40) {
        studentAcademic[1].innerText = 'E'
        studentAcademic[1].style.color = 'red'
    }

    if (subEnglish >= 90) {
        studentAcademic[3].innerText = 'A+'
    } else if (subEnglish >= 80) {
        studentAcademic[3].innerText = 'A'
    } else if (subEnglish >= 70) {
        studentAcademic[3].innerText = 'B+'
    } else if (subEnglish >= 60) {
        studentAcademic[3].innerText = 'B'
    } else if (subEnglish >= 50) {
        studentAcademic[3].innerText = 'C'
    } else if (subEnglish >= 40) {
        studentAcademic[3].innerText = 'D'
    } else if (subEnglish < 40) {
        studentAcademic[3].innerText = 'E'
        studentAcademic[3].style.color = 'red'
    }

    if (subScience >= 90) {
        studentAcademic[5].innerText = 'A+'
    } else if (subScience >= 80) {
        studentAcademic[5].innerText = 'A'
    } else if (subScience >= 70) {
        studentAcademic[5].innerText = 'B+'
    } else if (subScience >= 60) {
        studentAcademic[5].innerText = 'B'
    } else if (subScience >= 50) {
        studentAcademic[5].innerText = 'C'
    } else if (subScience >= 40) {
        studentAcademic[5].innerText = 'D'
    } else if (subScience < 40) {
        studentAcademic[5].innerText = 'E'
        studentAcademic[5].style.color = 'red'
    }

    if (subSocial >= 90) {
        studentAcademic[7].innerText = 'A+'
    } else if (subSocial >= 80) {
        studentAcademic[7].innerText = 'A'
    } else if (subSocial >= 70) {
        studentAcademic[7].innerText = 'B+'
    } else if (subSocial >= 60) {
        studentAcademic[7].innerText = 'B'
    } else if (subSocial >= 50) {
        studentAcademic[7].innerText = 'C'
    } else if (subSocial >= 40) {
        studentAcademic[7].innerText = 'D'
    } else if (subSocial < 40) {
        studentAcademic[7].innerText = 'E'
        studentAcademic[7].style.color = 'red'
    }

    if (subMalayalam >= 90) {
        studentAcademic[9].innerText = 'A+'
    } else if (subMalayalam >= 80) {
        studentAcademic[9].innerText = 'A'
    } else if (subMalayalam >= 70) {
        studentAcademic[9].innerText = 'B+'
    } else if (subMalayalam >= 60) {
        studentAcademic[9].innerText = 'B'
    } else if (subMalayalam >= 50) {
        studentAcademic[9].innerText = 'C'
    } else if (subMalayalam >= 40) {
        studentAcademic[9].innerText = 'D'
    } else if (subMalayalam < 40) {
        studentAcademic[9].innerText = 'E'
        studentAcademic[9].style.color = 'red'
    }

}

function overall() {
    var subMaths = inputs[3].value
    var subEnglish = inputs[4].value
    var subScience = inputs[5].value
    var subSocial = inputs[6].value
    var subMalayalam = inputs[7].value

    var percentageCalculation = (parseInt(subMaths) + parseInt(subEnglish) + parseInt(subScience) + parseInt(subSocial) + parseInt(subMalayalam)) / 5
    percentage.innerText = percentageCalculation + '%'

    if (percentageCalculation >= 90) {
        overallGrade.innerText = 'A+'
    } else if (percentageCalculation >= 80) {
        overallGrade.innerText = 'A'
    } else if (percentageCalculation >= 70) {
        overallGrade.innerText = 'B+'
    } else if (percentageCalculation >= 60) {
        overallGrade.innerText = 'B'
    } else if (percentageCalculation >= 50) {
        overallGrade.innerText = 'C'
    } else if (percentageCalculation >= 40) {
        overallGrade.innerText = 'D'
    } else if (percentageCalculation < 40){
        overallGrade.innerText = 'Not Eligible'
        overallGrade.style.color = 'red'
    }
}


