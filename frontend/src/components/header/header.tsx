"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Search,
  MessageSquare,
  FileText,
  CheckCircle2,
  BriefcaseBusiness,
} from "lucide-react";
import { removeCookie } from "../../../lib/client-cookies";
import { getCookie } from "cookies-next/client";
import { BASE_API_URL } from "../../../global";
import Link from "next/link";

interface Tab {
  name: string;
  icon: React.ReactNode;
  link: string;
}

export const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string>("guest");
  const [userName, setUserName] = useState<string>("");
  const [profilePic, setProfilePic] = useState<string | null>(null);

  // Fetch logged-in user data after mount (client-side only)
  useEffect(() => {
    setMounted(true);
    const token = getCookie("token");
    const role = getCookie("role");
    const name = getCookie("name");
    const userId = getCookie("id");

    if (token) setIsLoggedIn(true);
    if (role) setUserRole(role);
    if (name) setUserName(name.split(" ")[0]);

    // Fetch profile picture
    if (token && userId) {
      const fetchLoggedUser = async () => {
        try {
          const res = await fetch(`${BASE_API_URL}/user/${userId}`);
          const data = await res.json();
          const file = data.data?.society?.file || data.data?.company?.file || null;
          setProfilePic(file);
        } catch (error) {
          console.error("Error fetching user:", error);
        }
      };
      fetchLoggedUser();
    }
  }, []);

  const handleLogout = () => {
    ["token", "id", "name", "role"].forEach(removeCookie);
    router.replace("/");
  };

  const tabsByRole: Record<string, Tab[]> = {
    society: [
      { name: "Home", icon: <Search className="w-5 h-5" />, link: `/society/dashboard` },
      { name: "AI Consultant", icon: <MessageSquare className="w-5 h-5" />, link: `/society/chatbot` },
      { name: "Portfolio", icon: <FileText className="w-5 h-5" />, link: `/society/portofolio` },
      { name: "Application", icon: <CheckCircle2 className="w-5 h-5" />, link: `/society/application` },
    ],
    company: [
      { name: "Home", icon: <Search className="w-5 h-5" />, link: `/company/dashboard` },
      { name: "Available Positions", icon: <BriefcaseBusiness className="w-5 h-5" />, link: `/company/available-positions` },
      { name: "Applicants", icon: <MessageSquare className="w-5 h-5" />, link: `/company/applicants` },
    ],
    guest: [
    ],
  };

  const tabs = tabsByRole[userRole] || tabsByRole.guest;

  // prevent hydration mismatch
  if (!mounted) {
    return (
      <main className="w-full bg-gradient-to-b">
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[90%] flex items-center justify-between pt-7 pb-20 z-50">
          <h3 className="text-gray-400 font-light italic">Loading navbar...</h3>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-gradient-to-b">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[90%] flex flex-row items-center justify-center pt-7 pb-20 z-50">
        {/* Left Section */}
        <div className="flex flex-row align-middle gap-3 mr-auto">
          <div className="flex flex-row align-middle gap-3 p-2 rounded-lg bg-gradient-to-tr from-lightBlue to-darkBlue">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <h3 className="flex items-center justify-center text-xl font-black italic">
            Hustlr
          </h3>
        </div>

        {/* Center Tabs */}
        <div className="flex items-center justify-center bg-lightBlue rounded-full shadow-sm px-4 py-2 gap-2">
          {tabs.map((tab) => {
            const isActive = pathname === tab.link;
            return (
              <button
                key={tab.name}
                onClick={() => router.push(tab.link)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Section */}
        <div className="flex flex-row right-0 ml-auto gap-x-5">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Button variant="outline" className="text-gray-500" onClick={handleLogout}>
                Logout
              </Button>
              <Link href={`/${userRole}/profile`}>
                <div className="flex flex-row justify-center items-center m-auto gap-x-2">
                  {profilePic ? (
                    <img
                      src={`${BASE_API_URL}/files/${profilePic}`}
                      alt="Profile"
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div
                      title={userName || "User"}
                      className="rounded-full bg-darkBlue w-8 h-8 flex items-center justify-center text-white font-bold"
                    >
                      {userName ? userName.charAt(0).toUpperCase() : "U"}
                    </div>
                  )}
                </div>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                className="text-gray-500"
                onClick={() => router.push("/login")}
              >
                Login
              </Button>
              <div className="rounded-full bg-gray-200 w-8 h-8" />
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
