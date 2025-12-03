// auth-app/components/LoginClient.tsx
"use client";
import axios, { AxiosResponse, AxiosError } from 'axios';
import React, { useState, FormEvent, ChangeEvent } from 'react';
import { Dictionary } from '@/lib/get-translations'; // Import the type

// --- CONFIGURATION ---
const AUTH_API_URL: string = "https://api.auth.localtest.me:7295/api/Auth/login"; 
const OTP_VERIFY_API_URL: string = 'https://api.auth.localtest.me:7295/api/Auth/verify-otp';
const DEFAULT_REDIRECT_URL: string = '/';


type LoginClientProps = {
    dict: Dictionary; // 🔑 Dictionary passed from the Server Component
    initialUsername?: string;
    redirectTarget: string;
};

export default function LoginClient({ dict, redirectTarget }: LoginClientProps): React.ReactElement {
    
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [otpCode, setOtpCode] = useState<string>(''); 
    const [message, setMessage] = useState<string>('');
    const [isOtpRequired, setIsOtpRequired] = useState(false); 


    // --- STEP 1: PASSWORD LOGIN ---
    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage(dict.status_authenticating); // 🔑 Localized message

        try {
            const response: AxiosResponse = await axios.post(
                AUTH_API_URL,
                { username, password },
                { withCredentials: true }
            );

            // 202 Accepted: OTP is required
            if (response.status === 202) {
                const data = response.data;
                setMessage(data.message || dict.status_otp_sent); // 🔑 Localized message
                setIsOtpRequired(true);
                setUsername(data.username || username); 
                return;
            }

            // 200 OK: Standard login success (2FA was off)
            if (response.status === 200) {
                setMessage(dict.status_login_success); // 🔑 Localized message
                window.location.href = redirectTarget; 
            }

        } catch (error) {
            console.error('Login error:', error);
            const err = error as AxiosError<{ message?: string }>;
            const msg = err.response?.data?.message || err.response?.data?.toString() || err.message;
            setMessage(`${dict.status_login_failed_prefix} ${msg}`); // 🔑 Localized prefix
        }
    };
    
    // --- STEP 2: OTP VERIFICATION ---
    const handleVerifyOtp = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage(dict.status_verifying); // 🔑 Localized message

        try {
            const response: AxiosResponse = await axios.post(
                OTP_VERIFY_API_URL,
                { username, otpCode },
                { withCredentials: true } 
            );

            if (response.status === 200) {
                setMessage(dict.status_verification_success); // 🔑 Localized message
                window.location.href = redirectTarget; 
            }

        } catch (error) {
            console.error('Verification error:', error);
            const err = error as AxiosError;
            const msg = err.response?.data?.toString() || err.message;
            setMessage(`${dict.status_verification_failed_prefix} ${msg}`); // 🔑 Localized prefix
        }
    };


    const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>): void => { setUsername(e.target.value); };
    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>): void => { setPassword(e.target.value); };
    const handleOtpChange = (e: ChangeEvent<HTMLInputElement>): void => { setOtpCode(e.target.value); };


    // --- RENDER FUNCTIONS ---
    const renderOtpForm = () => (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{dict.otp_heading}</h2> {/* 🔑 Localized */}
            
            <p className="text-sm text-green-600 dark:text-green-400 font-semibold">{message}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
                {dict.otp_sent_message} <span className="font-mono text-indigo-600">{username}</span>. {/* 🔑 Localized */}
            </p>
            
            <div>
                <input
                    type="text"
                    placeholder={dict.otp_placeholder} // 🔑 Localized
                    value={otpCode}
                    onChange={handleOtpChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-800 dark:text-white"
                />
            </div>
            
            <div className="flex justify-between items-center pt-2">
                <button 
                    type="submit" 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                    {dict.verify_otp_button} {/* 🔑 Localized */}
                </button>
                <button 
                    type="button" 
                    onClick={() => { setIsOtpRequired(false); setOtpCode(''); setMessage(''); }} 
                    className="w-1/3 ml-4 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition duration-200"
                >
                    {dict.back_button} {/* 🔑 Localized */}
                </button>
            </div>
        </form>
    );

    const renderLoginForm = () => (
        <form onSubmit={handleLogin} className="space-y-4">
            <p className="text-sm text-red-500 dark:text-red-400">{message}</p>
            
            <div>
                <input
                    type="text"
                    placeholder={dict.username_placeholder} // 🔑 Localized
                    value={username}
                    onChange={handleUsernameChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-800 dark:text-white"
                />
            </div>
            
            <div>
                <input
                    type="password"
                    placeholder={dict.password_placeholder} // 🔑 Localized
                    value={password}
                    onChange={handlePasswordChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-800 dark:text-white"
                />
            </div>
            
            <button 
                type="submit" 
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
            >
                {dict.login_button} {/* 🔑 Localized */}
            </button>
        </form>
    );

    return (
        // Wrapper div is needed for the Client Component content
        <>
            <div className="text-center">
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{dict.login_title}</h1> {/* 🔑 Localized */}
                {redirectTarget !== DEFAULT_REDIRECT_URL && (
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        {dict.login_subtitle_continue} <code className="text-indigo-600 dark:text-indigo-400">{decodeURIComponent(redirectTarget)}</code> {/* 🔑 Localized */}
                    </p>
                )}
            </div>
            
            {/* Conditional Rendering */}
            {isOtpRequired ? renderOtpForm() : renderLoginForm()}
        </>
    );
}