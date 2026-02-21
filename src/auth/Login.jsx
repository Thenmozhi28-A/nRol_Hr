import React from 'react'
import { useNavigate } from "react-router-dom";
import Logo from '../assets/logo.png';
import Main from '../assets/main.png';
import Input from '../components/Input';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Button from '../components/Button';
import bg from '../assets/bg.png';
import { LoginSchema } from '../validation/Yup';
import toast from "react-hot-toast";
import { RiLockPasswordLine } from "react-icons/ri";
import { CiMail } from "react-icons/ci";

const Login = () => {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(LoginSchema),
    })

    const navigate = useNavigate();

    // const onSubmit = (data) => {

    //     const storedUser = JSON.parse(localStorage.getItem("user"));

    //     if (storedUser && data.email === storedUser.email && data.password === storedUser.password) {
    //         alert("Login successful");
    //     } else {
    //         alert("Invalid email or password");
    //         return;
    //     }

    //     console.log("Login data:", data);

    //     navigate('/');
    // }

    const onSubmit = (data) => {

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (data.email === storedUser.email ) {
            toast.success("Login successful");
            setTimeout(() => navigate("/dashboard"), 1500);
        } else {
            toast.error("Invalid email");
        }
    };


    return (
        <div className='grid grid-cols-12 min-h-screen'>
            <div className='col-span-12 lg:col-span-6 p-3 min-h-screen flex flex-col justify-center items-center'>
                <img src={Logo} alt="Login Image" className='w-30 lg:w-50 mb-4 lg:mb-8' />
                <div className='gap-2 lg:gap-4 flex flex-col'>
                    <p className='text-[#212529] text-xl md:text-3xl 2xl:text-4xl font-medium text-center'>Welcome to the NROL HR Panel</p>
                    <p className='text-[#868E96] text-xs md:text-sm xl:text-lg 2xl:text-xl font-light text-center'>Manage companies, users, plans, and system-wide settings all in one place</p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col items-center'>
                    <div className='mt-5 md:mt-6 lg:mt-7 w-70 md:w-90 lg:w-100 xl:w-120  flex flex-col justify-center items-center gap-4 lg:gap-5 '>

                         <Input
                            label="Enter Your Email"
                            name="email"
                            type="text"   
                            placeholder="Enter Your Email"    
                            register={register}
                            errors={errors}
                            icon={<CiMail size={20} className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400" />}
                        />

                        <Input
                            label="Enter Your Password"
                            name="password"
                            type="password"
                            placeholder="Enter Your password"
                            register={register}
                            errors={errors}
                            icon={<RiLockPasswordLine size={20} className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400" />}
                        />

                        <Button
                            type="submit"
                            className="w-70 md:w-70 xl:w-100  bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] text-white text-sm lg:text-lg font-medium py-3 rounded-lg cursor-pointer"
                            text="Login"
                        />                    
                        </div>

                </form>

                <div className='mt-4 lg:mt-6'>
                    <p className='text-sm lg:text-lg 2xl:text-xl text-[#696B78]'>Already have an account? <span className='text-[#155F38] cursor-pointer font-medium' onClick={() => navigate("/")}>Sign Up</span></p>
                </div>
            </div>
            <div className='hidden lg:flex col-span-6 relative'>

                <img
                    src={bg}
                    alt="Background"
                    className='absolute inset-0 w-full h-full object-cover'
                />
                <div className='relative z-10 flex flex-col items-center justify-center w-full text-center px-10'>
                    <img src={Main} alt="Logo" className='w-100' />

                    <p className='text-white text-3xl 2xl:text-4xl font-bold'>
                        Welcome to <span className='text-[#155F38]'>NROL</span>
                    </p>

                    <p className='text-white text-xs xl:text-lg 2xl:text-xl mt-5'style={{lineHeight:"1.5"}}>
                        Hiring tech talent ? To recruit the best , you ‘ ll  need to have a world-class<br />employer brand. To make your job easier , we ‘ve created the complete<br />guide on how to build a tech talent brand
                    </p>
                </div>
            </div>

        </div>
    )
}

export default Login