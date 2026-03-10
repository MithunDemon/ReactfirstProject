import React from 'react'
import { Bookmark, Car, TextAlignCenter } from 'lucide-react'
import Card from './Componets/Card'
const App = () => {

  const jobs = [
    {
      id: 1,
      logo: "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
      company: "Amazon",
      days: "5 days ago",
      role: "Senior UI/UX Designer",
      type: "Part Time",
      level: "Senior Level",
      salary: "$120/hr",
      location: "Mumbai, India"
    },
    {
      id: 2,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt_0kuNsmvMlk7FJei_drvZKNRu4I5CA22KQ&s",
      company: "Google",
      days: "2 days ago",
      role: "Frontend Developer",
      type: "Full Time",
      level: "Mid Level",
      salary: "$100/hr",
      location: "Bangalore, India"
    },
    {
      id: 3,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpQwmig7sQlQOYXhfKK_AHK60gkNuot94Dkg&s",
      company: "Microsoft",
      days: "3 days ago",
      role: "Backend Developer",
      type: "Full Time",
      level: "Senior Level",
      salary: "$110/hr",
      location: "Hyderabad, India"
    },
    {
      id: 4,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNbpIfA-_GwTVZBVlpCvdIcLVOsCxn4BmqHA&s",
      company: "Meta",
      days: "1 day ago",
      role: "React Developer",
      type: "Part Time",
      level: "Junior Level",
      salary: "$80/hr",
      location: "Delhi, India"
    },
    {
      id: 5,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHoxdoCIm725ct_McxxeTLB1MkYuXBWmQeFQ&s",
      company: "Netflix",
      days: "4 days ago",
      role: "UI Designer",
      type: "Full Time",
      level: "Senior Level",
      salary: "$130/hr",
      location: "Pune, India"
    },
    {
      id: 6,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc53xtkOuZvgKtyTrDleyfiXnuEgRDPlVtQg&s",
      company: "Adobe",
      days: "6 days ago",
      role: "UX Researcher",
      type: "Full Time",
      level: "Mid Level",
      salary: "$95/hr",
      location: "Chennai, India"
    },
    {
      id: 7,
      logo: "https://www.freepnglogos.com/uploads/spotify-logo-png/spotify-icon-black-17.png",
      company: "Spotify",
      days: "2 days ago",
      role: "Web Developer",
      type: "Part Time",
      level: "Junior Level",
      salary: "$75/hr",
      location: "Kolkata, India"
    },
    {
      id: 8,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtR3neyop9Cpm0RBJU4pRFAXIpYAk6qqf2OA&s",
      company: "Tesla",
      days: "7 days ago",
      role: "Software Engineer",
      type: "Full Time",
      level: "Senior Level",
      salary: "$140/hr",
      location: "Ahmedabad, India"
    },
    {
      id: 9,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUtNIzRpzgCP-LG0xpfuDwA_alyeCv4mUPuw&s",
      company: "IBM",
      days: "3 days ago",
      role: "Cloud Engineer",
      type: "Full Time",
      level: "Mid Level",
      salary: "$105/hr",
      location: "Noida, India"
    },
    {
      id: 10,
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGQM8mpehO210HDZ-NaU80g6nXd55Z2MMLqg&s",
      company: "Infosys",
      days: "1 day ago",
      role: "Java Developer",
      type: "Full Time",
      level: "Junior Level",
      salary: "$70/hr",
      location: "Mysore, India"
    }
  ];

  return (
    <div className='parent'>
      {jobs.map(function (elem) {
        return <Card logo={elem.logo} company={elem.company} days={elem.days} type={elem.type} level={elem.level} location={elem.location} salary={elem.salary} role={elem.role} />
      })

      }









    </div>
  )
}

export default App
