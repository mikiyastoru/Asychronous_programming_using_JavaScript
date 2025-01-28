
// //call back
console.log('Before');

// // Start the asynchronous process
// getUser(1, getRepositories);

// // Function to get repositories
// function getRepositories(user) {
//     getRepositoriesFromGithub(user.githubUsername, getCommit);
// }

//Promise-based approcah
// getUser(1)
//  .then(user => getRepositoriesFromGithub(user.githubUsername))
//  .then(repos => getCommits(repos[0]))
//  .then(commits => console.log('Commits',commits))
//  .catch(err=> console.error('Error:',err.message));//handle errors

 //Async and wait
 async function displayCommits(){ 
    try{
        const user =await getUser(1);
        const repos =await getRepositoriesFromGithub(user.githubUsername);
        const commit=await getCommits(repos[0]);
    }
    catch(err){
     console.log('Error', err.message);
    }
   
 }
 displayCommits();
//  console.log(commits);


// Helper function to simulate fetching repositories from GitHub
function getRepositoriesFromGithub(username) {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            console.log(`Calling GitHub API for user: ${username}`);
            // resolve(['repo1', 'repo2', 'repo3']);
            reject(new Error('Could not get the repos'));
        }, 2000);
    });  
}

// Function to get commits from a repository
// function getCommit(repos) {
//     getCommits(repos[0], displayCommits);
// }

// Function to display the commits
// function displayCommits(commits) {
//     console.log('Commits:', commits);
// }






console.log('After');

// Simulating asynchronous operations
function getUser(id) {
    return new Promise((resolve, reject)=>{
        //kick of come async work
        setTimeout(() => {
            console.log('Reading a user from a database...');
            resolve({ id: id, githubUsername: 'jossy' });
        }, 2000);
    });
    
}

function getCommits(repo) {
    return new Promise((resolve, reject)=>{
       
    setTimeout(() => {
        console.log(`Getting commits for repository: ${repo}`);
        resolve(['commit1', 'commit2', 'commit3']);
    }, 2000);
    })
}














// //asychronous programming
// console.log('Before');
// getUser(1,getRepositories);
// //   console.log('User',user);
  
//   //get repositore
//   function getRepositories(user){
//     getRepositories(user.githubUsername,getCommit);


// }
// function getCommit(repos){
//     getCommits(repo, displayCommit);
// }


// function displayCommits(commits){
//     console.log(repos);
// }


// //synchronous

// // console.log('Before');
// // const user=getUser(1);
// // const repos=getRepositories(user.githubUsername);
// // const commits=getCommits(repos[0]);
// // console.log(user);
// //schedule
// console.log('After');

// //pattern to deal with asyachronous programming

// //callbacks
// //Promises
// //Async/awit
// function getUser(id,callback){
//     setTimeout(()=>{
//         console.log('reading a user from a database...');
//         callback({id:id,githubUsername:'jossy'});

        
//     },2000);
// }


// function getRepositories(username,callback){
//     // getCommits()
//     setTimeout(()=>{
//         console.log('calling GIthub API');
//         callback(['repo1','repo2','repo3']);
//     },2000);

// }