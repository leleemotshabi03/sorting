const list = [2,1,6,4,3,10,9];

function divideIntoPairs(arr) {
  const pairs = [];
  for (let i = 0; i < arr.length; i += 2) {
    if (arr[i + 1] !== undefined) {
      pairs.push([arr[i], arr[i + 1]]);
    } else {
      pairs.push([arr[i]]);
    }
  }
  return pairs;
}

function sortPairs(arrOfPairs) {
  for (let i = 0; i < arrOfPairs.length; i++) {
    const pair = arrOfPairs[i];
    if (pair.length === 2 && pair[0] > pair[1]) {
      const temp = pair[0];
      pair[0] = pair[1];
      pair[1] = temp;
    }
  }
  return arrOfPairs;
}

function flattenArray(arr) {
  const flat = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      flat.push(arr[i][j]);
    }
  }
  return flat;
}

const pairs = divideIntoPairs(list);
const sortedPairs = sortPairs(pairs);
const flattened = flattenArray(sortedPairs);

//console.log("Pairs:", pairs);
//console.log("Sorted Pairs:", sortedPairs);
//console.log("Flattened:", flattened);



function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}

const fullySorted = bubbleSort(flattened);
console.log("Fully Sorted Array:", fullySorted);
// Output: [1, 2, 3, 4, 6, 9, 10]






// code that sort of works 

var list1 = [];
function sortASc(){
    
    for(let i =0; i<result.length; i++){
      for(let j=0; j<result[i].length;j++){
        if(result[i][j] < result[i][j+1]){
          result[i].splice([i],0,result[i][0],result[i][1])
        }
        else{
          result[i].splice([i],2,result[i][1],result[i][0])
        }
      }
      
    }
    
}
const result1 = sortASc(result)
console.log(result)


for(let i =0; i<4; i++){
  if(result[i][0] < result[i][1]){
   result[i].splice([i],0,result[i][0],result[i][1])
    }
  else{
    result[i].splice([i],2,result[i][1],result[i][0])
  }
  
}
