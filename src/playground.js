// Feel free to use this space if you want!
  return {
    //pot guard clause
    addGrade(grade) {
      if (grade <= 100 && grade >= 0){
        grades.push(grade)
        return true;
      } else {
        return false;
      }
    },
    getAverage() {
        if (grades) {
            return 0
        } else {
            return grades.reduce((acc, curr) => acc + curr, 0) / grades.length
        }
    }
  }
