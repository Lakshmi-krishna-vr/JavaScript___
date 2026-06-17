let age= Number(prompt("enter the age of the person :"));
let msal= Number(prompt("enter the monthly salary :"));
let loan=Number(prompt("enter the existing loan :"));


let Eligible=true;
let a=1;
let m=1;
let l=1;
if (age<21){
    Eligible=false;
    a=0;
}
if (msal <25000){
    Eligible=false;
    m=0;
}
if(loan>500000){
    Eligible=false;
    l=0;
}

console.log("laon Eligibility system ");
console.log(`age : ${age}%`);
console.log(`msal : ${msal}`);
console.log(`loan : ₹${loan}`);

if(Eligible){
    console.log(`eligible for scholarship`);
}
else{
    console.log(`not eligible for scholarship`);
    if(a==0){
        console.log(`age is the less than 21`)

    }
    if(m==0){
        console.log(`salary less than 21000`);

    }
    if(l==0){
        console.log(`family income is less`);
    }
}