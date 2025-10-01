// //let,var , const

// const score = 20;
// //score = 10;

// console.log(score); 

//string, number, boolean, null, undefined

// const name = 'John';
// const age = 20;

// CONCATENATION 
// console.log('My name is ' + name + ' and I am ' + age );
// //Template string
 //console.log(`My name is ${name} and I am ${age}`);
// alternatively: 
//  const hey = `My name is ${name} and I am ${age}`;

//  console.log(hey);

 //the length aspect
 //const s = 'Hello World!';

 //console.log(s.length);
 //console.log(s.toUpperCase());
 
//  console.log(s.toLowerCase());

//  console.log(s.substring(0, 5));
//  console.log(s.substring(0, 5).toUpperCase());

//  console.log(s.split('')); 

//  const s = 'technology, computers, It, code';
//  console.log(s.split(', '));
 
//Arrays .. variable that hold multiple values
// const numbers = new Array(1,2,3,4,5);

// console.log(numbers);

// const fruits = ['apples', 'oranges', 'pears'];

// console.log(fruits)

// console.log(fruits[1]);

// fruits[3] = 'grapes'
// console.log(fruits);

// fruits[4] = 'pipeapples'

// // To push onto the array
// fruits.push('mangoes');

// fruits.unshift('strawberries');

// fruits.pop();
// console.log (fruits);

// console.log(Array.isArray('hey'));

// console.log(fruits.indexOf('oranges')); 

// console.log(fruits)

//object literals
 const person = {
    firstName: 'Maria',
    lastName: 'Kiyingi',
    age: 30,
    hobbies: ['music','movies','sports'],
    address: {
        country: 'Uganda',
        city: 'Kampala',
        district: 'wakiso'
    }
 }

//  console.log(person.firstName, person.address.country );
//  console.log(person.hobbies[1]);

//  const { firstName, lastName, address: { city } } = person;
//  //console.log(city)

//  person.email = 'naksmariak@gmail.com';
//  console.log(person);

const todos = [
    {
        id: 1,
        text: 'Take out trash',
        isCompleted: true
    },
    {
        id: 2,
        text: 'Meeting with boss',
        isCompleted: true
    },
    {
        id: 3,
        text: 'Dentist appt',
        isCompleted: false
    }
    
];

//console.log(todos[1].text)

// const todoJSON = JSON.stringify(todos);
// console.log(todoJSON);

//LOOPS
//for

// for(let i=0; i<todos.length; i++){
//     console.log(todos[i].text);
// }

//while loop
// let i = 0;
// while(i<=10){
//     console.log(` Loop Number: ${i}`);
//     i++;
// }

// for(let todo of todos) {
//     console.log(todo.id);
// }

//High order ARRAY METHODS

//forEach, map, filter

// todos.forEach(function(todo){
//     console.log(todo.text);

// });

//  const todoText = todos.map(function(todo){
//    return todo.text;
//  });
//   console.log(todoText);

const todoCompleted = todos.filter(function(todo){
   return todo.isCompleted === true;
 }).map(function(todo){
    return todo.text;
 })
 console.log(todoCompleted);



 
 
 