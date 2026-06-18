let n=Number(prompt("Enter the number of entries :"));
names=[];
for(let i=0;i<n;i++){
    names.push(prompt("Enter the name" +(i+1)));
}
let srch=prompt("enter the name to srch :");
if(names.includes(srch)){
    console.log(srch +"found");
    console.log("index:",names.indexOf(srch));

}

else{
    console.log(srch + " not found.");
}