import * as Yup from "yup";

export const Schema = Yup.object().shape({

   firstName: Yup.string()
        .required("First Name is required")
        .min(2, "First Name must be at least 2 characters")
        .max(30, "First Name must be at most 30 characters"),
        
    lastName: Yup.string()
        .required("Last Name is required")
        .min(1, "Last Name must be at least 1 characters"),

    email: Yup.string() 
        .required("Email is required")
        .email("Email is invalid")
        .max(50, "Email must be at most 50 characters"),

    phoneNumber: Yup.string()
        .required("Phone Number is required")
        .matches(/^[0-9]+$/, "Phone Number must contain only digits")
        .min(10, "Phone Number must be at least 10 digits")
        .max(15, "Phone Number must be at most 15 digits"),

    })

    export const LoginSchema = Yup.object().shape({


        email: Yup.string()
            .required("Email is required")
            .email("Email is invalid")
            .max(50, "Email must be at most 50 characters"),

        password: Yup.string()
            .required("Password is required")
            .min(6, "Password must be at least 6 characters")
            .max(50, "Password must be at most 50 characters"),
    })
    