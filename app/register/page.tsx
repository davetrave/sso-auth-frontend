"use client";
import React, { useState, FormEvent, ChangeEvent } from 'react';

// Define the interface for the registration data structure
interface RegistrationData {
    FName: string;
    LName: string;
    Email: string;
    Position: string;
    Password: string;
    UserRoleId: number;
    
}

export default function RegisterPage(): React.ReactElement {
    const [formData, setFormData] = useState<RegistrationData>({
        FName: '',
        LName: '',
        Email: '',
        Position: '',
        Password: '',
        UserRoleId: 1,
    });
    const [message, setMessage] = useState<string>('');

    // URL for the C# AuthServer API Register endpoint
    const registerApiUrl: string = 'https://api.auth.localtest.me:7295/api/Auth/register';

    // Handler for all input changes
    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage('Attempting registration...');

        try {
            const response: Response = await fetch(registerApiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
                // Registration typically doesn't need credentials, but good practice for API consistency
                credentials: 'omit',
            });

            if (response.ok) {
                // Parse the response to get the newly created user object (or check for a specific success status)
                const userResult = await response.json();
                
                setMessage(`Registration successful! Your generated username is: ${userResult.username}. You can now log in.`);
                
                // Clear the form data upon success
                setFormData({
                    FName: '',
                    LName: '',
                    Email: '',
                    Position: '',
                    Password: '',
                    UserRoleId: 1
                });

            } else {
                // Attempt to read error message from the server response body
                const errorText = await response.text();
                setMessage(`Registration Failed: ${errorText || response.statusText}`);
            }
        } catch (error) {
            console.error('Registration error:', error);
            setMessage('Network error. Check API server status.');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>User Registration</h1>
            <form onSubmit={handleRegister} style={{ maxWidth: '400px' }}>
                
                <input
                    type="text"
                    name="FName"
                    placeholder="First Name"
                    value={formData.FName}
                    onChange={handleChange}
                    required
                    style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
                />
                <input
                    type="text"
                    name="LName"
                    placeholder="Last Name"
                    value={formData.LName}
                    onChange={handleChange}
                    required
                    style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
                />
                <input
                    type="email"
                    name="Email"
                    placeholder="Email"
                    value={formData.Email}
                    onChange={handleChange}
                    required
                    style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
                />
                <input
                    type="text"
                    name="Position"
                    placeholder="Position"
                    value={formData.Position}
                    onChange={handleChange}
                    required
                    style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
                />
                <input
                    type="password"
                    name="Password"
                    placeholder="Password"
                    value={formData.Password}
                    onChange={handleChange}
                    required
                    style={{ marginBottom: '20px', width: '100%', padding: '8px' }}
                />
                
                <button type="submit" style={{ padding: '10px 15px', width: '100%' }}>Register</button>
            </form>
            <p style={{ marginTop: '20px' }}>{message}</p>
            <p style={{ marginTop: '20px' }}>
                Already have an account? <a href="/login">Go to Login</a>
            </p>
        </div>
    );
}