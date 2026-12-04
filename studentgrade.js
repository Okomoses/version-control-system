
/** 1). creatr new repository on github,
 *  2). open an IDEs ansd open new terminal, 
 * 3). cd: to root folder, git init: to create/initialize .git folder "tracking all the branches created" inside the root folder, ls: to see all files in the root folder, 
 * 4). ls -ah: to see/tracks all the project files in the .git folder 
 * 5). git add app.js: to add specific file/files in .git folder to stage to enable tracking by github, 
 * 6). git status: "new file added 'app.js' to see/check the result of the work/state changes, 
 * 7). NOW utilize source control externsion 'NOTE: the state changes can be remove or add from source control extension or command line, 
 * 8). git commit -m: 'first code i wrote'. and it will commit the changes ready for publsihing, but if its been published now the code will have nowhere to go, 
 * 9). git remote add origin https://github.com/Okomoses/dsa-sa-class.git: to add file in .git folder to github repository, CLICK ENTER 
 * 10). git remote -v: to see the remote/origin that is tracking the local files changes, 
 * 11). git branch: "main branch by default" to see the list of branch (this help to see version of the code in main branch), 
 * 12). git -m main: to change/set main branch as master branch so as to see the version of the code in master branch, 
 * 13). git branch testing-git: to create new branch and run git branch: command again to see the version of the code in the branch "main or master", 
 * 14).  git commit -m: 'main list (version of the code) updated' and then add to stage, commit the changes ready for publsihing on github repository 
 * 15). git push -u origin main: to push the updated version of the code to online github repository to make it public  */


const PASS_MARK = 60;

function calculateAverage(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    throw new Error("Scores must be a non-empty array of numbers.");
  }

  const total = scores.reduce((sum, score) => {
    if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
      throw new Error(`Invalid score: ${score}. Scores must be numbers between 0 and 100.`);
    }
    return sum + score;
  }, 0);

  return Number((total / scores.length).toFixed(2));
}

function determineGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= PASS_MARK) return "D";
  return "F";
}

function createStudent({ name, studentClass, age, scores }) {
  const average = calculateAverage(scores);
  const grade = determineGrade(average);
  const passed = average >= PASS_MARK;

  return {
    name,
    class: studentClass,
    age,
    scores,
    average,
    grade,
    status: passed ? "Passed" : "Failed",
  };
}

// Example usage
const students = [
  createStudent({
    name: "Alice Johnson",
    studentClass: "10A",
    age: 15,
    scores: [78, 85, 92, 64],
  }),
  createStudent({
    name: "Bob Smith",
    studentClass: "10A",
    age: 16,
    scores: [52, 48, 61, 55],
  }),
];

for (const student of students) {
  console.log(
    `${student.name} (Class: ${student.class}, Age: ${student.age}) | ` +
    `Scores: [${student.scores.join(", ")}] | ` +
    `Average: ${student.average} | Grade: ${student.grade} | Result: ${student.status}`
  );
}