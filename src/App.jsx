import React from 'react'
import Cards from './components/Cards'
const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://yt3.googleusercontent.com/wjb1KjcaSgzXnqLUMTafDqgppr_LS7-A8sGf9DP1JJThg_Npp4EsiByYk9IPCkofvvD_3hy6dg=s900-c-k-c0x00ffffff-no-rj",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      stipend: "$45/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSTWlnJCnn2ljYqv2t4XY9bM5U4pnohvXZRw&s",
      companyName: "Microsoft",
      datePosted: "2 weeks ago",
      post: "Cloud Solutions Architect",
      tag1: "Full Time",
      tag2: "Senior Level",
      stipend: "$70/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://thumbs.dreamstime.com/b/amazon-logo-white-background-montreal-canada-july-printed-paper-98221126.jpg",
      companyName: "Amazon",
      datePosted: "10 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      stipend: "$50/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt2A2gxUuygCwnyVZKNiD1kHe32oGYuZrrPg&s",
      companyName: "Meta",
      datePosted: "3 weeks ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Senior Level",
      stipend: "$80/hr",
      location: "Gurgaon, India"
    },
    {
      brandLogo: "https://yt3.googleusercontent.com/s5hlNKKDDQWjFGzYNnh8UeOW2j2w6id-cZGx7GdAA3d5Fu7zEi7ZMXEyslysuQUKigXNxtAB=s900-c-k-c0x00ffffff-no-rj",
      companyName: "Apple",
      datePosted: "1 week ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      stipend: "$65/hr",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSztAuS6STHopGSLUtmi0T1iMTn0jqiF6YZSg&s",
      companyName: "Netflix",
      datePosted: "4 days ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      stipend: "$55/hr",
      location: "Chennai, India"
    },
    {
      brandLogo: "https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Logomark-Black-Logo.wine.svg",
      companyName: "Tesla",
      datePosted: "6 weeks ago",
      post: "Embedded Systems Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      stipend: "$75/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_DJ06l-iODVOnfFkjIHYusbUpDBbZr_QKsA&s",
      companyName: "Adobe",
      datePosted: "8 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      stipend: "$60/hr",
      location: "Noida, India"
    },
    {
      brandLogo: "https://www.portaone.com/wp-content/uploads/2022/09/Logo-Oracle-1.webp",
      companyName: "Oracle",
      datePosted: "9 weeks ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Senior Level",
      stipend: "$68/hr",
      location: "Kolkata, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/$s_!1XDp!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb162f2d8-7878-4f8c-9b3f-6184293024dc_1000x1000.jpeg",
      companyName: "IBM",
      datePosted: "12 days ago",
      post: "AI Engineer",
      tag1: "Part Time",
      tag2: "Junior Level",
      stipend: "$52/hr",
      location: "Ahmedabad, India"
    },
    {
  brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvkRmsL7mAkXKS19fL0lQAMsck4AjD1WZy4Q&s",
  companyName: "NVIDIA",
  datePosted: "3 days ago",
  post: "Machine Learning Engineer",
  tag1: "Full Time",
  tag2: "Senior Level",
  stipend: "$85 per hour",
  location: "Bangalore, India"
},
{
  brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQGa8DgvKSlJaJKyo9dusLT_-KW4TfWOrQOA&s",
  companyName: "Salesforce",
  datePosted: "7 weeks ago",
  post: "Full Stack Developer",
  tag1: "Full Time",
  tag2: "Mid Level",
  stipend: "$72 per hour",
  location: "Hyderabad, India"
}
  ];

  return (
    <div className='container'>
    {jobOpenings.map((e) => {
      return (
        <Cards img={e.brandLogo} company = {e.companyName} date = {e.datePosted} post = {e.post} tag1 = {e.tag1} tag2 = {e.tag2} stipend = {e.stipend} location = {e.location} />
      )
    })}
    </div>
  )
}

export default App