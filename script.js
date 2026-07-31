
let student;

let generateBtn = document.getElementById("generateBtn");
let deleteGradeBtn = document.getElementById("deleteGradeBtn");
let output = document.getElementById("output");

generateBtn.addEventListener("click", () => {


  let nameValue = document.getElementById("nameInput").value;
  let rollValue = document.getElementById("rollInput").value;
  let mathValue = Number(document.getElementById("mathInput").value);
  let scienceValue = Number(document.getElementById("scienceInput").value);
  let englishValue = Number(document.getElementById("englishInput").value);


  student = {
    name: nameValue,
    roll: rollValue,
    marks: {
      math: mathValue,
      science: scienceValue,
      english: englishValue
    },
    result: function () {
      return this.name + " (Roll No: " + this.roll + ") scored " +
        this.marks.math + " in Math, " + this.marks.science +
        " in Science and " + this.marks.english + " in English.";
    }
  };


  let average = (student.marks.math + student.marks.science + student.marks.english) / 3;


  if (average >= 80) {
    student.grade = "A";
  } else if (average >= 60) {
    student.grade = "B";
  } else {
    student.grade = "C";
  }

  renderOutput();
});

deleteGradeBtn.addEventListener("click", () => {
  if (student) {
    delete student.grade;
    renderOutput();
  }
});

let renderOutput = () => {
  if (!student) {
    output.innerHTML = "Please generate a profile first.";
    return;
  }

  let html = "<p>" + student.result() + "</p>";


  if (student.grade) {
    html += "<p>Grade: " + student.grade + "</p>";
  }

  output.innerHTML = html;
};
