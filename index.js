console.log('my profile');

function reverseString(str) {
  return str.split('').reverse().join('');
}


console.log(reverseString("hello")); 








function countVowels(str) {
  let count = 0;
  const vowels = "aeiou";

  for (let words of str.toLowerCase()) {
    if (vowels.includes(words)) {
      count++;
    }
  }

  return count;
}


console.log(countVowels("programming"));





function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}


console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 




function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([5, 1, 9, 3])); 



function removeDuplicates(arr) {
  let unique = [];

  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }

  return unique;
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));







function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}


console.log(sumArray([1, 2, 3, 4]));




function getEvenNumbers(arr) {
  let evens = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}


console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); 





function capitalizeWords(str) {
  let words = str.split(' ');
  let result = [];

  for (let word of words) {
    result.push(word.charAt(0).toUpperCase() + word.slice(1));
  }

  return result.join(' ');
}

console.log(capitalizeWords("hello world")); 






function factorial(n) {
  if (n < 0) return undefined; // Factorial not defined for negative numbers
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}

// Examples
console.log(factorial(5));






function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong();









