import { useState } from "react";
import { useNavigate } from "react-router";
import { Button, Input } from "antd";
import axios from "axios";

const BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2";

const UserRegister = () => {
  const navigate = useNavigate();

  const [u_first_name, setUFirst] = useState("");
  const [u_last_name, setULast] = useState("");
  const [u_email, setUEmail] = useState("");
  const [u_phone, setUPhone] = useState("");
  const [u_password, setUPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault(); // prevent page reload
    setLoading(true);

    try {
       //prepare payload for API
const userpayload = {
        first_name: u_first_name,
        last_name: u_last_name,
        email: u_email,
        phone: u_phone,
        password: u_password,
      }

      const response = await axios.post(`${BASE_URL}/users`, userpayload);

      setResponse(response.data);

       // Get user data from response
            const userData = response.data.user || response.data; 
            console.log("Full response:", response.data);

            // Save the user ID (this is crucial!)
            localStorage.setItem('userId', userData.id || userData.user_id);
            
             // Save entire user object
      localStorage.setItem('userDetails', JSON.stringify(userData));

      navigate("/userlogin");
    } catch (err) {
      setResponse(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleRegister}
        className="bg-white p-6 rounded shadow w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Create User</h2>

        <Input
          placeholder="First Name"
          value={u_first_name}
          onChange={(e) => setUFirst(e.target.value)}
        />
        <Input
          placeholder="Last Name"
          value={u_last_name}
          onChange={(e) => setULast(e.target.value)}
        />
        <Input
          placeholder="Email"
          value={u_email}
          onChange={(e) => setUEmail(e.target.value)}
        />
        <Input
          placeholder="Phone"
          value={u_phone}
          onChange={(e) => setUPhone(e.target.value)}
        />
        <Input.Password
          placeholder="Password"
          value={u_password}
          onChange={(e) => setUPassword(e.target.value)}
        />

        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          className="w-full"
        >
          Register
        </Button>

        {response && (
          <div className="bg-gray-100 p-3 rounded mt-4">
            <pre className="text-sm">{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}
      </form>
    </div>
  );
};

export default UserRegister;