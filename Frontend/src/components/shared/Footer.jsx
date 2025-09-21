export default function Footer() {
  return (
    <div>
      <hr className="text-gray-300" />
      <footer className="footer footer-horizontal footer-center text-base-content rounded p-10 dark:bg-slate-900 dark:text-white">
        <nav className="grid grid-flow-col gap-4">
          <a href="https://gauravkumar.online/" target="_blank" className="link link-hover">About me</a>
          <a href="https://gauravkumar.online/contacts" target="_blank" className="link link-hover">Contact</a>
          <a href="https://gauravkumar.online/skills" target="_blank" className="link link-hover">Skills</a>
          <a href="https://gauravkumar.online/projects" target="_blank" className="link link-hover">Projects</a>
        </nav>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a href="https://www.linkedin.com/in/gaurav-kumar-0087a428a/" target="_blank">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current">
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.849-3.037-1.851 0-2.134 
                    1.445-2.134 2.939v5.667H9.356V9h3.414v1.561h.049c.476-.9 
                    1.637-1.849 3.368-1.849 3.598 0 4.264 2.368 4.264 
                    5.452v6.288zM5.337 7.433c-1.144 0-2.069-.926-2.069-2.069 
                    0-1.144.925-2.069 2.069-2.069s2.069.925 
                    2.069 2.069c0 1.143-.925 2.069-2.069 
                    2.069zM6.814 20.452H3.861V9h2.953v11.452zM22.225 
                    0H1.771C.792 0 0 .771 0 1.723v20.555C0 23.229.792 
                    24 1.771 24h20.451C23.2 24 24 23.229 24 
                    22.278V1.723C24 .771 23.2 0 22.225 0z"
                />
              </svg>
            </a>
            <a href="https://github.com/gaurav-kr-09" target="_blank">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current">
                <path
                  d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 
                    3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 
                    0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.745.083-.729.083-.729 
                    1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 
                    0-1.31.47-2.38 1.236-3.22-.124-.303-.535-1.523.117-3.176 
                    0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3-.405c1.02.005 2.045.138 3 
                    .405 2.29-1.552 3.295-1.23 3.295-1.23.653 1.653.242 2.873.12 3.176.77 
                    .84 1.234 1.91 1.234 3.22 0 4.61-2.805 5.625-5.475 5.92.43.37.81 
                    1.096.81 2.21 0 1.595-.015 2.877-.015 3.27 0 .322.216.694.825.576 
                    4.765-1.585 8.2-6.082 8.2-11.384 0-6.627-5.373-12-12-12z"
                />
              </svg>
            </a>
            <a href="https://x.com/gaurav_kr_09?t=fmr_OHlX9c4sL3bBbRxwLw&s=08" target="_blank">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current">
                <path
                  d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
              </svg>
            </a>            
          </div>
        </nav>
        <aside>
          <p>Copyright © {new Date().getFullYear()} - All right reserved by Thakur Gaurav Kumar</p>
        </aside>
      </footer>
    </div>
  )
}
