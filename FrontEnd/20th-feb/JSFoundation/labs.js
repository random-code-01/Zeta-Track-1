let numbers = [1,2,3];
let doubledNumber = numbers.map(number => number*2);
console.log(doubledNumber);

let arr = [...numbers, 4,5];
console.log(arr);

arr.push(7);
console.log(arr);
console.log(arr.pop());

// lab2

let students = {
    s1: { name: "Ram", marks: 85 },
    s2: { name: "Shyam", marks: 78 },
    s3: { name: "Ravi", marks: 92 },
    s4: { name: "Asha", marks: 88 },
    s5: { name: "Neha", marks: 76 }
  };

let totalMarks = Object.values(students).reduce((acc, student)=>acc+student.marks,0);
console.log(totalMarks/Object.keys(students).length);
students.s1.class="10";

console.log(structuredClone(students));
console.log(Object.entries(students));
