import React from "react";

export const users = [
    {
        username: "ENES",
        password: "1"
    },
    {
        username: "BANU",
        password: "2"
    }
]

function Login() {
    return (
        <div>
            <div>
                <p>KULLANICI ADINIZ:</p>
                <input type="text" />
            </div>
            <div>
                <p>ŞİFRENİZ:</p>
                <input type="text" />
            </div>
            <div>
                <button>GİRİŞ YAP</button>
            </div>
        </div>
    )
}

export default Login