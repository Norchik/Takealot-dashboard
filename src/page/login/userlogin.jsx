import { useState } from 'react'
import { useNavigate, Link } from "react-router";
import { Button, Input, message } from 'antd'
import axios from 'axios'


const Userlogin = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [messageApi, contextHolder] = message.useMessage();

    const onFinish = async (e) => {
        e.preventDefault()

        // Basic validation
        if (!email || !password) {
            messageApi.open({
                type: 'error',
                content: 'Please enter both email and password',
            });
            return;
        }

        try {
            setLoading(true)

            const payload = {
                email: email,
                password: password
            }

            const response = await axios.post(`http://ecommerce.reworkstaging.name.ng/v2/merchants/login`,
                payload
            )
            console.log(response);

            // Check if login was successful
            if (response.data && response.status === 200) {
                // Extract user data from response
                const userData = response.data.user || response.data;

                if (userData) {
                    messageApi.open({
                        type: 'success',
                        content: 'Login successful!',
                    });
                    setTimeout(() => {
                        navigate('/user');
                    }, 1000);

                } else {
                    // No user data in response
                    messageApi.open({
                        type: 'error',
                        content: 'Login failed: Invalid response from server',
                    });
                }
            } else {
                // Unsuccessful response
                messageApi.open({
                    type: 'error',
                    content: 'Login failed: Please check your credentials',
                });
            }

        } catch (error) {
            console.log(error);

            // Handle different types of errors
            if (error.response) {
                // Server responded with error status
                const statusCode = error.response.status;
                const errorMessage = error.response.data?.message || error.response.data?.error || 'Login failed';

                if (statusCode === 401) {
                    messageApi.open({
                        type: 'error',
                        content: 'Invalid email or password',
                    });
                } else if (statusCode === 404) {
                    messageApi.open({
                        type: 'error',
                        content: 'User not found. Please register first.',
                    });
                } else if (statusCode === 422) {
                    messageApi.open({
                        type: 'error',
                        content: 'Invalid input. Please check your details.',
                    });
                } else {
                    messageApi.open({
                        type: 'error',
                        content: errorMessage,
                    });
                }
            } else if (error.request) {
                // Network error
                messageApi.open({
                    type: 'error',
                    content: 'Network error. Please check your connection.',
                });
            } else {
                // Other errors
                messageApi.open({
                    type: 'error',
                    content: 'Something went wrong. Please try again.',
                });
            }

        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <form onSubmit={onFinish}>
                <p className='text-xs text-gray-700'>Email Address</p>
                <Input type="email" placeholder='Email address' className='border-b !border-gray-200 mt-4 w-87'
                    value={email} onChange={(e) => setEmail(e.target.value)}></Input>
                <p className='text-xs text-sky-500 flex justify-self-end mt-6'>Forgot Password?</p>

                <p className='text-xs text-gray-700'>Password</p>
                <Input type="password" placeholder='Password' className='border-b !border-gray-200 mt-4 w-87'
                    value={password} onChange={(e) => setPassword(e.target.value)}></Input>

                <div>
                    <Button className='mt-4 !rounded-none w-87 !bg-[#0b79bf]' type='primary' htmlType="submit" loading={loading}  >Login</Button>
                    <p>Dont have an account? <Link to='/register'> Register here</Link></p>
                </div>
            </form>
        </div>
    )
}

export default Userlogin