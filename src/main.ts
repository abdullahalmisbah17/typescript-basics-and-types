
// let age: number;
// age = 26;
// console.log(age);

// let student: string = "abdullah";
// console.log(student);

// function add(a, b) {
//   return a + b;
// }
// add(10 + 20)


// function add(a: number, b: number): number{
//   return a + b;

// }

// add(19, 29)
// string
// let name: string = "abdullah";

// console.log(name);
// number
// let age: number = 23;

// console.log(age);
// boolean
// let isStudent: boolean = false;

// console.log(isStudent);
///  Array
// let names: string[] = ["abdullah", "saifullah"]

// console.log(names);
// let age: number[] = [13,43,45]

// console.log(age);

//  Object 


// const user = {
//   name: "abdullah",
//   age: 23
// }
// console.log(user);

// const user: {
//   name: string;
//   age: number;
// }= {
//   name: "abdullah",
//   age: 23
// }

// console.log(user);



// function add(a: number, b: number): number{
//   return a + b;
// }

// console.log(add(12, 45));



// function multiply(a: number, b: number): number {
//   return a * b;
// }

// console.log(multiply(3,5));

// function greet (name: string){
//   console.log("Hello " + name);
  
// }

// greet("Abdullah")


// let user: {
//   name: string;
//   age: number;
// }= {
//   name: "abdullah",
//   age: 23
// }

// console.log(user);


// interface User {
//   name: string;
//   age: number;
// }

// let user1: User = {
//   name: "abdullah",
//   age: 23
// }

// let user2: User = {
//   name: "saifullah",
//   age: 22
// }


// let user3: User = {
//   name: "ahsanullah",
//   age: 21
// }
// console.log(user1,user2,user3);


// interface House {
//   rooms: number;
//   color; string;
// }

// let myHouse1: House = {
//   rooms: 2,
//   color: "white",
// }

// console.log(myHouse1);

//  Union Type

// let userId: number | string;

// userId = 100;

// userId = "abdullah-204"

// interface User {
// id: string | number;
// name: string;
// }

// let user1: User= {
//   name: "saifullah",
//   id: 123,
// }

// let user2: User = {
//   name: "ahsanullah",
//   id: "user-123"
// }
// console.log(user1, user2);


// function printId (id: number | string){
//   if (typeof id === "number") {
//     console.log(id + 23);
    
//   }else{
//     console.log(id.toUpperCase());
    
//   }
// }

// function printId (id: number | string){
//   if (typeof id === "number") {
//     console.log(id + 25);
    
//   }else{
//     console.log(id.toUpperCase());
    
//   }
// }

// printId("abdullah");
// printId(27)


type ID = string | number ;

// let userId: ID;


// userId = 204;
// userId = "abdullah";

// console.log(userId);

// function showId (id: ID){
//   console.log(id);
  
// }
// showId(204);
// showId("abdullah")

// type Status = "success" | "error" | "loading"

// let currentStatus: Status = "loading";

// currentStatus = "success"
// currentStatus = "error"
// currentStatus = "Hello"

// console.log(currentStatus);


// type Role = "admin" | "guest"  | "user"

// let userRole: Role;

// userRole = "admin"
// console.log(userRole);



// type Role = "admin" | "user" | "guest"

// interface User {
//   name: string;
//   age: number; 
//   role: Role;
// }

// let user1: User = {
//   name: "abdullah",
//   age:  23,
//   role: "guest"
// }



// let user2: User = {
//   name: "saifullah",
//   age: 22,
//   role: "user"
// }


// console.log(user1, user2);

// type paymentMethod = "cash"| "bkash" | "card"

// interface Payment {
//   amount: number;
//   method: paymentMethod;
// }

// let payment1: Payment = {
//   amount: 233,
//   method: "bkash"
// }


// let payment2: Payment = {
//   amount: 344,
//   method: "cash"
// }
// console.log(payment1, payment2);


interface User {
  name: string;
  age: number;
  email?: string;
}

// let user1: User = {
//   name: "abdullah",
//   age: 23,
//   email: "yasin@gmail.com",
// }

// let user2: User = {
//   name: "ahsanullah",
//   age: 21
// }

// console.log(user1, user2);


// interface User {
//   readonly id: number;
//   name: string;
//   age: number;
//   email?: string;
// }

// let user1: User = {
//   name: "abdullah",
//   id: 204,
//   age: 23,
//   email: "yasin@email.com"
// }

// console.log(user1);

//                class-49-51

let test: number;
test = 12;
console.log(test);

// let myString: string = "Hello dunia";
// console.log(myString);

let myNumber: number = 12;
console.log(myNumber);

let boolean: boolean = true;

console.log(boolean);
let myNull: null = null;
console.log(myNull);
let myUndefined: undefined = undefined;

console.log(myUndefined);

let myArray: number[] = [1,3,4,5,6,4];

console.log(myArray);

type MyObject = {
  id: number;
  name: string;
}

let myArray1: MyObject[] = [
  {
  id: 204,
  name: "abdullah"
},
  {
  id: 204,
  name: "saifullah"
},
  {
  id: 204,
  name: "ahsanullah"
},
  {
  id: 204,
  name: "md-siddik"
}
]

console.log(myArray1);

let student: {
  id: number;
  name: string;
  class: number;
  address: string;
  email?: string;
  age: number;
} = {
  id: 204,
  name: "abdullah",
  class: 12,
  address: "cox's bazar, bangladesh",
email: "aksi@email.com",
age: 31
}
console.log(student);



let myTuple: [number, string] = [204, "Hello"];
console.log(myTuple);

// enum Role {
//   Admin = "ADMIN",
//   User = "USER",
//   Guest = "GUEST"
// }
// let userRole1 = Role.Admin
// let userRole = Role.Guest;
// console.log(userRole1, userRole);

let tuple: [number, string, null] = [204, "abdullah", true]
console.log(tuple);


function myFunction(data: string) {
  console.log(data); 
}
myFunction("Hello from myFunction")


let z: string | number;

z = "Hello, world!", 204;

console.log(z);

function myFunctionTwo<T>(value: T) : T{
  return value;
}

let num: any = "abdullah";
console.log(myFunctionTwo(num));






