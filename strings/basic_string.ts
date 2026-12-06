let name: string = "Rohini";
let city: string = 'Mumbai';
let message: string = `Hello World`;

console.log(name);
console.log(city);

let len_name=name.length;
console.log(len_name);

console.log(name.toUpperCase());
console.log(name);

console.log(name.toLowerCase());
console.log(name.at(3));


console.log(name.indexOf('i'));
console.log(name.lastIndexOf('i'));

console.log(name.includes('in'));


const str_name=name.slice(-4)
console.log(str_name);


console.log(name.substring(-4));
let name_replace=name.replace('i','I');
console.log(name_replace);

console.log(city.toLowerCase().replaceAll('m','MM'));

let reverseName='';
for(let i=name.length-1;i>=0;i--){
reverseName+=name[i] 
}
 console.log(reverseName);

 let str = "automation";
 let count=0;
 for(let i of str)
 {
  if('aieou'.includes(i.toLowerCase())){
    count++;
  }
  
 }
 console.log(`count of vowels['aieou'] in ${str} string is: ${count} `);
 
let str1 = "madam";
let rev = "";

for(let i=str1.length-1;i>=0;i--)
{
  rev+=str1[i];
}
if(rev===str1)
{
  console.log(`${str1} is palindrome`);
}
else{
    console.log(`${str1} is not palindrome`);
}

let seen:string='';
let duplicate:string='';
for(let i of str){
  if(!seen.includes(i)){
seen+=i
  }
  else if(!duplicate.includes(i))
  {
    duplicate+=i
    
  }
}

console.log(`Unique element in ${str} is: ${seen}`);
console.log(`Duplicate element in ${str} is: ${duplicate}`);


let countFreq:Record<string,number>={};
for(let i of str){
  countFreq[i]=(countFreq[i] || 0)+1;
}

for(let i in countFreq){
  console.log(i, countFreq[i]);
  
}

export {};