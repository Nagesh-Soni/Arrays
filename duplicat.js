function Duplicate(arr) {

    for (let i = 0; i < arr.length; i++){
        for (let j = i+1; j <arr.length; j++) {
           if (arr[i] === arr[j]) {
             console.log(arr[i]); 
           }
           }
        }
}

const UNarr= [1,2,8,2,9,8]
Duplicate(UNarr)