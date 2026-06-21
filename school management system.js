// PROPERTIES OF STUDENTS

let students =[
    {
        id:1,
        name:'RAPHAEL',
        department:'Computer Science',
        age: 21,
        scores:[51,62,73]
    },
    {
        id:2,
        name:'JAEL',
        department:'Cyber Security',
        age: 20,
        scores:[55,69,70]
    },
    {
        id:3,
        name:'JACEL',
        department:'Software Engineering',
        age: 22,
        scores:[59,62,77]
    },
    {
        id:4,
        name:'IVORY',
        department:'Information System',
        age: 23,
        scores:[50,41,44]
    },
    {
        id:5,
        name:'JAMAL',
        department:'computer science',
        age: 19,
        scores:[59,61,70]
    },
];

//TASK 1 DISPLAY ALL STUDENTS PROFILE

console.log(" ALL STUDENTS")

for( let student of students){
    console.log(`ID= ${student.id},NAME= ${student.name},DEPARTMENT= ${student.department}`);
};

//TASK 2 CALCULATE AVERAGE SCORE FOR EACH STUDENT

console.log( " AVERAGE SCORE ")

for (let student of students){
     let  sum = 0;
    
     for (let score of student.scores){
        sum += score;
    }

    let average = sum /student.scores.length;

    console.log(`${student.name} - Average score:${average.toFixed(2)}`);
};

// TASK 2 CHECK IF A STUDENTS PASSES OR FAIL

console.log("   PASS OR FAIL  ")

for (let student of students){
     let  sum = 0;
    
     for (let score of student.scores){
        sum += score;
    }

    let average = sum /student.scores.length;

    if (average >= 50) {
        console.log(`${student.name}     PASS`);
    } else {
        console.log(`${student.name}     FAIL`);
    }
};

// TASK 4 FIND THE BEST STUDENT

let beststudent =students[0];
let highestAverage = 0;

for( let student of students){
     let sum  = 0;

     for (let score of student.scores) {
        sum += score;
    }

     let average = sum / student.scores.length;

     if (average > highestAverage){
    highestAverage=average;
    beststudent =student;
     }

};


console.log ('   BEST STUDENT OF THE YEAR    ');
console.log(` NAME: ${ beststudent.name}`);
console.log(`AVERAGE : ${highestAverage.toFixed(2)}`);

