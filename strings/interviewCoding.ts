let input='Hello123@@12$';
let countAlphabet:number=0;
let countNumber:number=0
let countSpChar:number=0
for(let i of input)
{
  if(/^[a-zA-Z]+$/.test(i))
  {
    countAlphabet++;

  }
  else if(/^[0-9]+$/.test(i)){
    countNumber++;
  }
  else if(/[^a-zA-Z0-9]/.test(i)){
countSpChar++;
  }
}
console.log(countAlphabet);
console.log(countNumber);
console.log(countSpChar);

let char = '5';

if (/^[0-9]$/.test(char)) {
    console.log("It is a digit");
} else {
    console.log("Not a digit");
}

//Count digits in a string
let countDigit=0;
let str='	abc123test45';

for(let i of str)
{
  if(/^[0-9]$/.test(i))
{
  countDigit++;
}
}
console.log(countDigit);
//Count spaces in a string
let str_input='	Hello World Test';
let countSpace=0;
for(let i of str_input)
{
  if(/\s/.test(i))
  {
    countSpace++;
  }
}
console.log(countSpace);
	// Remove spaces from a string
const str_Space=str_input.trim().replaceAll(' ','');
console.log(str_Space);

// 	Find the first character of a string
for(let i=0;i<input.length;i++)
{
 console.log(input.charAt(0));
 break;
  
}
for(let i=0;i<input.length;i++)
{
 
    console.log(input.charAt(input.length-1));
    break;  
}

//Convert the first letter to uppercase
let teststr='abxHello'
 let replaceTestStr=''
console.log(teststr);

 replaceTestStr=    teststr[0].toUpperCase()+teststr.slice(1)
 
console.log(replaceTestStr);
let nonrepeat="swiss"
let objRepeat:Record<string,number>={}
for(let i of nonrepeat)
{
  objRepeat[i]=(objRepeat[i] || 0)+1;
}

for(let i in objRepeat){
  if(objRepeat[i]==1)
  {
    console.log(i,objRepeat[i]);
    break;
    
  }
}

let inputWord= "Hello World"
let rev=inputWord.split(' ').reverse().join(' ')


let finalresult=''
console.log(rev);
console.log(inputWord);
for(let i of inputWord.split(' ')){
  
let revWord='';
  const word=i;
  for(let j=word.length-1;j>=0;j--){
 revWord=revWord+word[j]
  }
  finalresult+=revWord+" "

  
}
console.log(finalresult);

const finalMapStr=inputWord.split(" ").map(x=> x.split('').reverse().join('')).join(' ')
console.log(finalMapStr);


let str_result = "I have 10 apples and 20 mangoes";
let result_count=str_result.match(/\d+/g)
export {}