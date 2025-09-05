"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Brain,
  Command,
  Frame,
  GalleryVerticalEnd,
  GraduationCap,
  Map,
  PieChart,
  Play,
  Settings2,
  Sparkles,
  SquareTerminal,
  Users,
  Video,
  Voicemail,
  Zap,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// AI Learning Companion data
const data = {
  user: {
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@school.edu",
    avatar: "/avatars/teacher.jpg",
  },
  teams: [
    {
      name: "Screencastify AI Demo",
      logo: Video,
      plan: "Premium",
    },
    {
      name: "Lincoln High School",
      logo: GraduationCap,
      plan: "District",
    },
  ],
  navMain: [
    {
      title: "AI Learning Companion",
      url: "/dashboard",
      icon: Brain,
      isActive: true,
      items: [
        {
          title: "Live Insights Dashboard",
          url: "/dashboard/live-insights",
        },
        {
          title: "Student Analytics",
          url: "/dashboard/analytics",
        },
      ],
    },
    {
      title: "Asset Processing",
      url: "/dashboard/assets",
      icon: Play,
      items: [
        {
          title: "Process Assets",
          url: "/dashboard/assets/process",
        },
        {
          title: "Live Analysis",
          url: "/dashboard/assets/live",
        },
        {
          title: "Asset Library",
          url: "/dashboard/assets/library",
        },
      ],
    },
    {
      title: "Students & Classes",
      url: "/dashboard/students",
      icon: Users,
      items: [
        {
          title: "Class Management",
          url: "/dashboard/students/classes",
        },
        {
          title: "Student Progress",
          url: "/dashboard/students/progress",
        },
        {
          title: "Student Profiles",
          url: "/dashboard/students/profiles",
        },
      ],
    },
    {
      title: "Personalized Learning",
      url: "/dashboard/learning",
      icon: BookOpen,
      items: [
        {
          title: "Adaptive Learning Paths",
          url: "/dashboard/learning/paths",
        },
        {
          title: "AI Generated Content",
          url: "/dashboard/learning/content",
        },
      ],
    },
    {
      title: "Virtual Avatar Educator",
      url: "/dashboard/avatar-educator",
      icon: Voicemail,
      items: [
        {
          title: "Conversations",
          url: "/dashboard/avatar-educator/conversations",
        },
        {
          title: "Live Video Session",
          url: "/dashboard/live-session",
        },
      ],
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings2,
      items: [
        {
          title: "AI Configuration",
          url: "/dashboard/settings/ai",
        },
        {
          title: "Gemini AI Stack",
          url: "/dashboard/settings/gemini",
        },
        {
          title: "Agent Management",
          url: "/dashboard/settings/agents",
        },
        {
          title: "Voice Training",
          url: "/dashboard/settings/voice",
        },
        {
          title: "Privacy & Security",
          url: "/dashboard/settings/privacy",
        },
        {
          title: "Integrations",
          url: "/dashboard/settings/integrations",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Math 101 - Algebra",
      url: "/dashboard/projects/math101",
      icon: BookOpen,
    },
    {
      name: "Science Lab Videos",
      url: "/dashboard/projects/science",
      icon: Bot,
    },
    {
      name: "History Documentary",
      url: "/dashboard/projects/history",
      icon: Frame,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

