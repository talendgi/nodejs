// import fs from 'fs';
import fs from 'fs/promises';


// // readfile() - callback
// fs.readFile('testing_example.txt','utf-8',(err,data)=>{
//     if (err) {
//         console.error('Error reading file ⛔:\n', err);
//     }
//     console.log('File content 🗃️:\n', data);
// })

// // readFileSync() - synchronous
// const data= fs.readFileSync('testing_example.txt','utf-8')
// console.log('File content 🗃️:\n', data);

// readFile() - promise
// fs.readFile('testing_example.txt','utf-8')
//     .then((data)=>console.log('File content 🗃️:\n', data))
//     .catch((error)=>console.error('Error reading file ⛔:\n', error)
//     );

// readFile() -async/await
const readfile=async()=>{
    try{
        const data=await fs.readFile('testing_example.txt','utf-8');
        console.log('File content 🗃️:\n', data);
    }
    catch(error){
        console.error('Error reading file ⛔:\n', error);
    }
}

// // writefile() -async/await
// const writefile=async()=>{
//     try{
//         const data=await fs.writeFile('testing_example.txt','Hello i\'m writing this file');
//         console.log('File written successfully 🗃️:\n', data);
//     }
//     catch(error){
//         console.error('Error writing file ⛔:\n', error);
//     }
// }

// appendfile() -async/await
const appendfile=async()=>{
    try{
        const data=await fs.appendFile('testing_example.txt','\n Hello i\'m appending this file');
        console.log('File appended successfully 🗃️:\n', data);
    }
    catch(error){
        console.error('Error appending file ⛔:\n', error);
    }
}

// writefile();
readfile();
appendfile();
