function signupValidation(values) {
    let errors = {};

    
    let email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let password_pattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  
    if (!values.name || values.name.trim() === "") {
        errors.name = "Name is required";
    } else if (values.name.length < 2) {
        errors.name = "Name must be at least 2 characters long";
    }

  
    if (!values.email || values.email.trim() === "") {
        errors.email = "Email is required";
    } else if (!email_pattern.test(values.email)) {
        errors.email = "Email is not valid";
    }

    
    if (!values.password || values.password.trim() === "") {
        errors.password = "Password is required";
    } else if (!password_pattern.test(values.password)) {
        errors.password = "Password must be at least 8 characters long and contain at least one letter and one number";
    }

    return errors;
}

export default signupValidation;
