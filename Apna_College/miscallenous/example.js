// Create an object
let person = {
    greet: function() {
      console.log("Hello!");
    }
  };
  
  // Create another object using `Object.create`
  let student = Object.create(person);
  student.name = "John";
  
  // Access properties and methods
  console.log(student.name);      // Output: John
  student.greet();                // Output: Hello!
  
  // How does it work?
  // `greet` is not found on `student`.
  // JavaScript looks up the prototype chain and finds `greet` in `person`.
  