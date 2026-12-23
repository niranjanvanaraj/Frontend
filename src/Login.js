import React from 'react'
import { useState } from 'react'
import './Login.css'
import Paper from '@mui/material/Paper';

const Login = () => {
    const [number, setNumber] = useState('')
    return (
        <div>
            <div className='login_container'>
                <Paper elevation={4} className='login_paper'>
                    <h1>Login / Signup</h1>
                    Enter your mobile number to login or signup<br /><br />
                    <label>Mobile Number</label><br />
                    <input className='login_input' type="text"
                        placeholder="Enter mobile number" 
                        onChange={(e) => setNumber(e.target.value)}
                    /><br />
                    <button className="send_otp">Send OTP</button>
                    <div className="login_footer">
                        by signing up, you agree to our terms & conditions and privacy policy
                    </div>
                </Paper>
            </div>
        </div>
    )
}

export default Login
