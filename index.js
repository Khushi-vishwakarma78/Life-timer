let isDOBOpen = false;
let dateOfBirth;
const settingCogEl = document.getElementById("settingIcon");
const settingContentEl = document.getElementById("settingContent");
const initialTextEl = document.getElementById("initialText");
const afterDOBBtnTxtEl = document.getElementById("afterDOBBtnTxt");
const dobButtonEl = document.getElementById("dobButton");
const dobinputEl = document.getElementById("dobinput");

const yearEl = document.getElementById("Years");
const monthEl = document.getElementById("Months");
const dayEl = document.getElementById("Days");
const hourEl = document.getElementById("Hours");
const minuteEl = document.getElementById("Minutes");
const secondEl = document.getElementById("Seconds");

const  makeTwoDigitNumber = (number) =>{

    return number > 9 ? number :`0${number}`;
};
const toggleDateOfBirthSelector = ()  => {
    if(isDOBOpen){
        settingContentEl.classList.add("hide");
    }else{
        settingContentEl.classList.remove("hide");
    }
 isDOBOpen = !isDOBOpen;

 console.log("Toggle",isDOBOpen);
};


const updateAge = () => {
    const currentDate = new Date();
    const dateDiff = currentDate - dateOfBirth;
    const Years = Math.floor(dateDiff/(1000*60 * 60 * 24 * 365));
    const Months = Math.floor((dateDiff/(1000*60 * 60 * 24 * 365))%12);
    const Days = Math.floor(dateDiff / (1000 * 60* 60* 24)) % 30;
    const Hours = Math.floor(dateDiff / (1000 * 60 *60)) %24;
    const Minutes = Math.floor(dateDiff /( 1000 * 60 )) % 60;
    const  Seconds = Math.floor(dateDiff /1000) % 60;
    
       yearEl.innerHTML =  makeTwoDigitNumber (Years);
    monthEl.innerHTML = makeTwoDigitNumber(Months);
    dayEl.innerHTML =  makeTwoDigitNumber(Days);
    hourEl.innerHTML = makeTwoDigitNumber(Hours);
    minuteEl.innerHTML = makeTwoDigitNumber(Minutes);
    secondEl.innerHTML = makeTwoDigitNumber(Seconds);

     };
const setDOBHandler = () => {
    const dateString = dobinputEl.value;

    dateOfBirth = dateString ?  new Date(dateString) : null;



if(dateOfBirth){

    initialTextEl.classList.add("hide");
    afterDOBBtnTxtEl.classList.remove("hide");
    setInterval(()=> updateAge(), 1000);
}else{
    afterDOBBtnTxtEl.classList.add("hide");
    initialTextEl.classList.remove("hide");
    }
};
 setDOBHandler();
settingCogEl.addEventListener("click", toggleDateOfBirthSelector);
dobButtonEl.addEventListener("click", setDOBHandler);
