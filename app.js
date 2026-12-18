// Level 1 – Basic Object Practice
//  Easy





//  Assignment 1: Student Profile System

// var studentObj = {
//     fullName : "Jawed Khan",
//     age : "18 ",
//     email : "jawedkhan10210@gmail.com",
//     city : "karachi",
//     isActive : "yes",
// }

// console.log(studentObj)
// console.log(studentObj.fullName)
// console.log(studentObj.age)
// console.log(studentObj["email"])
// studentObj.city = "lahore"
// console.log(studentObj.city)
// studentObj.course = "web development"
// console.log(studentObj.course)
// delete studentObj.isActive
// console.log( studentObj)

// var email = "id" in studentObj
// console.log(email)




// Assignment 2: Product Information

// var product = {   
//      name: "Laptop", 
//      price: 150000,  
//      brand: "Dell", 
//     stock: 10,   
//     isAvailable: true
//              }


//   console.log(product);           
//   console.log(product.name);   
//   product.price = 100000  ;
//   console.log(product.price)  
//    product.stock = product.stock +5
//   console.log(product.stock)   
//   product.discount = "10%"
//   console.log(product)
//   delete product.brand;
//   console.log(product)

//   var stock = "stock" in product;
//   console.log(stock)



// Assignment 3: Duplicate Properties

//  var user = {
//     name : "ali ",
//     age : 20 ,
//     name : "ahmed",
//     city : "karachi",
//     age : 25,
//  }

//  console.log(user)


//  // duplicate value m last wali value save hoti hai 


//  var user = {
//     name :"ali",
//     name : "jawed",
//  };

//  console.log(user.name);  // jawed





// Level 2 – Arrays & Nested Objects 
// Easy – Medium 


// Assignment 4: School Management System

// var student = {
//     name : "Ahmed",
//     class : 10 ,
//     subjects : ["english","math","computer","physics"],
//     marks : {
//         english :80,
//         math : 90,
//         computer :95,
//         physics :75,
//     }
// }

//  console.log(student.name)
//  console.log(student.subjects[2])
//  console.log(student.marks.math)
//  student.marks.computer = 100
//  console.log(student)
//  console.log(student.marks.computer)
//  student.subjects.push("biology")
//  console.log(student)
//  student.subjects.splice(3,1)
//  console.log(student)
//  student.marks.chemistry =  50
//  console.log(student)



// Assignment 5: Shopping Cart

// var cart = {
//     customerName : "jaffar",
//     products : [
//         {
//             name :"keyboard",
//             price : 2000,
//             quantity : 2,
//         },
//         { 
//             name : "mouse",
//         price : 1000,
//         quantity : 3
//         },
//         {
//             name : "monitor",
//             price :25000,
//             quantity : 1
//         }
//     ]
// }

// console.log(cart.customerName);
// console.log(cart.products[0].name )
// console.log(cart.products[1].price)
// cart.products[2].quantity = 3
// console.log(cart.products[2].quantity);
//  cart.products[3] = {name: "speaker",
//     price : 100,
//     quantity : 1,
//  }
//  console.log(cart)


//  for ( var i = 0 ; i < cart.products.length ; i++){
//     console.log(cart.products[i].name)

//  }

//  for (var i = 0; i < cart.products.length ; i++){
//     console.log(cart.products[i].price * cart.products[i].quantity)

//  }


//  var total = 0;

//  for (var i =0 ; i < cart.products.length; i++){
//     total = total + (cart.products[i].price * cart.products[i].quantity);
    
//  }
// console.log("total bill :" , total)
 



 //   Assignment 6: Employee Management

//  var employee = {
//     name: "Usman",
//     department: "IT",
//     salary : 80000,
//     address : {
//         city : "karachi",
//         country : "pakistan",

//     },
//     skills : ["html","css","javascript"]
//  }

//  console.log(employee.name , employee.department)
//  console.log(employee.address.city)
//  employee.salary = employee.salary + (employee.salary *10 /100);
//  console.log(employee)
//  employee.skills[3] = "react"
//  console.log(employee)
//  employee.address.country = "china"
//  console.log(employee)



// Level 3 – Object Methods
//  Medium 

// Assignment 7: Bank Account System


// var account = {
//     accountHolder : "Ali",
//     balance :50000,


//     deposit: function(amount) {
//         this.balance = this.balance + amount;
//         console.log("Deposited:",amount);
//         console.log("Updated Balance:",this.balance);
//     },
//     withdraw : function(amount) {
//         if(amount <= this.balance){
//             this.balance = this.balance -amount;
//             console.log("Withdrawn:",amount );
//             console.log("Updated Balance:",this.balance);

//         } else{
//             console.log("Insufficient Balance!");
//         }
//     },
    
//     checkBalance: function(){
//         return this.balance;
//     }
// };


// // test cases

// account.deposit(10000);
// account.withdraw(5000);
// console.log("current balance:",account.checkBalance() );
// account.withdraw(100000)





// Assignment 8: Student Result Calculator


// var student  = {
//     name : "Muhammad Sufiyan",
//     scores : [80 ,65,80,85,90,100],

//     getTotal : function(){
//         var total =0;

//         for(var i=0; i <this.scores.length; i++){
//             total = total + this.scores[i];

//         }

//         return total;
//     },
    
//     getAverage: function(){
//         return this.getTotal() /this.scores.length;
//     },

//     getPercentage: function(){
//         return(this.getTotal()/(this.scores.length *100) ) *100;
//     },

//     getGrade: function(){
//         var percentage = this.getPercentage();

//      if (percentage >= 90) {
//             return "A+";
//         } else if (percentage >= 80) {
//             return "A";
//         } else if (percentage >= 70) {
//             return "B";
//         } else if (percentage >= 60) {
//             return "C";
//         } else if (percentage >= 50) {
//             return "D";
//         } else {
//             return "Fail";
//         }
//     }
// };

// console.log("Name:", student.name);
// console.log("Total:", student.getTotal());
// console.log("Average:", student.getAverage());
// console.log("Percentage:", student.getPercentage() + "%");
// console.log("Grade:", student.getGrade());




// Assignment 9: ATM Machine


//  var atm = {
//     pin:1234,
//     balance:50000,
//     accountHolder:"Jawed Khan",

//     // check pin

//     checkPin: function(enteredPin){
//         if(enteredPin === this.pin){
//             return true
//         }else{
//             return false;

//         }
//     },

//     // check balance

//     checkBalance: function(enteredPin){
//         if(this.checkPin(enteredPin)){
//             console.log("Your Balance:" , this.balance);

//         }else{
//             console.log("Incorrect Pin");
//         }
//     },


//     // withdraw money

//     withdraw: function(enteredPin,amount){

//         if(this.checkPin(enteredPin)){
//           if(amount <= this.balance){
//             this.balance = this.balance -amount;
//             console.log("withdrawal successful");
//             console.log("remaining balance", this.balance);

//           }else{
//             console.log("Insufficient balance");
//           }


//         }else{
//             console.log("Incorrect Pin");
//         }

//     },


//     // change pin

//     changePin: function(oldPin , newPin){

//         if(this.checkPin(oldPin)){

//             this.pin = newPin;
//             console.log("Pin Change Successfully");

//         }else{
//             console.log("Incorrect Old Pin");
//         }
//     }


//  }


//  console.log(atm.checkPin(1234));
//  atm.checkBalance(1234);
//  atm.withdraw(1234, 10000);
//  atm.changePin(1234 , 5678);
//  atm.checkBalance(5678);

 

// Assignment 10: Temperature Converter

// var temperature = {
//     celsius: 30,
//     toFahrenheit : function(){
//       return (this.celsius * 9/5) + 32;
//     },

//     toKelvin: function(){
//         return this.celsius +273.15;
//     }
// };

// console.log(temperature.toFahrenheit());
// console.log(temperature.toKelvin());






// Level 4 – Real-Life Problem Solving 
// Medium – Hard 
//  





// Assignment 11: Restaurant Billing System


// var restaurant = {
//     name: "Food Palace",

//     menu: [
//         { name: "Pasta", price: 500 },
//         { name: "Pizza", price: 1500 },
//         { name: "Fries", price: 300 },
//         { name: "Drink", price: 150 }
//     ],

//     order: [],

//     // Product ko order mein add karna
//     addToOrder: function(productName) {

//         var product = this.menu.find(function(item) {
//             return item.name === productName;
//         });

//         if (product) {
//             this.order.push(product);
//             console.log(productName + " added to order");
//         } else {
//             console.log("Product Not Found!");
//         }
//     },

//     // Total bill calculate karna
//     calculateBill: function() {

//         var total = 0;

//         for (var i = 0; i < this.order.length; i++) {
//             total = total + this.order[i].price;
//         }

//         return total;
//     },

//     // Discount apply karna
//     applyDiscount: function(percentage) {

//         var total = this.calculateBill();

//         var discount = total * percentage / 100;

//         var finalBill = total - discount;

//         console.log("Restaurant:", this.name);
//         console.log("Original Bill:", total);
//         console.log("Discount:", discount + " (" + percentage + "%)");
//         console.log("Final Bill:", finalBill);

//         return finalBill;
//     }
// };


// // Customer orders
// restaurant.addToOrder("Pasta");
// restaurant.addToOrder("Pizza");
// restaurant.addToOrder("Fries");

// // Invalid product test
// restaurant.addToOrder("Ice Cream");

// // Calculate total
// console.log("Total Bill:", restaurant.calculateBill());

// // Apply 10% discount
// restaurant.applyDiscount(10);




 
// Assignment 12: E-Commerce Shopping Cart
// var cart = {

//     customerName: "Jawed Khan",

//     products: [
//         { name: "Laptop", price: 50000, quantity: 1 },
//         { name: "Mouse", price: 1000, quantity: 2 },
//         { name: "Keyboard", price: 2000, quantity: 1 }
//     ],

//     taxPercentage: 5,

//     discountPercentage: 10,

//     // 1. Product Add Karna
//     addProduct: function(name, price, quantity) {

//         this.products.push({
//             name: name,
//             price: price,
//             quantity: quantity
//         });

//         console.log(name + " Added Successfully");
//     },

//     // 2. Product Remove Karna
//     removeProduct: function(productName) {

//         for (var i = 0; i < this.products.length; i++) {

//             if (this.products[i].name === productName) {

//                 this.products.splice(i, 1);

//                 console.log(productName + " Removed Successfully");
//                 return;
//             }
//         }

//         console.log("Product Not Found");
//     },

//     // 3. Subtotal Calculate Karna
//     calculateSubtotal: function() {

//         var total = 0;

//         for (var i = 0; i < this.products.length; i++) {

//             total = total + (
//                 this.products[i].price * this.products[i].quantity
//             );
//         }

//         return total;
//     },

//     // 4. Tax Calculate Karna
//     calculateTax: function() {

//         var subtotal = this.calculateSubtotal();

//         var tax = subtotal * this.taxPercentage / 100;

//         return tax;
//     },

//     // 5. Discount Calculate Karna
//     calculateDiscount: function() {

//         var subtotal = this.calculateSubtotal();

//         var discount = subtotal * this.discountPercentage / 100;

//         return discount;
//     },

//     // 6. Final Bill Calculate Karna
//     getFinalBill: function() {

//         var subtotal = this.calculateSubtotal();

//         var tax = this.calculateTax();

//         var discount = this.calculateDiscount();

//         var finalBill = subtotal + tax - discount;

//         console.log("Customer Name:", this.customerName);
//         console.log("Subtotal:", subtotal);
//         console.log("Tax:", tax);
//         console.log("Discount:", discount);
//         console.log("Final Bill:", finalBill);

//         return finalBill;
//     }

// };


// // Product Add
// cart.addProduct("Mobile", 30000, 1);

// // Product Remove
// cart.removeProduct("Mouse");

// // Final Bill
// cart.getFinalBill();


// Assignment 13: Library Management System


// var library = {
//     books: [
//         { name: "JavaScript", author: "John", isAvailable: true },
//         { name: "Python", author: "David", isAvailable: true },
//         { name: "HTML", author: "Ali", isAvailable: true }
//     ],

//     // Book Issue Karna
//     issueBook: function(bookName) {
//         var book = this.books.find(function(item) {
//             return item.name === bookName;
//         });

//         if (book) {
//             if (book.isAvailable === true) {
//                 book.isAvailable = false;
//                 console.log(bookName + " Book Issued Successfully");
//             } else {
//                 console.log("Book Already Issued");
//             }
//         } else {
//             console.log("Book Not Found");
//         }
//     },

//     // Book Return Karna
//     returnBook: function(bookName) {
//         var book = this.books.find(function(item) {
//             return item.name === bookName;
//         });

//         if (book) {
//             if (book.isAvailable === false) {
//                 book.isAvailable = true;
//                 console.log(bookName + " Book Returned Successfully");
//             } else {
//                 console.log("Book Was Not Issued");
//             }
//         } else {
//             console.log("Book Not Found");
//         }
//     },

//     // Available Books Show Karna
//     showAvailableBooks: function() {
//         console.log("Available Books:");

//         for (var i = 0; i < this.books.length; i++) {
//             if (this.books[i].isAvailable === true) {
//                 console.log(this.books[i].name);
//             }
//         }
//     }
// };

// // Function Calls
// library.issueBook("JavaScript");
// library.issueBook("Python");

// library.returnBook("JavaScript");

// library.showAvailableBooks();



// Assignment 14: Employee Salary Management

// var company = {
//     employees: [
//         {
//             name: "Ali",
//             salary: 50000,
//             department: "IT",
//             experience: 2
//         },
//         {
//             name: "Ahmed",
//             salary: 80000,
//             department: "HR",
//             experience: 5
//         },
//         {
//             name: "Jawed",
//             salary: 60000,
//             department: "IT",
//             experience: 3
//         },
//         {
//             name: "Usman",
//             salary: 100000,
//             department: "Finance",
//             experience: 7
//         }
//     ],

//     // 1. Total Salary
//     getTotalSalary: function() {
//         var total = 0;

//         for (var i = 0; i < this.employees.length; i++) {
//             total = total + this.employees[i].salary;
//         }

//         return total;
//     },

//     // 2. Highest Paid Employee
//     getHighestPaidEmployee: function() {
//         var highest = this.employees[0];

//         for (var i = 0; i < this.employees.length; i++) {
//             if (this.employees[i].salary > highest.salary) {
//                 highest = this.employees[i];
//             }
//         }

//         return highest;
//     },

//     // 3. Average Salary
//     getAverageSalary: function() {
//         var total = this.getTotalSalary();

//         return total / this.employees.length;
//     },

//     // 4. Employees By Department
//     getEmployeesByDepartment: function(departmentName) {
//         var result = [];

//         for (var i = 0; i < this.employees.length; i++) {
//             if (this.employees[i].department === departmentName) {
//                 result.push(this.employees[i]);
//             }
//         }

//         return result;
//     },

//     // 5. Increase Salary
//     increaseSalary: function(employeeName, amount) {
//         for (var i = 0; i < this.employees.length; i++) {
//             if (this.employees[i].name === employeeName) {
//                 this.employees[i].salary =
//                     this.employees[i].salary + amount;

//                 console.log(employeeName + " Salary Increased!");
//                 return;
//             }
//         }

//         console.log("Employee Not Found!");
//     }
// };

// // Function Calls

// console.log("Total Salary:", company.getTotalSalary());

// console.log("Highest Paid Employee:",
//     company.getHighestPaidEmployee());

// console.log("Average Salary:", company.getAverageSalary());

// console.log("IT Department Employees:",
//     company.getEmployeesByDepartment("IT"));

// company.increaseSalary("Ali", 10000);

// console.log("Updated Employees:", company.employees);



// Assignment 15: Movie Ticket Booking System


// var movie = {
//     movieName: "Avengers",
//     totalSeats: 100,
//     bookedSeats: 0,
//     ticketPrice: 500,

//     // 1. Book Ticket
//     bookTicket: function(quantity) {
//         if (quantity <= 0) {
//             console.log("Invalid Ticket Quantity!");
//         } 
//         else if (quantity <= this.getAvailableSeats()) {
//             this.bookedSeats = this.bookedSeats + quantity;
//             console.log(quantity + " Tickets Booked Successfully!");
//         } 
//         else {
//             console.log("Sorry! Not Enough Available Seats.");
//         }
//     },

//     // 2. Cancel Ticket
//     cancelTicket: function(quantity) {
//         if (quantity <= 0) {
//             console.log("Invalid Ticket Quantity!");
//         }
//         else if (quantity <= this.bookedSeats) {
//             this.bookedSeats = this.bookedSeats - quantity;
//             console.log(quantity + " Tickets Cancelled Successfully!");
//         } 
//         else {
//             console.log("Cannot Cancel! Invalid Quantity.");
//         }
//     },

//     // 3. Available Seats
//     getAvailableSeats: function() {
//         return this.totalSeats - this.bookedSeats;
//     },

//     // 4. Calculate Revenue
//     calculateRevenue: function() {
//         return this.bookedSeats * this.ticketPrice;
//     }
// };

// // Function Calls

// console.log("Movie Name:", movie.movieName);

// movie.bookTicket(5);
// movie.bookTicket(3);
// movie.bookTicket(200);

// console.log("Booked Seats:", movie.bookedSeats);

// movie.cancelTicket(2);

// console.log("Available Seats:", movie.getAvailableSeats());

// console.log("Total Revenue:", movie.calculateRevenue());





// Level 5 – Challenging Assignments
//  Advanced – khud soch kar solve karein 



// Assignment 16: Hospital Management System



// var hospital = {
//     patients: [
//         {
//             patientName: "Ali",
//             age: 25,
//             disease: "Fever",
//             roomNumber: 101,
//             bill: 5000
//         },
//         {
//             patientName: "Ahmed",
//             age: 30,
//             disease: "Flu",
//             roomNumber: 102,
//             bill: 8000
//         },
//         {
//             patientName: "Usman",
//             age: 40,
//             disease: "Malaria",
//             roomNumber: 103,
//             bill: 12000
//         }
//     ],

//     // 1. Add Patient
//     addPatient: function(name, age, disease, room, bill) {

//         var roomExists = this.patients.find(function(patient) {
//             return patient.roomNumber === room;
//         });

//         if (roomExists) {
//             console.log("Room Already Assigned!");
//         } else {
//             this.patients.push({
//                 patientName: name,
//                 age: age,
//                 disease: disease,
//                 roomNumber: room,
//                 bill: bill
//             });

//             console.log(name + " Patient Added Successfully!");
//         }
//     },

//     // 2. Remove Patient
//     removePatient: function(name) {
//         for (var i = 0; i < this.patients.length; i++) {

//             if (this.patients[i].patientName === name) {
//                 this.patients.splice(i, 1);
//                 console.log(name + " Patient Removed Successfully!");
//                 return;
//             }
//         }

//         console.log("Patient Not Found!");
//     },

//     // 3. Search Patient
//     searchPatient: function(name) {
//         var patient = this.patients.find(function(item) {
//             return item.patientName === name;
//         });

//         if (patient) {
//             console.log("Patient Found:", patient);
//         } else {
//             console.log("Patient Not Found!");
//         }
//     },

//     // 4. Calculate Total Bills
//     calculateTotalBills: function() {
//         var total = 0;

//         for (var i = 0; i < this.patients.length; i++) {
//             total = total + this.patients[i].bill;
//         }

//         return total;
//     },

//     // 5. Get Patient By Room
//     getPatientByRoom: function(room) {
//         var patient = this.patients.find(function(item) {
//             return item.roomNumber === room;
//         });

//         if (patient) {
//             console.log("Patient in Room " + room + ":", patient);
//         } else {
//             console.log("Room Not Found!");
//         }
//     }
// };

// // Function Calls

// hospital.addPatient("Jawed", 18, "Fever", 104, 6000);

// hospital.addPatient("Bilal", 22, "Flu", 101, 7000);

// hospital.searchPatient("Jawed");

// hospital.removePatient("Ahmed");

// console.log("Total Hospital Bills:", hospital.calculateTotalBills());

// hospital.getPatientByRoom(104);

// console.log("All Patients:", hospital.patients);




// Assignment 17: Social Media User System



// var user = {
//     username: "jaffar123",
//     followers: [],
//     following: [],
//     posts: [],

//     followUser: function(username) {
//         if (!this.following.includes(username)) {
//             this.following.push(username);
//         }
//     },

//     unfollowUser: function(username) {
//         var index = this.following.indexOf(username);

//         if (index !== -1) {
//             this.following.splice(index, 1);
//         }
//     },

//     addPost: function(post) {
//         this.posts.push(post);
//     },

//     getFollowersCount: function() {
//         return this.followers.length;
//     }
// };


// user.followUser("Ali");
// user.followUser("Ahmed");
// user.followUser("Ali"); // Dobara follow nahi hoga

// user.unfollowUser("Ahmed");

// user.addPost("My First Post");

// console.log("Username:", user.username);
// console.log("Following:", user.following);
// console.log("Posts:", user.posts);
// console.log("Followers Count:", user.getFollowersCount());




// Assignment 18: Inventory Management System



// var inventory = {
//     products: [
//         { id: 1, name: "Laptop", price: 50000, quantity: 10 },
//         { id: 2, name: "Mobile", price: 30000, quantity: 3 },
//         { id: 3, name: "Mouse", price: 1000, quantity: 0 }
//     ],

//     addStock: function(id, amount) {
//         for (var i = 0; i < this.products.length; i++) {
//             if (this.products[i].id === id) {
//                 this.products[i].quantity += amount;
//             }
//         }
//     },

//     sellProduct: function(id) {
//         for (var i = 0; i < this.products.length; i++) {
//             if (this.products[i].id === id) {
//                 if (this.products[i].quantity > 0) {
//                     this.products[i].quantity--;
//                     console.log("Product sold!");
//                 } else {
//                     console.log("Out of stock!");
//                 }
//             }
//         }
//     },

//     getTotalInventoryValue: function() {
//         var total = 0;

//         for (var i = 0; i < this.products.length; i++) {
//             total += this.products[i].price * this.products[i].quantity;
//         }

//         return total;
//     },

//     getLowStockProducts: function() {
//         var lowStock = [];

//         for (var i = 0; i < this.products.length; i++) {
//             if (this.products[i].quantity < 5) {
//                 lowStock.push(this.products[i]);
//             }
//         }

//         return lowStock;
//     },

//     searchProduct: function(name) {
//         for (var i = 0; i < this.products.length; i++) {
//             if (this.products[i].name === name) {
//                 return this.products[i];
//             }
//         }

//         return "Product not found!";
//     }
// };

// // Function Calls

// inventory.addStock(1, 5);

// inventory.sellProduct(1);

// console.log("Total Value:", inventory.getTotalInventoryValue());

// console.log("Low Stock:", inventory.getLowStockProducts());

// console.log("Search:", inventory.searchProduct("Laptop"));




// Assignment 19: Online Examination System


// var examination = {
//     studentName: "Jawed",

//     questions: [
//         {
//             question: "JavaScript is a programming language?",
//             correctAnswer: "Yes",
//             marks: 5
//         },
//         {
//             question: "HTML stands for?",
//             correctAnswer: "Hyper Text Markup Language",
//             marks: 5
//         },
//         {
//             question: "2 + 2 = ?",
//             correctAnswer: "4",
//             marks: 5
//         }
//     ],

//     answers: [],
//     totalMarks: 0,

//     submitAnswer: function(answer) {
//         this.answers.push(answer);
//     },

//     checkAnswer: function() {
//         this.totalMarks = 0;

//         for (var i = 0; i < this.questions.length; i++) {
//             if (this.answers[i] === this.questions[i].correctAnswer) {
//                 this.totalMarks += this.questions[i].marks;
//             }
//         }

//         return this.totalMarks;
//     },

//     calculateResult: function() {
//         return this.checkAnswer();
//     },

//     getGrade: function() {
//         var percentage = (this.totalMarks / 15) * 100;

//         if (percentage >= 80) {
//             return "A Grade";
//         } else if (percentage >= 60) {
//             return "B Grade";
//         } else if (percentage >= 40) {
//             return "C Grade";
//         } else {
//             return "Fail";
//         }
//     }
// };

// // Student Answers

// examination.submitAnswer("Yes");
// examination.submitAnswer("Hyper Text Markup Language");
// examination.submitAnswer("4");

// // Display Result

// console.log("Student:", examination.studentName);
// console.log("Total Marks:", examination.calculateResult());
// console.log("Grade:", examination.getGrade());


// // Assignment 20: Complete Banking Management System



// var bank = {
//     accounts: [],

//     createAccount: function(accountNumber, accountHolder, balance) {
//         var account = {
//             accountNumber: accountNumber,
//             accountHolder: accountHolder,
//             balance: balance,
//             transactions: []
//         };

//         this.accounts.push(account);
//         console.log("Account Created!");
//     },

//     deposit: function(accountNumber, amount) {
//         for (var i = 0; i < this.accounts.length; i++) {
//             if (this.accounts[i].accountNumber === accountNumber) {
//                 this.accounts[i].balance += amount;
//                 this.accounts[i].transactions.push("Deposited: " + amount);
//                 console.log("Deposit Successful!");
//                 return;
//             }
//         }

//         console.log("Invalid Account Number!");
//     },

//     withdraw: function(accountNumber, amount) {
//         for (var i = 0; i < this.accounts.length; i++) {
//             if (this.accounts[i].accountNumber === accountNumber) {

//                 if (this.accounts[i].balance >= amount) {
//                     this.accounts[i].balance -= amount;
//                     this.accounts[i].transactions.push("Withdrawn: " + amount);
//                     console.log("Withdrawal Successful!");
//                 } else {
//                     console.log("Insufficient Balance!");
//                 }

//                 return;
//             }
//         }

//         console.log("Invalid Account Number!");
//     },

//     transferMoney: function(fromAccount, toAccount, amount) {
//         var sender = null;
//         var receiver = null;

//         for (var i = 0; i < this.accounts.length; i++) {
//             if (this.accounts[i].accountNumber === fromAccount) {
//                 sender = this.accounts[i];
//             }

//             if (this.accounts[i].accountNumber === toAccount) {
//                 receiver = this.accounts[i];
//             }
//         }

//         if (sender === null || receiver === null) {
//             console.log("Invalid Account Number!");
//             return;
//         }

//         if (sender.balance >= amount) {
//             sender.balance -= amount;
//             receiver.balance += amount;

//             sender.transactions.push("Transferred: " + amount);
//             receiver.transactions.push("Received: " + amount);

//             console.log("Transfer Successful!");
//         } else {
//             console.log("Insufficient Balance!");
//         }
//     },

//     getAccountDetails: function(accountNumber) {
//         for (var i = 0; i < this.accounts.length; i++) {
//             if (this.accounts[i].accountNumber === accountNumber) {
//                 return this.accounts[i];
//             }
//         }

//         return "Invalid Account Number!";
//     },

//     getTransactionHistory: function(accountNumber) {
//         for (var i = 0; i < this.accounts.length; i++) {
//             if (this.accounts[i].accountNumber === accountNumber) {
//                 return this.accounts[i].transactions;
//             }
//         }

//         return "Invalid Account Number!";
//     }
// };


// // Create Accounts

// bank.createAccount(101, "Ali", 50000);
// bank.createAccount(102, "Ahmed", 30000);
// bank.createAccount(103, "Jawed", 40000);


// // Deposit

// bank.deposit(101, 5000);


// // Withdraw

// bank.withdraw(102, 2000);


// // Transfer

// bank.transferMoney(101, 103, 10000);


// // Account Details

// console.log("Ali Details:", bank.getAccountDetails(101));

// console.log("Ahmed Details:", bank.getAccountDetails(102));

// console.log("Jawed Details:", bank.getAccountDetails(103));


// // Transaction History

// console.log("Ali History:", bank.getTransactionHistory(101));

// console.log("Jawed History:", bank.getTransactionHistory(103));


// Bonus Questions (Written)
//  In questions ke jawab likh kar dein

// Q1. JavaScript mein object aur array mein kya difference hai?

// Object stores data in key-value pairs, while an array stores multiple values in an ordered list.

// Q2. Property aur method mein kya difference hai?

// Property stores data in an object, while a method is a function inside an object.

// Q3. Dot notation aur bracket notation mein kya difference hai?

// Dot notation uses a dot (.) to access properties, while bracket notation uses square brackets ([]).

// Q4. this keyword kya karta hai?

// The this keyword refers to the current object.

// Q5. Object ke andar array kaise access karte hain?

// We can access an array inside an object using dot notation or bracket notation.

// Example: student.marks[0]

// Q6. Object ke andar nested object kaise access karte hain?

// We can access a nested object using multiple dot notations.

// Example: student.address.city

// Q7. delete operator kya karta hai?

// The delete operator removes a property from an object.

// Q8. in operator ka use kya hai?

// The in operator checks whether a property exists in an object.

// Q9. Agar object mein same key do baar likhein toh kya hoga?

// The second value will overwrite the first value.

// Q10. Object method mein return aur console.log() ka kya difference hai?

// return gives back a value from a function, while console.log() only displays a value in the console.