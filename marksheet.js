
let score = Number( prompt("enter value"));
let grade;

if (score > 100 || score < 0) {
    console.log("wrong input");
}
else if (score >= 90 && score <= 100) {
    grade = "A";
}
else if (score >= 70 && score <= 89) {
    grade = "B";
}
else if (score >= 50 && score <= 69) {
    grade = "C"
}
else if (score >= 30 && score <= 49) {
    grade = "D"
}
else {
    grade = "F"
}
if (grade !== undefined){
    console.log(grade);
}
