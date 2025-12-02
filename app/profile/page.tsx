// auth-app/app/profile/page.tsx
"use client";
import axios, { AxiosResponse, AxiosError } from 'axios';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// --- CONFIGURATION ---
const AUTH_API_BASE_URL: string = 'https://api.auth.localtest.me:7295/api/Auth/';
const LOGOUT_API_URL: string = `${AUTH_API_BASE_URL}logout`;

interface EmployeeProfile {
    firstName: string;
    lastName: string;
    email: string;
    position: string;
    username: string;
    role: string;
    isOtpEnabled: boolean;
}

export default function ProfilePage() {
    const [profile, setProfile] = useState<EmployeeProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const router = useRouter();

    // --- FETCH PROFILE DATA ---
    const fetchProfile = async () => {
        setLoading(true);
        try {
            const response: AxiosResponse<EmployeeProfile> = await axios.get(
                `${AUTH_API_BASE_URL}get-profile`,
                { withCredentials: true }
            );
            setProfile(response.data);
            setMessage('');
        } catch (error) {
            console.error('Fetch Profile Error:', error);
            const err = error as AxiosError;
            if (err.response?.status === 401) {
                // If 401 Unauthorized, redirect to login
                router.push(`/login?returnUrl=${window.location.pathname}`);
            } else {
                setMessage('Failed to load profile. Please check API server or network.');
            }
        } finally {
            setLoading(false);
        }
    };

    // --- TOGGLE OTP SETTING ---
    const handleOtpToggle = async (newStatus: boolean) => {
        if (!profile) return;
        
        // Optimistic UI update
        setProfile(prev => prev ? { ...prev, isOtpEnabled: newStatus } : null);
        setMessage(`Updating OTP setting to ${newStatus ? 'ON' : 'OFF'}...`);

        try {
            const response: AxiosResponse<{ isOtpEnabled: boolean; message: string }> = await axios.post(
                `${AUTH_API_BASE_URL}enable-otp`,
                {isEnabled: newStatus}, // Sending the boolean status directly in the body
                { withCredentials: true }
            );

            setMessage(response.data.message);
        } catch (error) {
            console.error('OTP Toggle Error:', error);
            // Revert optimistic update on failure
            setProfile(prev => prev ? { ...prev, isOtpEnabled: !newStatus } : null);
            setMessage('Failed to update OTP setting. Please try again.');
        }
    };

    const handleLogout = async () => {
        setMessage('Logging out...');
        try {
            // Call the C# logout endpoint to delete the shared cookie
            await axios.post(
                LOGOUT_API_URL,
                {}, // Empty body
                { withCredentials: true }
            );

            // Redirect to the main dashboard or login page after successful logout
            router.push('/'); 

        } catch (error) {
            console.error('Logout Error:', error);
            setMessage('Logout failed. Please try clearing cookies manually.');
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                <p className="text-gray-700 dark:text-gray-300">Loading Profile...</p>
            </div>
        );
    }

    if (!profile) {
        return (
             <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                <p className="text-red-500 dark:text-red-400">{message || "Profile data unavailable."}</p>
            </div>
        );
    }

    // --- RENDER PROFILE ---
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
            <div className="w-full max-w-2xl bg-white dark:bg-gray-800 shadow-2xl rounded-xl p-8 space-y-8">
                
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white border-b pb-4 border-gray-200 dark:border-gray-700">
                    User Profile & Settings
                </h1>
                <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 text-sm flex items-center shadow-md"
                    >
                        🚪 Log Out
                </button>
                {/* Status Message */}
                {message && (
                    <div className={`p-3 rounded-lg text-sm font-medium ${message.includes('Failed') ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'}`}>
                        {message}
                    </div>
                )}
                
                {/* Profile Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                    <ProfileDetail label="Full Name" value={`${profile.firstName} ${profile.lastName}`} />
                    <ProfileDetail label="Username" value={profile.username} />
                    <ProfileDetail label="Email" value={profile.email} />
                    <ProfileDetail label="Position" value={profile.position} />
                    <ProfileDetail label="Role" value={profile.role} />
                </div>

                <div className="border-t pt-6 border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Security Settings</h2>

                    {/* OTP Toggle Section */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-inner">
                        <div className="flex flex-col">
                            <span className="text-lg font-medium text-gray-900 dark:text-white">
                                Two-Factor Authentication (2FA)
                            </span>
                            <span className={`text-sm ${profile.isOtpEnabled ? 'text-green-600' : 'text-red-500'} dark:text-gray-300`}>
                                Status: {profile.isOtpEnabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                        
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                checked={profile.isOtpEnabled}
                                onChange={(e) => handleOtpToggle(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-500 peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>
                    
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        When enabled, you will be required to enter a one-time code sent to your email during login.
                    </p>
                </div>
            </div>
        </div>
    );
}

// Helper component for displaying profile details cleanly
interface DetailProps {
    label: string;
    value: string;
}

const ProfileDetail: React.FC<DetailProps> = ({ label, value }) => (
    <div>
        <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</dt>
        <dd className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{value}</dd>
    </div>
);