"use client"

import { useEffect, useState } from "react";
import { FormEvent } from "react";
import { Navbar } from "@/components/header/header";
import Emoji from "@/components/society/emojiLayout";
import JobCard from "@/components/company/jobCard";
import { BASE_API_URL } from "../../global";
import { AvailablePosition } from "./types";
import { get } from "../../lib/api-bridge";
import { User, BuildingIcon, MapPinIcon, SearchIcon } from "lucide-react";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import axios from "axios";
import Intro from "@/components/intro/intro";


export default function Home() {
  const [search, setSearch] = useState('');
  const [contract, setContract] = useState('all');
  const [type, setType] = useState('all');
  const [availablePositions, setAvailablePositions] = useState<AvailablePosition[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const redirectToSociety = async (e: FormEvent) => {
    e.preventDefault();
    router.push(`/society/signup`)
  }

  const redirectToCompany = async (e: FormEvent) => {
    e.preventDefault();
    router.push(`/company/signup`)
  }

  return (
    <div>
      {/* Navigation or Header */}
      <Navbar />
    
      {/* introduction */}
      <Intro />

      {/* Pick society or company */}
      <div className="mt-[45vh]">
        <h3 className="text-5xl font-normal italic tracking-tight text-center">Let's be a part of us.</h3>
        <div className="w-[90%] flex flex-row gap-x-10 mx-auto mt-[5vh]">
          <div className="w-1/2">
          <Card className="bg-white border border-gray-200 rounded-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <CardHeader className="flex flex-col items-center text-center pb-0">
              <div className="w-28 h-28 bg-gradient-to-br from-lightBlue to-darkBlue rounded-full flex items-center justify-center mb-6">
                <User className="w-14 h-14 text-white" strokeWidth={2} />
              </div>
              <CardTitle className="text-3xl font-semibold text-gray-900 mb-3">
                I'm a Job Seeker
              </CardTitle>
              <CardDescription className="text-gray-600 text-base">
                Find your dream job, build your portfolio, and get career guidance
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-700">
                  <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Search and filter job opportunities</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>AI-powered career consultation</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Showcase your portfolio</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Track your applications</span>
                </li>
              </ul>
            </CardContent>
            
            <CardFooter className="pt-0">
              <button
                className="w-full bg-mediumBlue hover:bg-darkBlue text-white font-medium py-4 px-8 rounded-xl transition-colors duration-200"
                onClick={redirectToSociety}
              >
                Continue as Job Seeker
              </button>
            </CardFooter>
          </Card>
          </div>

          <div className="w-1/2">
            <Card className="bg-white border border-gray-200 rounded-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
              <CardHeader className="flex flex-col items-center text-center pb-0">
                <div className="w-28 h-28 bg-gradient-to-br from-lightBlue to-darkBlue rounded-full flex items-center justify-center mb-6">
                  <BuildingIcon className="w-14 h-14 text-white" strokeWidth={2} />
                </div>
                <CardTitle className="text-3xl font-semibold text-gray-900 mb-3">
                  I'm a Company
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  Post jobs, manage candidates, and grow your team
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex items-start text-gray-700">
                    <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Analytics and insights dashboard</span>
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Manage all applications</span>
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Post and manage positions</span>
                  </li>
                  <li className="flex items-start text-gray-700">
                    <span className="w-2 h-2 bg-darkBlue rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Company profile management</span>
                  </li>
                </ul>
              </CardContent>
              
              <CardFooter className="pt-0">
                <button
                  className="w-full bg-mediumBlue hover:bg-darkBlue text-white font-medium py-4 px-8 rounded-xl transition-colors duration-200"
                  onClick={redirectToCompany}                
                >
                  Continue as Company
                </button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

