/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Divyanshu Sharma",
  title: "Hi all, I'm Divyanshu",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / React Native and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1e1aG9ai76FGbbi-XwWhtuO4_39ysl8CQ/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Divyanshu0003",
  linkedin: "https://www.linkedin.com/in/divyanshusharma3305/",
  gmail: "divyanshusharma3305@gmail.com",
  gitlab: "https://gitlab.com/saadpasta",
  facebook: "https://www.facebook.com/saad.pasta7",
  medium: "https://medium.com/@saadpasta",
  stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "COER University, Roorkee",
      logo: require("./assets/images/stanfordLogo.png"),
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "July 2022 – Present",
      desc: "Pursuing B.Tech in CSE with focus on Web Development, Blockchain, AI, and System Design. Actively engaged in hackathons, internships, and real-world projects.",
      descBullets: [
        "Led and contributed to multiple projects including AI-powered E-learning platform and decentralized secure transaction system",
        "Participated in and led winning hackathon teams, focusing on problem-solving and innovation"
      ]
    },
    {
      schoolName: "Anand Swaroop Arya Saraswati Vidya Mandir, Roorkee",
      logo: require("./assets/images/harvardLogo.png"),
      subHeader: "Higher Secondary & Secondary Education (PCM)",
      duration: "2018 – 2022",
      desc: "Completed Class 10 and Class 12 with a strong foundation in science, mathematics, and programming fundamentals.",
      descBullets: [
        "Class 12 (2022): Scored 89% with Physics, Chemistry, and Mathematics as core subjects",
        "Class 10 (2020): Scored 83% with a strong focus on science and mathematics",
        "Actively participated in academic and extracurricular activities, developing early interest in programming"
      ]
    }
  ]
};


// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "80%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "85%"
    },
    {
      Stack: "Programming",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, // Set it to true to show workExperiences Section
  experience: [
    {
      role: "Backend Developer Intern",
      company: "Prodesk IT",
      companylogo: require("./assets/images/prodeskLogo.png"), // Replace with actual Prodesk logo path
      date: "June 2025 – July 2025",
      desc: "Developed multiple full-stack applications using Node.js, Express.js, and MongoDB — including an AI-powered chatbot and a resume analysis tool — to streamline user interactions and automate key processes.",
      descBullets: [
        "Built and optimized scalable RESTful APIs using Express and Mongoose, enhancing backend performance",
        "Ensured seamless data handling for large-scale user operations"
      ]
    },
    {
      role: "Front-End Developer Intern",
      company: "BizPlus4U",
      companylogo: require("./assets/images/bizplus4uLogo.png"), // Replace with actual BizPlus4U logo path
      date: "March 3 2025 – June 16 2025",
      desc: "Created and enhanced interactive UI components and mobile-ready screens for sales and opportunity management platforms using React and React Native (Expo).",
      descBullets: [
        "Developed 5+ interactive UI components and 2 mobile-ready screens, improving cross-platform accessibility by 40%",
        "Built features like Sales Funnel View, Opportunity Dashboard, Email Integration Form, and Communication Timeline Activity"
      ]
    },
    {
      role: "Web Development Intern",
      company: "CodeSoft",
      companylogo: require("./assets/images/codesoftLogo.png"), // Replace with actual CodeSoft logo path
      date: "August 2024 – September 2024",
      desc: "Designed, developed, and deployed multiple web applications, improving usability and engagement by 40%.",
      descBullets: [
        "Built a personal portfolio, a feature-rich calculator app, and an interactive online quiz system",
        "Strengthened full-stack development skills using HTML, CSS, JavaScript, React, PHP, and DBMS",
        "Optimized website performance, reducing load times by 40% through efficient coding practices and asset optimization"
      ]
    }
  ]
};


/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "INNOVATIVE SOLUTIONS BUILT WITH AI, BLOCKCHAIN, AND FULL-STACK DEVELOPMENT",
  projects: [
    {
      image: require("./assets/images/blockshieldLogo.png"), // Replace with actual BlockShield logo path
      projectName: "BlockShield – Decentralized Transaction System with AI",
      projectDesc:
        "A fully decentralized Ethereum-based transaction system integrating AI for anomaly detection. Ensures secure, transparent, and tamper-proof transactions using blockchain and smart contracts.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/Divyanshu0003/BlockShield-AI-" // Replace with actual repo/demo link
        }
        // You can add extra buttons here
      ]
    },
    {
      image: require("./assets/images/sageLogo.jpg"), // Replace with actual SAGE logo path
      projectName: "SAGE – AI-Powered E-Learning Platform",
      projectDesc:
        "An advanced e-learning platform featuring an AI chatbot for real-time doubt resolution, ML-based personalized course recommendations, and blockchain-secured certificate encryption.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/Divyanshu0003/SAGE-E-LEARNING-" // Replace with actual repo/demo link
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};


// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done!",
  achievementsCards: [
    {
      title: "Containers & Kubernetes Essentials",
      subtitle:
        "Completed Containers & Kubernetes Essentials from Coursera, gaining hands-on experience with microservices and cloud-native applications.",
      image: require("./assets/images/courseraLogo.png"), // Replace with actual Coursera logo path
      imageAlt: "Coursera Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "https://www.credly.com/badges/5b528a4f-f18b-4320-81a6-b4b1c2671da8/linked_in_profile" // Replace with actual cert link
        }
      ]
    },
    {
      title: "Hackathon Leadership",
      subtitle:
        "Led 3+ hackathon teams to victory by developing innovative tech solutions and collaborating effectively with team members.",
      image: require("./assets/images/hackathonLogo.jpg"), // Replace with actual hackathon logo path
      imageAlt: "Hackathon Logo",
      footerLink: [
        {
          name: "View Project Highlights",
          url: "https://github.com/Divyanshu0003" // Replace with actual link to hackathon projects
        }
      ]
    },
    {
      title: "Data Structures & Algorithms Mastery",
      subtitle:
        "Solved 250+ problems on LeetCode, Codeforces, and HackerRank, specializing in DSA, C++, and Java.",
      image: require("./assets/images/leetcodeLogo.jpg"), // Replace with actual DSA platform logo path
      imageAlt: "LeetCode/Codeforces/HackerRank Logo",
      footerLink: [
        {
          name: "View Profiles",
          url: "https://leetcode.com/u/Divyanshu___Sharma/" // Replace with your LeetCode/Codeforces/HackerRank profile link
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: true // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-9027926497",
  email_address: "divyanshusharma3305@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
