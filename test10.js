// loop array
let dataarr=[
    111,
    "somjai",
    true,
    555,
    {name:"sombat",age:20},
    [111,222,333],
]

//เข้าถึงข้อมูลของ  array ใช้ index
console.log(dataArr[1])
console.log(dataArr[5][1])
console.log(dataArr[4].name)
console.log(dataArr[1])

//เข้าถึงข้อมูลทุกตัวใน Array
dataArr.array.forEach((item,index)=>{
    console.log(item)
    console.log(index)
})
console.log(".........")

dataArr.map((item, index)=>{
    console.log(item)
    console.log(index)
})
console.log('---------------------')
 
for(let item of dataArr){
    console.log(item)
}
console.log('---------------------')
 
for(let index in dataArr){
    console.log(index)
}