
import Card from './Component/Card'


const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Property Operations Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: "$95/hr",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Real Estate Analyst",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: "$60/hr",
      location: "Seattle, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "6 days ago",
      post: "Facilities & Property Coordinator",
      tag1: "Part Time",
      tag2: "Junior Level",
      payPerHour: "$55/hr",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "2 days ago",
      post: "Corporate Real Estate Specialist",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: "$100/hr",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png",
      companyName: "Google",
      datePosted: "1 day ago",
      post: "Property Portfolio Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: "$110/hr",
      location: "Mountain View, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Global Workplace Strategy Lead",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: "$105/hr",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      datePosted: "7 days ago",
      post: "Property Development Associate",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: "$70/hr",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/airbnb.com",
      companyName: "Airbnb",
      datePosted: "2 days ago",
      post: "Real Estate Expansion Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: "$90/hr",
      location: "San Francisco, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/uber.com",
      companyName: "Uber",
      datePosted: "5 days ago",
      post: "Facilities & Lease Administrator",
      tag1: "Part Time",
      tag2: "Junior Level",
      payPerHour: "$45/hr",
      location: "Bengaluru, India"
    },
    {
      brandLogo: "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:840,cw:2161,ch:2161,q:80,w:2161/DtGtLda47VdS8pE2iJLbBZ.jpg",
      companyName: "Adobe",
      datePosted: "4 days ago",
      post: "Corporate Property Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: "$85/hr",
      location: "Mumbai, India"
    }
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function(elem,idx){
        return <div key={idx}>
        <Card company={elem.companyName} post={elem.post} tag1={elem.tag1} datePosted={elem.datePosted} tag2={elem.tag2} pay={elem.payPerHour} blogo={elem.brandLogo} />

        </div>
      })}
    </div>
  )
}

export default App
