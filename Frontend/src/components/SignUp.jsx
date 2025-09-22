import Login from "./Login";
import Navbar from "./shared/Navbar";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function SignUp({theme, setTheme}) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password
    }

    await axios.post("http://localhost:3000/user/signup", userInfo)
      .then((res) => {
        console.log(res.data)
        if((res.data)){
          toast.success("Signup successfull");
          navigate("/");
          setTimeout(() => {
            window.location.reload();
          }, 1000)
        }
        localStorage.setItem("Users", JSON.stringify(res.data.user));
      }).catch((err) => {
        if(err.response){
          console.log(err);
          toast.error("Error:"+ err.response.data.message);
        }
      });
  }

  return (
    <>
      <div className=" invisible ">
        <Navbar theme={theme} setTheme={setTheme}  />
      </div>

      <div className="flex h-screen items-center justify-center dark:bg-gray-900">
        <form 
          className="border-2 border-gray-400 shadow-md p-6 rounded-md w-96 relative dark:bg-gray-900 dark:text-white"
          onSubmit={handleSubmit(onSubmit)}
        >
          <button 
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            onClick={() => navigate("/")} // goes back if user clicks X
          >
            ✕
          </button>

          <h3 className="font-bold text-lg mb-4 text-center">Signup</h3>

          {/* Name */}
          <div className="mt-2 space-y-1">
            <p>Name</p>
            <input 
              type="text" 
              placeholder="Enter your full name" 
              className="input dark:bg-gray-900 dark:text-white"
              required
              {...register("fullname", { required: true })}
            />
            {errors.fullnameRequired && <span>This field is required</span>} 
          </div>

          {/* Email */}
          <div className="mt-2 space-y-1">
            <p>Email</p>
            <label className="input validator w-full dark:bg-gray-900 dark:text-white ">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input 
                type="email" 
                placeholder="mail@site.com" 
                required 
                {...register("email", { required: true })}
              />
              {errors.emailRequired && <span>This field is required</span>} 
            </label>
            <div className="validator-hint hidden">Enter valid email address</div>
          </div>

          {/* Password */}
          <div className="mt-2 space-y-1">
            <p>Password</p>
            <label className="input validator w-full dark:bg-gray-900 dark:text-white">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                </g>
              </svg>
              <input
                type="password"
                required
                placeholder="Password"
                minLength="8"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                {...register("password", { required: true })}
              />
              {errors.passwordRequired && <span>This field is required</span>} 
            </label>
            <p className="validator-hint hidden">
              Must be more than 8 characters, including
              <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col items-center mt-6 space-y-3">
            <button className="bg-pink-500 text-white rounded-md px-4 py-2 hover:bg-pink-700 duration-200">
              Signup
            </button>
            <span>
              Already a user ? {" "}
              <button
                className="underline text-blue-500 cursor-pointer hover:text-blue-600"
                onClick={() => document.getElementById("my_modal_3").showModal()}
              >
                Login
              </button>{" "}
            </span>
          </div>
        </form>
      </div>
      <Login />
    </>
  )
}