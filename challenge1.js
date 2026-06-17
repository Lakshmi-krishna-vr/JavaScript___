let ac_percent = Number(prompt("Enter the academic percentage :"));

let at_percent =Number(prompt("enter the attendence percentage :"));
let familyincome =Number(prompt("enter the family income :"));

let Eligible=true;
if (ac_percent<75){
    Eligible=false;
}
if (at_percent <85){
    Eligible=false;
}
if(familyincome>300000){
    Eligible=false;
}

console.log("Scholarship Eligibility system ");
console.log(`academic percent : ${ac_percent}%`);
console.log(`attendence_percentage : ${at_percent}`);
console.log(`familyincome : ₹${familyincome}`);

if(Eligible){
    console.log(`eligible for scholarship`);
}
else{
    console.log(`not eligible for scholarship`);
}