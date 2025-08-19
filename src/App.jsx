
import './App.css';
import Login from './page/login/login';
import { Routes, Route } from 'react-router-dom';
import Register from './page/register/register';
import Dashboard from './page/dashboard/dashboard';
import Dash from './page/dashboard/dash';
import Merchant from './page/dashboard/merchant';
import Userregister from './page/register/userregister';
import Userlogin from './page/login/userlogin';
import User from './page/dashboard/user';
import Review from './page/dashboard/review';
import Ratings from './page/dashboard/ratings';
import Likes from './page/dashboard/likes';
import Products from './page/dashboard/products';
import Cart from './page/dashboard/cart';
import Categories from './page/dashboard/categories';

function App() {
  return (
    <div className="">
     

        <Routes>
                 <Route path="/" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                   <Route path="/dashboard" element={<Dashboard />} />
                   <Route path="/dash" element={<Dash />} />
                   <Route path="/userregister" element={<Userregister />} />
    <Route path="/userlogin" element={<Userlogin />} />
    <Route path="/user" element={<User />} />
    <Route path="/review" element={<Review />} />
    <Route path="/ratings" element={<Ratings />} />
     <Route path="/likes" element={<Likes />} />
      <Route path="/products" element={<Products />} />
       <Route path="/cart" element={<Cart />} />
        <Route path="/categories" element={<Categories />} />
                   <Route path="/merchant" element={<Merchant />} />
        </Routes>
     
    </div>
  );
}

export default App;

