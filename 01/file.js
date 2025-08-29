const { error } = require('console');
const fs = require('fs');
const os = require('os');

console.log(os.cpus().length);

//Sync...
// fs.writeFileSync('./text.txt' , "Hey there");


//Async...
// fs.writeFile('./text2.txt' , 'Hello World Async', (err) => {error});

// const result = fs.readFileSync('./notes.txt', 'utf-8')
// console.log(result);

// fs.readFile('./notes.txt', 'utf-8', (error, result) =>{
//     if(error){
//         console.log("Error");
//     }
//     else{
//         console.log(result);
//     }
// });

// fs.appendFileSync('./notes.txt', new Date().getDate().toLocaleString())

// console.log(fs.statSync('./notes.txt'))