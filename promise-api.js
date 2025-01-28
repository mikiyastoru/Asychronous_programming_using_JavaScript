//creating settled promises
// const p=Promise.resolve({id:1});
// const p=Promise.reject(new Error('reason for rejection...'));//{id:1}
// p.catch(error => console.log(error));

//running promises in parallel

const p1=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log('Async operation 1...');
        resolve(1);
        // reject(new Error("because something failed."));
    },2000);
});
const p2=new Promise((resolve)=>{
    setTimeout(()=>{
        console.log('Async operation 2...');
        resolve(2);
    },2000);
});

Promise.race([p1,p2])
       .then(result=>console.log(result))
       .catch(err=> console.log('Error ',err.message));