//LABORATORY ACTIVITY NO.3
//BSCS 2B.
//Student Id:2024-20210

function GradeCalculator(Base){
    let score=Base *10 +5;

   if(score>100){
        return "Invalid Score";
    }
    else if(score>89){
        return 'A';
    }
    else if(score>79){
        return 'B';
    }
    else if(score>69){
        return 'C';
    }
    else if(score>59){
        return 'D';
    }
    else{
        return 'F';
    }

}

function StarPattern(Base){
    Base+=2;
    for (let i = 1; i <= Base; i++) {
        let spaces = ' '.repeat(Base - i);
        let stars = '*'.repeat(2 * i - 1);
        console.log(spaces + stars);
    }

}

function PrimeNumberChecker(Base){
    if(Base<=1){
        return false;
    }
    else if(Base===2){
        return true;
    }
    else if(Base%2===0){
        return false;
    }
}

function MultiplicationTable(Base){
    for (let i = 1; i <= 10; i++) {
        console.log(`${Base} x ${i} = ${Base * i}`);
    }
}


let Base=0;
console.log("Grade Calculator");
console.log("The grade is: "+GradeCalculator(Base));

console.log("\n\nStar Pattern");
StarPattern(Base);

console.log("\n\nPrime Number Checker");
console.log("Is prime: "+PrimeNumberChecker(Base));

console.log("\n\nMultiplication Table");
MultiplicationTable(Base);