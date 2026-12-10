
// ===================================
// QUIZNOVA - COMMON JAVASCRIPT
// ===================================


// GET DATA FROM LOCAL STORAGE
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}


// SAVE DATA TO LOCAL STORAGE
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


// GET CURRENT LOGGED-IN STUDENT
function getCurrentStudent() {
    return JSON.parse(localStorage.getItem("currentStudent"));
}


// CHECK STUDENT LOGIN
function checkStudentLogin() {
    const student = getCurrentStudent();

    if (!student) {
        window.location.href = "login.html";
    }
}


// STUDENT LOGOUT
function logoutStudent() {
    localStorage.removeItem("currentStudent");
    window.location.href = "login.html";
}


// ADMIN LOGOUT
function logoutAdmin() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
}


// GET ALL REGISTERED STUDENTS
function getAllStudents() {
    return getData("students");
}


// GET ALL QUIZ RESULTS
function getAllResults() {
    return getData("quizResults");
}


// CALCULATE QUIZ PERCENTAGE
function calculatePercentage(score, total) {
    if (total === 0) {
        return 0;
    }

    return Math.round((score / total) * 100);
}


// FORMAT DATE
function getCurrentDate() {
    return new Date().toLocaleDateString();
}


// DISPLAY WELCOME MESSAGE
function getWelcomeMessage() {
    const student = getCurrentStudent();

    if (student) {
        return "Welcome, " + student.name + "!";
    }

    return "Welcome to QuizNova!";
}
