'use strict'


const myObj = {
    name: 'sakib',
    age: 35,
    calcAge: function () {
        // return 2037 - this.age
        console.log(this)
        console.log(2037 - this.age)
    },
}

function myFunc() {
    console.log(this);
}

// myObj.calcAge();
// myObj.greet();

// myFunc();

// console.log(this);
// console.log(myObj.calcAge());


// ----------------------

const otherObj = {
    age: 2000,
}

// otherObj.calcAge = myObj.calcAge;
// otherObj.calcAge();

// console.log(otherObj);


/// -------------------------------------

const f = myObj.calcAge;
// f();
// console.log(f);


// ---------------------------------------

const person = {
    name: "Sakib",
    age: 35,
    greet: function () {
        console.log("Outer this.name:", this.name);

        const innerArrow = () => {
            console.log(this);
            console.log("Inner this.name:", this.name);
        };
        innerArrow();
    }
};

// person.greet();

const myObj2 = {
    name: 'sakib',
    age: 35,
    calcAge: function () {
        console.log(2037 - this.age)
        // const self = this;
        const isOld = () => {
            console.log(this);
            // console.log(self);
            console.log(this.age >= 30 && this.age <= 80);
            // console.log(self.age >= 30 && self.age <= 80);
            const dummyFunc = () => {
                console.log(this);
            }
            dummyFunc();
        }
        isOld();
    },
};
myObj2.calcAge();
