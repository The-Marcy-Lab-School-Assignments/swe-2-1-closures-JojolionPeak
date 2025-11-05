// // // Feel free to use this space if you want!
// //   return {
// //     //pot guard clause
// //     addGrade(grade) {
// //       if (grade <= 100 && grade >= 0){
// //         grades.push(grade)
// //         return true;
// //       } else {
// //         return false;
// //       }
// //     },
// //     getAverage() {
// //         if (grades) {
// //             return 0
// //         } else {
// //             return grades.reduce((acc, curr) => acc + curr, 0) / grades.length
// //         }
// //     }
// //   }

// const createMarcyStudent = (student) => {
//   let assignments = 0
//   return {
//     addHomework(num) {
//       asignments += num
//     },
//     completeHomework(num) {
//       assignments -= num
//     },
//     numOfAssignments() {
//       let numOfHw = assignments
//       return numOfHw
//     }
//   }
// }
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
betty.makeNoise()
