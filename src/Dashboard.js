// Dashboard.js (Updated)

import { supabase } from './supabaseClient';
import { useNavigate } from 'react-router-dom';
import React, { useState, useRef } from 'react';

function Dashboard({ session }) {
    const navigate = useNavigate();
    const [processing, setProcessing] = useState(false); // Changed from 'uploading' for clarity
    const [message, setMessage] = useState('');
    const [file, setFile] = useState(null);
    const [password, setPassword] = useState(''); // State for the PDF password
    const fileInputRef = useRef(null);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/'); 
    };

    const handleFileSelect = (e) => {
        if (e.target.files.length > 0) {
            setFile(e.target.files[0]);
            setMessage(`File selected: ${e.target.files[0].name}`);
        } else {
            setFile(null);
            setMessage('No file selected.');
        }
    };

    // This is the main function that now handles the entire process
    const handleImportProcess = async () => {
        if (!file) {
            setMessage('Please select a file first.');
            return;
        }
        if (!password) {
            setMessage('Please enter the file password.');
            return;
        }

        setProcessing(true);
        setMessage('Step 1/3: Uploading file...');

        const user = session.user;
        const filePath = `users/${user.id}/${Date.now()}_${file.name}`;

        try {
            // STEP 1: Upload the file
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('cas-uploads') // Ensure this is your bucket name
                .upload(filePath, file);

            if (uploadError) throw uploadError;
            
            setMessage('Step 2/3: File uploaded. Processing data...');

            // STEP 2: Invoke the Edge Function to parse the file
            const { data: functionResponse, error: functionError } = await supabase.functions.invoke('process-cas', {
                body: {
                    filePath: filePath,
                    password: password
                }
            });

            if (functionError) {
                 // Try to get a more specific error message from the function response
                const errorMessage = functionError.context?.msg || functionError.message;
                throw new Error(`Function error: ${errorMessage}`);
            }

            // STEP 3: Success!
            setMessage(`Step 3/3: ${functionResponse.message}`);
            
            // Cleanup form state
            setFile(null);
            setPassword('');
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }

        } catch (error) {
            console.error('Import Process Error:', error);
            setMessage(`Error: ${error.message}`);
            // Optional: If the function fails, you might want to delete the uploaded file
            // await supabase.storage.from('cas-uploads').remove([filePath]);
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div style={{ width: '600px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Welcome to Your Dashboard</h2>
            <p>You are logged in as: <strong>{session.user.email}</strong></p>
            
            <div style={{ padding: '20px', border: '1px dashed #ddd', margin: '20px 0' }}>
                <h3>Upload Consolidated Account Statement (CAS)</h3>
                <p>Upload your password-protected PDF file from CAMS or KFintech.</p>
                
                {/* File Input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf" // Limiting to PDF for now
                    onChange={handleFileSelect}
                    disabled={processing}
                />
                
                {/* Conditionally render password input only after a file is selected */}
                {file && (
                    <div style={{ marginTop: '15px' }}>
                        <label htmlFor="password">Statement Password:</label><br/>
                        <input
                            id="password"
                            type="password"
                            placeholder="Usually your PAN in uppercase"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={processing}
                            style={{ padding: '8px', marginTop: '5px' }}
                        />
                    </div>
                )}
                
                {/* Upload Button */}
                <button 
                    onClick={handleImportProcess}
                    disabled={processing || !file || !password}
                    style={{ padding: '10px 15px', background: 'navy', color: 'white', border: 'none', marginTop: '20px' }}
                >
                    {processing ? 'Processing...' : 'Start Import'}
                </button>

                {/* Status Message */}
                <p style={{ marginTop: '15px', color: processing ? 'orange' : 'green' }}>
                    {message}
                </p>
            </div>
            
            <button onClick={handleLogout} style={{ padding: '10px', background: 'red', color: 'white', border: 'none', marginTop: '20px' }}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;
