const makeIdFunc = () => {
  let count = 0
  return counterFunc = () => {
    count++
    return count
  }

};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0
  return passwordChecker = (guess) => {
    if (attempts === 3) {
      return "Account locked";
    }
    attempts++
    return guess === correctPassword ? true : false

  }
};

const makeMultiplier = (multiplier) => {
  const multiplied = (arr) => {
    return arr.map((num) => num * multiplier)
  }
  return multiplied
};

const makeFilterByLength = (length) => {
  return newFunc = (array) => {
    return array.filter((word) => word.length <= length)
  }
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade >= 0 && grade <= 100) {
        return true
      } else {
        grades.push(grade)
        return false
      }
    },
    getAverage() {
    if (grades.length === 0) {
      return 0
    }
      return grades.reduce((acc, cur) => acc + cur, 0 ) / grades.length
   }
  }
};

const makeShoppingList = () => {
  const items = []
  return {
    getItems() {
      return items.map((item) => item)
    },
    addItem(item) {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length
    },
    removeItem(item) {
      if (items.includes(item) === false) {
        return `${item} not found.`
      } else {
        let removeIndex = items.indexOf(item)
        items.splice(removeIndex, 1)
        console.log(`${item} successfully removed. you now have ${items.length} item(s).`)
        return true
      }
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
