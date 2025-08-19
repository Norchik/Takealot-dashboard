import { useState } from 'react'
import { useNavigate, Link } from "react-router";
import { Button, Input, message } from 'antd'
import axios from 'axios'

const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [messageApi, contextHolder] = message.useMessage();

    const onFinish = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)

            const payload = {
                email: email,
                password: password
            }

            const response = await axios.post(`http://ecommerce.reworkstaging.name.ng/v2/merchants/login`,
                payload
            )
            console.log(payload);

            navigate('/dashboard')
            console.log(response);

            const merchant_id = response?.data?.id
            console.log(merchant_id);

            //   Save the merchant ID (this is crucial!)
            localStorage.setItem('merchantId', merchant_id);

        } catch (error) {
            console.log(error);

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

export default Login


