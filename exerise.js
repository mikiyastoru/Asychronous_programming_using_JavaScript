// // Main logic
// getCustomer(1, (customer) => {
//     console.log('Customer:', customer);
//     if (customer.isGold) {
//         getTopMovies((movies) => {
//             console.log('Top movies:', movies);
//             sendEmail(customer.email, movies, () => {
//                 console.log('Email sent...');
//             });
//         });
//     }
// });

// // Simulate retrieving a customer from a database
// function getCustomer(id, callback) {
//     setTimeout(() => {
//         callback({ id: 1, name: "Yosef Mulugeta", isGold: true, email: "yosef@example.com" });
//     }, 2000);
// }

// // Simulate retrieving top movies
// function getTopMovies(callback) {
//     setTimeout(() => {
//         callback(['Movie1', 'Movie2', 'Movie3']);
//     }, 2000);
// }

// // Simulate sending an email
// function sendEmail(email, movies, callback) {
//     setTimeout(() => {
//         console.log(`Sending email to ${email} with movies: ${movies.join(', ')}`);
//         callback();
//     }, 2000);
// }

// Main logic using async/await
async function processCustomer() {
    try {
        const customer = await getCustomer(1);
        console.log('Customer:', customer);

        if (customer.isGold) {
