import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password
    }

    await axios.post("http://localhost:3000/user/login", userInfo)
    .then((res) => {
      console.log(res.data)
      if ((res.data)) {
        toast.success('Login successful');
        document.getElementById("my_modal_3").close();

        setTimeout(() => {
          window.location.reload();
          localStorage.setItem("Users", JSON.stringify(res.data.user));
        }, 1000)
      }
    }).catch((err) => {
      if (err.response) {
        console.log(err);
        toast.error("Error:" + err.response.data.message);
        setTimeout(() => {}, 2000)
      }
    });

    {location.pathname === "/signup" && navigate("/")}
}

return (
  <dialog id="my_modal_3" className="modal">
    <form
      className="modal-box dark:bg-gray-900 dark:text-white"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div >
        <button
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          type="button"
          onClick={() => {
            document.getElementById("my_modal_3").close();
            navigate("/")
          }}
        >
          ✕
        </button>

        <h3 className="font-bold text-lg">Login</h3>

        <div className="mt-2 space-y-1">
          <p>Email</p>
          <label className="input validator w-full dark:bg-gray-900 dark:text-white">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
            </svg>
            <input
              type="email"
              placeholder="mail@site.com"
              required {...register("email", { required: true })}
            />
            {errors.emailRequired && <span>This field is required</span>}
          </label>
          <div className="validator-hint hidden">Enter valid email address</div>
        </div>

        <div className="mt-2 space-y-1">
          <p>Password</p>
          <label className="input validator w-full dark:bg-gray-900 dark:text-white">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <path
                  d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                ></path>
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
        <div className="flex justify-around mt-4">
          <button type="submit" className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200 cursor-pointer">Login</button>
          {location.pathname !== "/signup" &&
            <p>
              Not registerd ?{" "}
              <Link
                to="/signup"
                className="underline text-blue-500 cursor-pointer hover:text-blue-600"
              >
                Signup
              </Link>
            </p>
          }
        </div>
      </div>
    </form>
  </dialog>
)
}