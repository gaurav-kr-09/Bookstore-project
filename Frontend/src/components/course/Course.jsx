import Cards from "../shared/Cards";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Course() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const response = await axios.get("http://localhost:3000/book");
        setBooks(response.data);
      } catch (e) {
        console.log("Error occured:", e)
      }
    }
    getBook();
  }, []);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-16 pt-12 items-center justify-center text-center" >
          <h1 className="text-2xl md:text-4xl ">
            We are delighted to have you
            <span className="text-pink-500" > here :)</span>
          </h1>
          <p className='mt-12'>
            Explore a variety of courses in this project created by Gaurav Kumar. Each course is designed to help you learn step by step, practice real examples, and build your fullstack skills. Dive in, experiment, and gradually level up your development journey with hands-on experience, gaining practical knowledge, improving problem-solving abilities, and preparing yourself for real-world projects.
          </p>
          <Link to="/">
            <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 mt-6">
              Back
            </button>
          </Link>
        </div>

        <div className="flex justify-center">
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-7
          ">
            {books.map(item => (
              <Cards key={item._id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}