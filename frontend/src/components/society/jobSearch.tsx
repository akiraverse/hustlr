import { useState } from "react";
import { Search, MapPin, Briefcase, DollarSign, Clock, Bookmark } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedDate: string;
  description: string;
  tags: string[];
  saved: boolean;
}

const mockJobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $160k",
    postedDate: "2 days ago",
    description: "We're looking for an experienced Frontend Developer to join our team. You'll be working on cutting-edge web applications using React, TypeScript, and modern tooling...",
    tags: ["React", "TypeScript", "CSS"],
    saved: false
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "DesignStudio",
    location: "Remote",
    type: "Contract",
    salary: "$80k - $110k",
    postedDate: "5 days ago",
    description: "Join our creative team to design beautiful and intuitive user interfaces. Experience with Figma and user research is essential. You'll collaborate with product managers...",
    tags: ["Figma", "UI Design", "UX Research"],
    saved: false
  },
  {
    id: 3,
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "New York, NY",
    type: "Full-time",
    salary: "$100k - $140k",
    postedDate: "1 week ago",
    description: "We need a versatile Full Stack Engineer who can work across our entire technology stack. Node.js, React, and database experience required. Fast-paced startup environment...",
    tags: ["Node.js", "React", "MongoDB"],
    saved: true
  },
  {
    id: 4,
    title: "Product Manager",
    company: "BigTech Solutions",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$130k - $170k",
    postedDate: "3 days ago",
    description: "Lead product development from conception to launch. Work closely with engineering and design teams. 5+ years of product management experience preferred...",
    tags: ["Product Strategy", "Agile", "Analytics"],
    saved: false
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "CloudFirst",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$110k - $150k",
    postedDate: "4 days ago",
    description: "Help us build and maintain robust CI/CD pipelines. Experience with AWS, Docker, and Kubernetes is essential. Join a team focused on automation and reliability...",
    tags: ["AWS", "Docker", "Kubernetes"],
    saved: false
  },
  {
    id: 6,
    title: "Data Scientist",
    company: "DataDriven Co.",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$115k - $155k",
    postedDate: "1 week ago",
    description: "Use machine learning and statistical analysis to drive business insights. Python, SQL, and experience with ML frameworks required. Work on impactful projects...",
    tags: ["Python", "Machine Learning", "SQL"],
    saved: false
  }
];

export function JobSearch() {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobTypeFilter, setJobTypeFilter] = useState("all");

  const toggleSave = (jobId: number) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, saved: !job.saved } : job
    ));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = jobTypeFilter === "all" || job.type === jobTypeFilter;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#5b8fd9] to-[#3b6ba8] rounded-xl p-8 text-white">
        <h2 className="mb-2">Find Your Dream Job</h2>
        <p className="opacity-90 mb-6">Discover opportunities that match your skills and aspirations</p>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Job title or keyword"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-0"
            />
          </div>
          <div className="md:col-span-4 relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="pl-10 bg-white border-0"
            />
          </div>
          <div className="md:col-span-3">
            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
              <SelectTrigger className="bg-white border-0">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Full-time">Full-time</SelectItem>
                <SelectItem value="Part-time">Part-time</SelectItem>
                <SelectItem value="Contract">Contract</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Found <span className="text-foreground">{filteredJobs.length}</span> jobs
        </p>
      </div>

      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="p-6 hover:shadow-lg transition-shadow border-border">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#5b8fd9] to-[#3b6ba8] flex items-center justify-center text-white shrink-0">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1">{job.title}</h3>
                    <p className="text-muted-foreground mb-3">{job.company}</p>
                    
                    <div className="flex flex-wrap gap-4 mb-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.postedDate}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {job.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-[#e8f1fa] text-[#3b6ba8] hover:bg-[#dbe8f7]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 ml-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => toggleSave(job.id)}
                  className={job.saved ? "text-[#5b8fd9] border-[#5b8fd9]" : ""}
                >
                  <Bookmark className={`w-4 h-4 ${job.saved ? "fill-current" : ""}`} />
                </Button>
                <Button className="bg-[#5b8fd9] hover:bg-[#3b6ba8]">
                  Apply Now
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
