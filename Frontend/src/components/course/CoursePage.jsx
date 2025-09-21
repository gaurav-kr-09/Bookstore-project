import Footer from "../shared/Footer";
import Navbar from "../shared/Navbar";
import Course from "./Course";

export default function CoursePage({theme, setTheme}) {
  return (
    <div>
      <Navbar  theme={theme} setTheme={setTheme}  />
      <Course />
      <Footer />
    </div>
  );
}
