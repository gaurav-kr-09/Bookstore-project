import banner from "../../../public/banner.png";

export default function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10 ">
        <div className='order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-32'>
          <div className='space-y-12'>
            <h1 className='text-4xl font-bold text-center md:text-start'>
              Hello, welcome here to learn something {" "}
              <span className='text-pink-500'>new everyday!!!</span>
            </h1>
            <p className="text-xl text-center md:text-start">
              Welcome to this simple book store project built by Gaurav Kumar. It is a
              basic full-stack application designed to manage books, explore collections,
              and demonstrate essential web development features. Stay tuned as it grows
              step by step into something bigger and better!
            </p>

            <div>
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
                <input type="email" placeholder="mail@site.com" required />
              </label>
              <div className="validator-hint hidden">
                Enter valid email address
              </div>
            </div>
          </div>
          <div className="text-center md:text-start">
            <button className="btn btn-secondary mt-3">
              Submit
            </button>
          </div>
        </div>
        <div className='order-1 w-full md:w-1/2 flex justify-center items-center '>
          <img src={banner} alt="Books" className="md:w-130 md:h-130 h-92 w-92" />
        </div>
      </div>
    </>
  )
}