let n=Number(prompt("enter the number of names :"));
let names=[]
for (let i = 0; i < n; i++) {
    names.push(prompt(`Enter name ${i + 1}:`));

}

let uppercn=names.flatMap(function(name){
    return name.toUpperCase();
});

let lowercasenames=names.map(function(name){
    return name.toLowerCase();

});

console.log("Uppercase Names:", uppercn);
console.log("Lowercase Names:", lowercasenames);