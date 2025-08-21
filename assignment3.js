/* ## 3. Grade Average Calculator

A teacher needs to calculate the average score for a student.

- Store five exam scores in a suitable data structure.
- Calculate the average score.
- Print a message showing if the student passed (average ≥ 60) or failed.
 */

const examScores = [
    { name: 'Jovan', score: 77 },  //here we declare examScores array as an array of objects containing the name of the students and their scores
    { name: 'Ivana', score: 90 },
    { name: 'Mihajlo', score: 47 },
    { name: 'Ljubica', score: 59 },
    { name: 'Milos', score: 0 }
];

function averageScore() {
    scoresArray = examScores.map((score) => score.score)                // this function will map the scores from the examScores to a new array, then add all elements with simple addition, calculate the average, then pring the average
    averageScoreNumber = scoresArray.reduce((a, b) => a + b)
    averageScoreNumber = averageScoreNumber / examScores.length
    console.log(`Average score for this test is ${averageScoreNumber}.`)
};

function printScoreEvaluations() {
    for (i = 0; i < examScores.length; i++) {
        if (examScores[i].score >= 60) {
            console.log(`${examScores[i].name} has passed with the grade ${examScores[i].score}.`)
        }
        else console.log(`${examScores[i].name} has failed with the grade ${examScores[i].score}.`)
    }
};

averageScore();
printScoreEvaluations();