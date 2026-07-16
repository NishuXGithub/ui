import { useState } from "react";
import EmailInput from "./email.input";
import PasswordInput from "./pwd.input";
import NumberInput from "./number.input";

function CreateUser() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [age, setAge] = useState("");

    return (
        <div style={{ padding: "20px" }}>
            <h2>Create User</h2>


            <EmailInput
                successEvent={(value) => console.log("Valid Email:", value)}
            />
            <br />

            <PasswordInput
                successEvent={(password) => {
                    console.log("Password valid:", password)
                }}
            />

            <br />

            <NumberInput
                label="Age"
                successEvent={(age) => {
                    console.log("Valid Age:", age);
                }}
            />

            <br />

            <button>Submit</button>
        </div>
    );
}

export default CreateUser;