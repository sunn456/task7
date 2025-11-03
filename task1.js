class Student {
    #visits = 0;
  
    constructor(name) {
      this.name = name;
    }
  
    displayInfo() {
      console.log(`Name: ${this.name}`);
    }
  
    incrementVisits() {
      this.#visits++;
    }
  
    get visits() {
      return this.#visits;
    }
  
    get fullName() {
      return this._fullName;
    }
  
    set fullName(value) {
      this._fullName = value;
    }
  
    static compareGrades(a, b) {
      if (a > b) return "a is higher";
      if (a < b) return "b is higher";
      return "equal";
    }
  }
  
  class GraduateStudent extends Student {
    constructor(name, thesisTitle) {
      super(name);
      this.thesisTitle = thesisTitle;
    }
  
    displayInfo() {
      super.displayInfo();
      console.log(`Thesis: ${this.thesisTitle}`);
    }
  
    #formatInfo() {
      return `${this.name} - ${this.thesisTitle}`;
    }
  
    showInfo() {
      console.log(this.#formatInfo());
    }
  }
  
  Array.prototype.avg = function() {
    return this.length ? this.reduce((a, b) => a + b) / this.length : 0;
  };

const s = new Student("Alice");
s.displayInfo();
s.incrementVisits();
console.log("Visits:", s.visits);

const g = new GraduateStudent("Bob", "AI Research");
g.displayInfo();
g.showInfo();

console.log("Compare:", Student.compareGrades(90, 85));
console.log("Average:", [2, 4, 6].avg());  