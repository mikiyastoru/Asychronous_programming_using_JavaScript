console.log('Before');

// Start the asynchronous process
getUser(1, getRepositories);

// Function to get repositories
function getRepositories(user) {
    getRepositoriesFromGithub(user.githubUsername, getCommit);
}

// Helper function to simulate fetching repositories from GitHub
function getRepositoriesFromGithub(username, callback) {
    setTimeout(() => {
        console.log(`Calling GitHub API for user: ${username}`);
        callback(['repo1', 'repo2', 'repo3']);
    }, 2000);
}

// Function to get commits from a repository
function getCommit(repos) {
    getCommits(repos[0], displayCommits);
}

// Function to display the commits
function displayCommits(commits) {
    console.log('Commits:', commits);
}

console.log('After');

// Simulating asynchronous operations
function getUser(id, callback) {
    setTimeout(() => {
        console.log('Reading a user from a database...');
        callback({ id: id, githubUsername: 'jossy' });
    }, 2000);
}

function getCommits(repo, callback) {
    setTimeout(() => {
        console.log(`Getting commits for repository: ${repo}`);
        callback(['commit1', 'commit2', 'commit3']);
    }, 2000);
}
