# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1


  ### Decription


**Encapsulation** is due to objects keeping the data held within it *private*. This means that the code inside of the object can only be used be the object's **methods**. Not only is this good for hiding data that might be important for your program, but it also allows you to keep the methods that can interact with this data in one place.
> MDN Documentation [here](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming)

  ### Example



```javascript
const createMarcyStudent = (student) => {
  let assignments = []
  return {
    addHomework(str) {
      asignments.push(str)
    },
    completeHomework(str) {
      assignments.splice(assignments.indexOf(str), 1)
    },
    numOfAssignments() {
      return assignments.map((work) => work)
    }
  }
}
```
In the example above, the `assignments` array is inaccessible outside of the object. Not only that, but all the methods that we've created to alter the `assignments` array are all together inside the object.


---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

 ### Definition

**Closure** occurs when a **nested function** uses the data that it gets from the **parent fuction** and uses it to output some outcome. When the **nested function** uses data from it's **parent function**, it's called closure.

  - nested function: the function on the inside
  - parent function: the function on the outside, has the nested function inside of it.

 ### Explanation

The code above is an example of **closure** because the **nested function** uses the `nums` array and the `multiplier` varibale that were both inputted into the **parent function**. The **nested function** is able to use its **parent function's data** in this case, so there is **closure**.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise() {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3


 ### Definition of 'this'

   The `this` keyword allows you to access data from the objects that are holding them. That means that you can access data from outside the current method. `this` allows you to access data from a scope above your current scope.

> MDN Documentation [here](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)

 ### Explanation

  The `makeNoise` method isn't working because they use an **arrow function** while using `this`. With **arrow functions**, they inhereit their `this` from their **parent scope**, so instead of accessing data inside the object, we're now outside the scope of the object, thus the data inside the object is private, and `undefined` is returned.
