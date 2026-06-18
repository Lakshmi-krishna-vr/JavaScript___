
let n=Number(prompt("enter how many subject"));
let m1=Number(prompt("enter the number :"));
let m2=Number(prompt("enter the number2 :"));


function calctotal(a,b){
    sum=a+b;
    return sum

}

function calcavg(n){
    avg=calctotal(m1,m2)/n;
    return avg;
}

function calcgrade(){
    avg=calcavg();
    if(avg>=90){
        return 'A';

    }
    else if(avg>=80){
        return "B";}
    else if(avg>=70){
        return "C";
    
    }
    else if (avg>=60){
        return "D"
    }
    else{
        return "F";
    }
    
    }
    
let totl= calctotal(m1,m2);
let grade=calcavg(n);
let average=calcavg(n);
console.log("avg =",average);
console.log("totalsum=",totl);
console.log("grade =",grade);
