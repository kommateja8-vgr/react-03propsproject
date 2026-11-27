import React from 'react';
import Cards from './components/Cards';




const jobs = [
  {
    id: 1,
    logo: "https://cdn.simpleicons.org/google",
    company: "Google",
    posted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 120,
    location: "Mumbai, India"
  },
  {
    id: 2,
    logo: "https://cdn.simpleicons.org/amazon",
    company: "Amazon",
    posted: "10 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 95,
    location: "Mumbai, India"
  },
  {
    id: 3,
    logo: "https://cdn.simpleicons.org/meta",
    company: "Meta",
    posted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 130,
    location: "Mumbai, India"
  },
  {
    id: 4,
    logo: "https://cdn.simpleicons.org/apple",
    company: "Apple",
    posted: "3 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: 110,
    location: "Mumbai, India"
  },
  {
    id: 5,
    logo: "https://cdn.simpleicons.org/netflix",
    company: "Netflix",
    posted: "1 week ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 140,
    location: "Mumbai, India"
  },
  {
    id: 6,
    logo: "https://cdn.simpleicons.org/microsoft",
    company: "Microsoft",
    posted: "4 days ago",
    post: "Python Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 100,
    location: "Mumbai, India"
  },
  {
    id: 7,
    logo: "https://cdn.simpleicons.org/nvidia",
    company: "NVIDIA",
    posted: "2 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 150,
    location: "Mumbai, India"
  },
  {
    id: 8,
    logo: "https://cdn.simpleicons.org/adobe",
    company: "Adobe",
    posted: "10 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 115,
    location: "Mumbai, India"
  },
  {
    id: 9,
    logo: "https://cdn.simpleicons.org/salesforce",
    company: "Salesforce",
    posted: "6 days ago",
    post: "Cloud Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 90,
    location: "Mumbai, India"
  },
  {
    id: 10,
    logo: "https://cdn.simpleicons.org/oracle",
    company: "Oracle",
    posted: "3 weeks ago",
    post: "Java Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 125,
    location: "Mumbai, India"
  }
];






function App() {
    return (
        <div className="parent">
           {jobs.map(function(elem) {

                return <Cards key={elem.id} elem={elem} />;
            })}
          
        </div>
    );
}

export default App;

