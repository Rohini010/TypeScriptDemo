const arr:number[]=[1,2,4,5,9,3,4,5,6,7]
// for(let i=0;i<arr.length;i++){
//   console.log(arr[i]);
const arr=[1,2,3,4,5,10]
for(let i=0;i<arr.length;i++){
  console.log(arr[i]);
  
// }

// let i:number=0
// while(i<arr.length){
//   console.log(`using while loop: ${arr[i]}`);
//   i++;
// }


let count:number=0;
do{

  console.log("entering with index",count);
  
  if(arr[count]==3){
  console.log(`matched: ${arr[count]}`);
  break;
  }
  count++;
  console.log("checking index",count);
    break;
}while(count<arr.length)



// let a=10;
// for(const i of arr)
//   console.log(i);

