let student={
    personal_details:
    {
        name: "Lakshmi Krishna",
        age: 20,
        gender: "Female"
    },

    academic_details:{  rollNo: 101,
        course: "B.Tech CSE",
        cgpa: 8.45
    },

    address: {
        city: "Palakkad",
        state: "Kerala",
        pincode: 678001
    }
};


console.log("Name =", student.personal_details.name);
console.log("Age =", student.personal_details.age);
console.log("Course =", student.academic_details.course);
console.log("CGPA =", student.academic_details.cgpa);
console.log("City =", student.address.city);
console.log("State =", student.address.state);