const fs=require('fs')

// //create
// fs.writeFileSync('apple.txt',"this is apple")
// fs.writeFileSync('banana.txt',"this is banana")

// //delete file
// fs.unlinkSync("banana.txt")

// //read file
// const data= fs.readFileSync('apple.txt','utf-8')
// console.log(data)


// //upadte file data
// fs.appendFileSync('apple.txt' ,'this is good for health')


//input from terminal
console.log(process.argv);
const operation=process.argv[2]
if (operation =='write'){
    const name =process.argv[3]
    const  Content=process.argv[4]
    const fullName ='apple.txt'+name+".txt"

fs.writeFileSync(fullName,content){
}}
else if (operation =='read'){
    const name =process.argv[3]
    const fullName ='apple.txt'+name+".txt"
    let data = fs.readFileSync(fullName,"utf-8")
    console.log(data)
}