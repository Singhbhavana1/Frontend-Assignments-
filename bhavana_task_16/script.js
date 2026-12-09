
// Array of student objects
let students = [
    {
        name: "Bhavana Singh",
        marks: 92,
        class: "10th",
        address: "Mumbai"
    },
    {
        name: "Govind Raina",
        marks: 88,
        class: "12th",
        address: "Pune"
    },
    {
        name: "Vishal Raina",
        marks: 76,
        class: "9th",
        address: "Delhi"
    },
    {
        name: "Neha Singh",
        marks: 95,
        class: "11th",
        address: "Ahmedabad"
    },
    {
        name: "Bhavana Govind",
        marks: 81,
        class: "10th",
        address: "Jaipur"
    },
    {
        name: "Anjali Gupta",
        marks: 90,
        class: "12th",
        address: "Nashik"
    }
];


// Get HTML elements
let studentContainer = document.getElementById("studentContainer");
let searchInput = document.getElementById("searchInput");


// Function to display student cards
function displayStudents(studentList) {

    if (studentList.length === 0) {
        studentContainer.innerHTML =
            '<p class="no-results">No students found.</p>';
        return;
    }

    let studentCards = studentList.map(function(student) {

        return `
            <div class="student-card">
                <h2>${student.name}</h2>
                <p><strong>Marks:</strong> ${student.marks}</p>
                <p><strong>Class:</strong> ${student.class}</p>
                <p><strong>Address:</strong> ${student.address}</p>
            </div>
        `;

    });

    studentContainer.innerHTML = studentCards.join("");
}


// Search students by name
searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let filteredStudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(searchValue);

    });

    displayStudents(filteredStudents);

});


// Display all students initially
displayStudents(students);
