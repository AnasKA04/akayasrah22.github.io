function validateForm() {
    let fullName = document.forms["contactForm"]["fullName"].value.trim();
    let email = document.forms["contactForm"]["email"].value.trim();
    let country = document.forms["contactForm"]["country"].value.trim();
    let comments = document.forms["contactForm"]["comments"].value.trim();
    if (fullName === "" || email === "" || country === "" || comments === "") {
        alert("Please fill in all fields before submitting.");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}