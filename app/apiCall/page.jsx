"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const ApiCall = () => {
    const [response, setResponse] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // GET API
    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = () => {
        axios
            .get("http://localhost:3000/api/users")
            .then((res) => {
                setResponse(JSON.stringify(res.data, null, 2));
            })
            .catch((err) => console.log(err));
    };

    // POST API
    const addNewUser = () => {
        axios
            .post("http://localhost:3000/api/users", {
                name,
                email,
            })
            .then((res) => {
                setResponse(JSON.stringify(res.data, null, 2));
                setName("");
                setEmail("");
            })
            .catch((err) => console.log(err));
    };

    // PUT API
    const updateUser = () => {
        axios
            .put("http://localhost:3000/api/users", {
                name,
                email,
            })
            .then((res) => {
                setResponse(JSON.stringify(res.data, null, 2));
                setName("");
                setEmail("");
            })
            .catch((err) => console.log(err));
    };

    // DELETE API
    const deleteUser = () => {
        axios
            .delete("http://localhost:3000/api/users")
            .then((res) => {
                setResponse(JSON.stringify(res.data, null, 2));
            })
            .catch((err) => console.log(err));
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
            <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-8">
                <h1 className="text-3xl font-bold text-center mb-8 ">
                    Next.js API Testing
                </h1>

                {/* Inputs */}
                <div className="space-y-4 mb-6">
                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border p-3 rounded-lg outline-none placeholder:text-black text-black"
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border p-3 rounded-lg outline-none placeholder:text-black"
                    />
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    <button
                        onClick={getUsers}
                        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
                    >
                        GET API
                    </button>

                    <button
                        onClick={addNewUser}
                        className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
                    >
                        POST API
                    </button>

                    <button
                        onClick={updateUser}
                        className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600"
                    >
                        PUT API
                    </button>

                    <button
                        onClick={deleteUser}
                        className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
                    >
                        DELETE API
                    </button>
                </div>

                {/* Response */}
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto">
                    <h2 className="text-xl font-semibold mb-3">Response:</h2>
                    <pre>{response}</pre>
                </div>
            </div>
        </div>
    );
};

export default ApiCall;