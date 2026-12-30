import Card from "./components/Card.jsx"

const App = () => {
  const jobs = [
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: 35,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: 40,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 38,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior",
    pay: 32,
    location: "Delhi, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
    companyName: "Apple",
    datePosted: "4 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 45,
    location: "Pune, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: 50,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=spotify.com&sz=128",
    companyName: "Spotify",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: 36,
    location: "Chennai, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    companyName: "Adobe",
    datePosted: "1 week ago",
    post: "UI/UX Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: 30,
    location: "Noida, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
    companyName: "IBM",
    datePosted: "2 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 34,
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=salesforce.com&sz=128",
    companyName: "Salesforce",
    datePosted: "5 days ago",
    post: "Cloud Developer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: 48,
    location: "Bangalore, India"
  }
 ];
  console.log(jobs);

  return (
    <div className="parent">
      {jobs.map((ele,idx)=>{
        return <div key={idx}>
          <Card company={ele.companyName} logo={ele.brandLogo} date={ele.datePosted} 
          post={ele.post} tag1 = {ele.tag1} tag2 = {ele.tag2} pay={ele.pay} location={ele.location} />
        </div>
      })}
    </div>
  )
}

export default App