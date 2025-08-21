/* ## 9. Simple Web Feedback Collector

Collect feedback from website users.

- Store feedback entries with username, rating (1-5), and comment.
- Add four feedback entries.
- Calculate and print the average rating.
- Print all comments with rating 4 or higher.
 */

let feedbackArray = [];

function addFeedback(username, rating, comment) {
    username = String(username || '').trim().toLowerCase();
    rating = Number(rating || undefined);
    comment = String(comment || '').trim();

    if (username === '' || username === undefined) {
        console.log('Please enter a valid username.')
    }

    else if (rating < 1 || rating > 5 || rating === undefined) {
        console.log('Please enter a rating between 1 and 5.')
    }

    else if (comment === '' || comment === undefined) {
        console.log('Please enter a comment.')
    }

    else {
        feedbackArray.push({ name: username, rating: rating, comment: comment })
    }
};

addFeedback('jovan', 5, 'i like it very much');
addFeedback('milan', 4, 'its ok');
addFeedback('jelena', 1, 'i hate it');
addFeedback('igor', 3, 'its ok');

function printAverageRating() {
    let ratingsArray = feedbackArray.map(rat => rat.rating);
    let averageRating = ratingsArray.reduce((a, b) => a + b) / ratingsArray.length
    console.log(`The average rating is: ${averageRating}.`)
};

printAverageRating();

function printAllPositiveComments() {
    let positiveRatingsArray = feedbackArray.filter(rat => rat.rating >= 4)
    let positiveCommentsArray = positiveRatingsArray.map(com => com.comment);
    console.log(`Positive comments: ${positiveCommentsArray.join(' ,')}`);
};

printAllPositiveComments();