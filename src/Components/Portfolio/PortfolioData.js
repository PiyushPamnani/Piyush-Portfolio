import IMG1 from "../../assets/project-images/swm-agent.webp";
import IMG2 from "../../assets/project-images/cortex.webp";
import IMG3 from "../../assets/project-images/memories-project.webp";
import IMG4 from "../../assets/project-images/blood-disease-prediction.webp";

export const data = [
  {
    id: 1,
    image: IMG1,
    title: "SWM-Agent",
    github: "https://github.com/PiyushPamnani/swm-agent",
    demo: "",
    description:
      "An AI ordering assistant for Sprinkled with Mithaas (SWM) Cake Studio. Customers chat with it the way they'd message a shop on WhatsApp - describe the cake they want, or just send a reference photo - and once they confirm, the finished order lands straight in the studio's WhatsApp.",
  },
  {
    id: 2,
    image: IMG2,
    title: "Cortex",
    github: "https://github.com/PiyushPamnani/my-agent",
    demo: "",
    description:
      "A RAG-powered document chat platform featuring JWT authentication, web crawling, and Google Safe Browsing URL verification for secure retrieval and AI-powered conversations.",
  },
  {
    id: 3,
    image: IMG3,
    title: "Memories",
    github: "https://github.com/PiyushPamnani/memories-project",
    demo: "https://piyushpamnani.github.io/memories-project/",
    description:
      "Completed a full-stack MERN (MongoDB, Express, React, Node.js) project named 'Memories' that includes a form section for submitting posts and a posts section for displaying created posts. Upon form submission, a post with a unique ID is automatically generated and displayed on the screen. The project also features seamless user authentication through Google login, as well as manual sign-in/sign-up functionality using JSON Web Token (JWT) for secure authentication and authorization.",
  },
  {
    id: 4,
    image: IMG4,
    title: "Blood Disease Prediction",
    github: "https://github.com/PiyushPamnani/Blood-Disease-Prediction",
    demo: "https://ml-project-45eu.onrender.com/",
    description:
      "A machine learning model aimed at predicting a wide range of blood diseases such as diabetes, anemia and CHD. Also designed and implemented a user-friendly interface to enable the efficient input of relevant parameters for accurate disease predictions. The main routing of the interface is powered by Flask, while the HTML files are rendered using Flask to deliver a seamless and responsive user experience.",
  },
];
