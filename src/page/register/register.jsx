import axios from "axios";
import React, { useState } from 'react';
import { Input, Button, message } from 'antd'
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';

const Register = () => {

    const [first_name, setFirst_name] = useState('')
    const [last_name, setLast_name] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [store_name, setStore_name] = useState('')
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate();

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [messageApi, contextHolder] = message.useMessage();


    const handleSubmit = async (e) => {
        e.preventDefault();

        let hasError = false

        //reset errors
        setEmailError('');
        setPasswordError('');

        //validation
        if (!email || !email.includes("@")) {
            setEmailError('Please enter a valid email address')
            hasError = true
        }

        if (!password || password.length < 8) {
            setPasswordError("Password must be at least 8 characters")
            hasError = true
        }

        if (!first_name.trim()) {
            messageApi.open({
                type: "error",
                content: "First name is required",
            });
            hasError = true;
        }

        if (!last_name.trim()) {
            messageApi.open({
                type: "error",
                content: "Last name is required",
            });
            hasError = true;
        }
        if (hasError) return;

        setLoading(true);

        try {
            //prepare payload for API
            const payload = {
                first_name, last_name, email, phone, password, store_name, description
            }

            console.log(payload);
                    
            const response = await axios.post(`http://ecommerce.reworkstaging.name.ng/v2/merchants`,
                payload
            )
            console.log(response);

            // Get merchant data from response
            const merchantData = response.data.merchant || response.data; 
            console.log("Full response:", response.data);

    //         // Save the merchant ID (this is crucial!)
    //         localStorage.setItem('merchantId', merchantData.id || merchantData.merchant_id);
            
    //          // Save entire merchant object
    //   localStorage.setItem('merchantDetails', JSON.stringify(merchantData));

            //reset form
            setFirst_name('');
            setLast_name("");
            setEmail("");
            setPhone("");
            setPassword("");
            setStore_name("");
            setDescription("");

            messageApi.open({
                type: "success",
                content: "Registration successful, redirecting to login ",
            });

            navigate('/')

        } catch (error) {
            console.log(error);
            messageApi.open({
                type: "error",
                content: "Something went wrong during registration.",
            });

        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            {contextHolder}
            <form onSubmit={handleSubmit}>
                <p className='text-xs text-gray-700'>First Name</p>
                <Input type="text" placeholder='First name' className='border-b !border-gray-200 mt-4 w-87'
                    value={first_name} onChange={(e) => setFirst_name(e.target.value)}></Input>

                <p className='text-xs text-gray-700'>Last Name</p>
                <Input type="text" placeholder='First name' className='border-b !border-gray-200 mt-4 w-87'
                    value={last_name} onChange={(e) => setLast_name(e.target.value)}></Input>

                <p className='text-xs text-gray-700'>Email</p>
                <Input type="email" placeholder='Email' className='border-b !border-gray-200 mt-4 w-87'
                    value={email} onChange={(e) => setEmail(e.target.value)}></Input>
                {emailError && <p className="text-red-500 text-xs">{emailError}</p>}

                <p className='text-xs text-gray-700'>Phone</p>
                <Input type="number" placeholder='Phone' className='border-b !border-gray-200 mt-4 w-87'
                    value={phone} onChange={(e) => setPhone(e.target.value)}></Input>

                <p className='text-xs text-gray-700'>Store Name</p>
                <Input type="text" placeholder='Store name' className='border-b !border-gray-200 mt-4 w-87'
                    value={store_name} onChange={(e) => setStore_name(e.target.value)}></Input>

                <p className='text-xs text-gray-700'>Description</p>
                <Input type="text" placeholder='Description' className='border-b !border-gray-200 mt-4 w-87'
                    value={description} onChange={(e) => setDescription(e.target.value)}></Input>

                <p className='text-xs text-gray-700'>Password</p>
                <Input type="password" placeholder='Password' className='border-b !border-gray-200 mt-4 w-87'
                    value={password} onChange={(e) => setPassword(e.target.value)}></Input>
                {passwordError && <p className="text-red-500 text-xs">{passwordError}</p>}

                <div>
                    <Button className='mt-4 !rounded-none w-87 !bg-[#0b79bf]' type='primary' htmlType="submit" loading={loading} onClick={handleSubmit} >Register </Button>

                </div>
            </form>

        </div>
    )
}

export default Register
