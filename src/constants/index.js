// import {
//   web,
//   frontend,
//   design,
//   backend,
//   fullStack,
//   cloud,
//   html,
//   css,
//   javascript,
//   reactjs,
//   formik,
//   redux,
//   mui,
//   tailwind,
//   scss,
//   nodejs,
//   expressjs,
//   mongodb,
//   mongoose,
//   git,
//   github,
//   EC2,
//   S3,
//   vscode,
//   ChatGPT,
//   chrome,
//   mongodbCompass,
//   postman,
//   ubuntu,
//   Impress,
//   e_commerce,
//   proConnectup,
//   portfolio,
// } from "../assets";

import shopImage from "../assets/mern.jpg";
import English from "../assets/full.webp";
import ProConn from "../assets/back.jpeg";

const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: require("../assets/web.png"),
  },
  {
    title: "React Developer",
    icon: require("../assets/frontend.png"),
  },
  {
    title: "Backend Developer",
    icon: require("../assets/backend.png"),
  },
  {
    title: "Full Stack Developer",
    icon: require("../assets/fullStack.png"),
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: require("../assets/tech/html.png"),
  },
  {
    name: "CSS 3",
    icon: require("../assets/tech/css.png"),
  },
  {
    name: "JavaScript",
    icon: require("../assets/tech/javascript.png"),
  },
  {
    name: "Bootstrap",
    icon: require("../assets/tech/bootstrap.png"),
  },
  {
    name: "Tailwind CSS",
    icon: require("../assets/tech/tailwind.png"),
  },
  {
    name: "React JS",
    icon: require("../assets/tech/reactjs.png"),
  },
  {
    name: "Redux",
    icon: require("../assets/tech/redux.png"),
  },
  
  {
    name: "Matirial UI",
    icon: require("../assets/tech/material-ui.png"),
  },

  {
    name: "Scss",
    icon: require("../assets/tech/scss.png"),
  },
  {
    name: "Node JS",
    icon: require("../assets/tech/nodejs.png"),
  },
  {
    name: "Express JS",
    icon: require("../assets/tech/expressjs.png"),
  },
  {
    name: "MongoDB",
    icon: require("../assets/tech/mongodb.png"),
  },
  {
    name: "Mongoose",
    icon: require("../assets/tech/mongoose.png"),
  },
  {
    name: "Git",
    icon: require("../assets/tech/git.png"),
  },
  {
    name: "GitHup",
    icon: require("../assets/github.png"),
  },
  
];

const tools = [
  {
    name: "VS Code",
    icon: require("../assets/tools/vscode.png"),
  },
  {
    name: "ChatGPT",
    icon: require("../assets/tools/ChatGPT.png"),
  },
  {
    name: "Chrome",
    icon: require("../assets/tools/chrome.png"),
  },
  
  {
    name: "Mongodb Compass",
    icon: require("../assets/tools/mongodbCompass.png"),
  },
  {
    name: "Postman",
    icon: require("../assets/tools/postman.png"),
  },
  {
    name: "Ubuntu",
    icon: require("../assets/tools/ubuntu.png"),
  },
];

const experiences = [
  {
    title: "MERN Full Stack Developer",
    company_name: "React.js, Redux, Nodejs",
    icon: require("../assets/frontend.png"),
    iconBg: "#383E56",
    date: "2025 - Present",
    points: [
      "Developing and maintaining scalable web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Building and optimizing RESTful APIs for seamless data communication.",
      "Integrating third-party services and cloud-based solutions for enhanced functionality.",
      "Implementing authentication and authorization using JWT and OAuth.",
      "Ensuring responsive UI/UX designs and cross-browser compatibility.",
      "Deploying applications on cloud platforms like AWS and managing databases effectively.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "MERN Stack | Material UI | Framer Motion | Tailwind CSS",
    icon: require("../assets/fullStack.png"),
    iconBg: "white",
    date: "March 2024",
    points: [
      "Developing and maintaining full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
      "Utilizing Material UI and Tailwind CSS to create modern, responsive, and user-friendly interfaces.",
      "Implementing Framer Motion for smooth animations and dynamic UI interactions.",
      "Building and optimizing RESTful APIs to ensure seamless communication between frontend and backend.",
      "Ensuring cross-browser compatibility and responsive layouts for various devices.",
      "Integrating authentication, authorization, and secure access control using JWT and OAuth.",
    ],
},

  {
    title: "Backend Development",
    company_name: "Celestezoi Private Limited",
    icon: require("../assets/backend.png"),
    iconBg: "#383E56",
    date: "April 2023",
    points: [
      "Proficient in Node.js for building robust and scalable server-side applications.",
      "Strong command of Express.js for creating RESTful APIs and routing.",
      "Experience in using MongoDB and Mongoose, including the strategic use of indexing, for efficient data modeling, storage, and retrieval.",
      "Strategies for optimizing application performance and scalability.",
      "Integration of AWS S3 for secure and scalable file storage and retrieval",
      "Skillful use of Postman for API testing, validation, and documentation",
      "Familiarity with the Model-View-Controller (MVC) pattern for structured and maintainable code",
      "Application of Clean Architecture principles for modular and testable codebases",
      "Implementation of security measures, including authorization, and authentication mechanisms to protect data.",
      "Expertise in error handling, debugging, and performance optimization.",
    ],
  },
  {
    title: " Frontend Development",
    company_name: "Protocol India Private Limited",
    icon: require("../assets/cloud.png"),
    iconBg: "black",
    date: "August 2022",
   

    points: [
      "Advanced skills in React.js for building dynamic web applications.",
      "Expertise in Redux for efficient state management.",
      "Experience with Formik and Yup for seamless form handling and validation.",
      "Applied Flux architecture to enhance data flow and maintainability.",
      "Implemented advanced architectural patterns for scalable applications.",
      "These are just a few of the many libraries",
    ],
},

];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rajesh proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients success like Rajesh does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rajesh optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "MEAN stack",
    description:
      "A web-based platform that allows users to search, and order products. admin can manage products, orders, reviews, and users. Providing a convenient and efficient solution for people who need the best online shopping experience.",
    tags: [
      {
        name: "MERN",
        color: "blue-text-gradient",
      },
      {
        name: "Retux",
        color: "green-text-gradient",
      },
      {
        name: "Material UI",
        color: "pink-text-gradient",
      },
    ],
    image: shopImage, // ✅ Fixed image path
    alt: "E-Commerce",
    source_code_link: "https://github.com/Raja0136/MEAN-STACK",
    // live_link: "http://3.82.129.40:8000/",
  },
  {
    name: "Full Stack",
    description:
      "A web application that enables users to find people with the same interest in their career, find a person for freelance work, search for job openings, and locate available jobs based on their current location.",
    tags: [
      {
        name: "MERN",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: English,
    alt: "Pro Connect Up",
    
    source_code_link: "https://github.com/Raja0136/Bootstrap-Project",
    // live_link: "https://github.com/Rajeshesh/ProConnectUp",
  },
  {
    name: "Backend",
    description:
      "My portfolio features a collection of projects that reflect my commitment to delivering top-tier web solutions. I take pride in developing user-friendly and efficient applications.",
    tags: [
      {
        name: "react.js",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind CSS",
        color: "green-text-gradient",
      },
      {
        name: "framer-motion",
        color: "pink-text-gradient",
      },
    ],
    image: ProConn,
    alt: "Portfolio",
    source_code_link: "https://github.com/Raja0136/Bootstrap-Project",
    // live_link: "https://mern-rajesh-portfolio.web.app/",
  },
  // {
  //   name: "PG Management",
  //   description:
  //     "A comprehensive PG Management platform that allows Admin to manage people who are staying in their PG and provide them with the best possible service.",
  //   tags: [
  //     {
  //       name: "nextjs",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "supabase",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "scss",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: 'https://rajesh-mern-stack-portfolio-images.s3.ap-south-1.amazonaws.com/assets/portfolio.png',
  //   source_code_link: "https://github.com/Rajeshesh",
  //   live_link: "http://3.82.129.40:8000/",
  // },
];

export {
  navLinks,
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  tools,
};
