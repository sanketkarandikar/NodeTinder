import validator from "validator";


export const validateSignupData = (req) => {
    const { firstName, lastName, emailId, age, gender, password } = req.body;
    if (!firstName || !emailId || !password) {
        throw new Error('Mandatory fields missing');
    }
    if (!validator.isEmail(emailId)) {
        throw new Error('Email is not valid');
    }
    if (!validator.isStrongPassword(password)) {
        throw new Error ('Please enter a strong password!');
    }

}

export const validateProfileData = (req) => Object.keys(req.body).every((item) => ['firstName', 'lastName', 'age', 'gender'].includes(item));
