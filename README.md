# class-1:

Basic purpose of an application, storing data, flow control, food ordering app

# class-2:

function declarations,array, object, array of objects and iteration of arrays

# class-3:

        Improvement of food ordering app with array of users,
        execution context, call stack & heap,
        Object with primitive & ref values,
        Object operations(Insert,delete & update)
        Array operations(Insert,delete & update)
        















## assignments of class-3
Assignment 1: Student Profile System
------------------------------------
    Create an object called student with:

                Primitive values
                        name (string)
                        age (number)
                        isEnrolled (boolean)
                Reference values
                        skills (array of strings)
                        address (object with city and pincode)
✍️ Tasks
        Print student name and age
        Add a new skill to skills
        Update city in address
        Print full student details

Assignment 2: Insert Operation
------------------------------
        Write a program using the below array:

        let users = [
        { name: "Ravi", amount: 500 },
        { name: "Anu", amount: 300 }
        ];

        Tasks:
            Add a new user { name: "Kiran", amount: 700 } to the array
            Print all users after insertion
            Print total number of users


Assignment 3: Delete Operation
------------------------------
        Write a program using the below array:

        let users = [
        { name: "Ravi", amount: 500 },
        { name: "Anu", amount: 0 },
        { name: "Kiran", amount: 300 }
        ];

        Tasks:
            Remove the last user from the array
            Print remaining users
            Print total number of users after deletion



Assignment 4: Update Operation
------------------------------
        Write a program using the below array:

        let users = [
        { name: "Ravi", amount: 500 },
        { name: "Anu", amount: 300 }
        ];

        Tasks:
            Update the amount of the first user to 800
            Print updated user details
            Print all users after update


🎯 Optional Challenge (for fast learners)
Add a new user, remove one user, and update one user in the same program

# Class 4
        Function expression & arrow function,
        Callbacks
        Create copies of Primitives & References
        Smart array operations
        Working with real-world data(Array of objects)

















# Class 5
        Destructuring (Extracting Data Cleanly)  
        Shallow Copy vs Reference (CRITICAL CONCEPT)
        Immutability Mindset (Very Important for MERN)
        
























        Assignments:
                1. Assignment: Shallow vs Deep Copy
                        const order = {
                                orderId: 101,
                                customer: "Ravi",
                                address: {
                                city: "Hyderabad",
                                pincode: 500085
                                },
                                items: ["Shoes", "T-shirt"]
                                };
                        a.Task 1 - Create a shallow copy and update city
                        b.Task 2 - Create a Deep copy and update city
                        c. Note down your observations

                2. Assignment: Destructuring
                        const student = {
                                name: "Anita",
                                marks: {
                                math: 80,
                                science: 75
                                },
                                skills: ["JS", "React", "Node"]
                                };
                        Task: Extract name, marks, first skill & second skill

                3. Assignment: Function with Rest Parameter
                        Create a function calculate total price which can receive any no of price values.Add 18% GST on total price. Price the total price with GST and without GST



# Class 6
        Object utility methods
        Closures
        Error handling
        Rest & default parameter (Flexible Data Handling)
        optional chaining
        nullish coalescing
        simple error handling mindset



















# Class 7, 8 & 9(Async JS)
        About JS run time environment

        Demo of synchronous blocking code

        Demo of asynchronous behaviour with setTimeout
        
        Intro to Promises by comparing callbacks of timer function which do not return result & cant deal success/failure of its operation

        Promises
        
        Making API req
        async & await
        Template literal
        Class
        Closure
        Modules


















# Modules
        file-1  ------> file-2 ------>file-3
        
        export          import