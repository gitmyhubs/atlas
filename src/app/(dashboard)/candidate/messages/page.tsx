"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Search,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreVertical,
  Calendar,
  Clock,
  FileText,
  Image,
  Inbox,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ConversationType = "recruiter" | "interview" | "system";

interface Conversation {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  type: ConversationType;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
  attachment?: {
    name: string;
    type: "document" | "image";
    size: string;
  };
}

interface Notification {
  id: string;
  type: "interview" | "system";
  title: string;
  description: string;
  timestamp: string;
}

const conversations: Conversation[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    initials: "SM",
    role: "Recruiter",
    company: "TechCorp Inc",
    type: "recruiter",
    lastMessage: "Great news! The team was impressed with your technical interview...",
    timestamp: "2 min ago",
    unread: 3,
    online: true,
  },
  {
    id: "2",
    name: "James Wilson",
    initials: "JW",
    role: "Recruiter",
    company: "StartupXYZ",
    type: "recruiter",
    lastMessage: "I'd like to schedule your next interview for Thursday.",
    timestamp: "1 hour ago",
    unread: 1,
    online: true,
  },
  {
    id: "3",
    name: "Interview Notification",
    initials: "IN",
    role: "System",
    company: "CompanyInc",
    type: "interview",
    lastMessage: "Your Culture Fit Interview has been scheduled for Jul 14 at 11:00 AM.",
    timestamp: "3 hours ago",
    unread: 0,
    online: false,
  },
  {
    id: "4",
    name: "Emily Chen",
    initials: "EC",
    role: "HR Director",
    company: "CompanyInc",
    type: "recruiter",
    lastMessage: "Thanks for applying! We'll review your application shortly.",
    timestamp: "1 day ago",
    unread: 0,
    online: false,
  },
  {
    id: "5",
    name: "Interview Notification",
    initials: "IN",
    role: "System",
    company: "TechCorp Inc",
    type: "interview",
    lastMessage: "Reminder: Technical Interview tomorrow at 10:00 AM.",
    timestamp: "1 day ago",
    unread: 0,
    online: false,
  },
  {
    id: "6",
    name: "Tom Harris",
    initials: "TH",
    role: "Recruiter",
    company: "CloudBase",
    type: "recruiter",
    lastMessage: "Your coding assessment results are in. Let me know if you have questions.",
    timestamp: "2 days ago",
    unread: 0,
    online: false,
  },
  {
    id: "7",
    name: "System Update",
    initials: "SU",
    role: "System",
    company: "Atlas",
    type: "system",
    lastMessage: "Your profile has been updated successfully.",
    timestamp: "3 days ago",
    unread: 0,
    online: false,
  },
];

const conversationMessages: Record<string, Message[]> = {
  "1": [
    {
      id: "m1",
      senderId: "recruiter",
      text: "Hi John! I wanted to reach out about your application for the Senior Frontend Developer position at TechCorp Inc.",
      timestamp: "10:30 AM",
      read: true,
    },
    {
      id: "m2",
      senderId: "candidate",
      text: "Hi Sarah! Thank you for reaching out. I'm very interested in this opportunity.",
      timestamp: "10:35 AM",
      read: true,
    },
    {
      id: "m3",
      senderId: "recruiter",
      text: "Great! I've reviewed your resume and I think you'd be a great fit. Would you be available for a technical interview next week?",
      timestamp: "10:40 AM",
      read: true,
    },
    {
      id: "m4",
      senderId: "candidate",
      text: "Absolutely! I'm available Tuesday through Thursday next week. What time works best for the team?",
      timestamp: "10:45 AM",
      read: true,
    },
    {
      id: "m5",
      senderId: "recruiter",
      text: "How about Thursday at 10:00 AM? The interview will be with our Engineering Lead, John Doe. It'll be a 60-minute technical session covering system design and coding.",
      timestamp: "11:00 AM",
      read: true,
    },
    {
      id: "m6",
      senderId: "candidate",
      text: "Thursday at 10:00 AM works perfectly. Should I prepare anything specific for the interview?",
      timestamp: "11:05 AM",
      read: true,
    },
    {
      id: "m7",
      senderId: "recruiter",
      text: "I'd recommend reviewing React patterns, system design basics, and be ready to discuss your past projects in depth. I'll send you a preparation guide shortly.",
      timestamp: "11:10 AM",
      read: true,
    },
    {
      id: "m8",
      senderId: "recruiter",
      text: "Here's the preparation guide for your reference.",
      timestamp: "11:15 AM",
      read: true,
      attachment: {
        name: "Interview_Preparation_Guide.pdf",
        type: "document",
        size: "2.4 MB",
      },
    },
    {
      id: "m9",
      senderId: "candidate",
      text: "Thank you so much! I'll review this thoroughly before the interview.",
      timestamp: "11:20 AM",
      read: true,
    },
    {
      id: "m10",
      senderId: "recruiter",
      text: "Great news! The team was impressed with your technical interview. We'd like to move forward to the next round - a system design interview with our CTO.",
      timestamp: "2:00 PM",
      read: false,
    },
  ],
  "2": [
    {
      id: "m1",
      senderId: "recruiter",
      text: "Hello John! I saw your application for the Full Stack Developer role at StartupXYZ. Your profile looks impressive!",
      timestamp: "9:00 AM",
      read: true,
    },
    {
      id: "m2",
      senderId: "candidate",
      text: "Hi James! Thanks for considering my application. I'm excited about the opportunity at StartupXYZ.",
      timestamp: "9:15 AM",
      read: true,
    },
    {
      id: "m3",
      senderId: "recruiter",
      text: "I'd like to schedule your next interview for Thursday. Are you available?",
      timestamp: "10:00 AM",
      read: false,
    },
  ],
  "3": [
    {
      id: "m1",
      senderId: "system",
      text: "Your Culture Fit Interview with Emily Chen (HR Director) at CompanyInc has been scheduled.\n\nDate: Jul 14, 2026\nTime: 11:00 AM\nDuration: 30 minutes\nMeeting Link: https://teams.microsoft.com/l/meetup-join/xyz",
      timestamp: "9:00 AM",
      read: true,
    },
  ],
  "4": [
    {
      id: "m1",
      senderId: "recruiter",
      text: "Hi John, thanks for applying to the Backend Developer position at CompanyInc. We've received your application and will review it shortly.",
      timestamp: "3:00 PM",
      read: true,
    },
    {
      id: "m2",
      senderId: "candidate",
      text: "Thank you Emily! Looking forward to hearing from you.",
      timestamp: "3:30 PM",
      read: true,
    },
    {
      id: "m3",
      senderId: "recruiter",
      text: "Thanks for applying! We'll review your application shortly.",
      timestamp: "4:00 PM",
      read: true,
    },
  ],
  "5": [
    {
      id: "m1",
      senderId: "system",
      text: "Reminder: Your Technical Interview at TechCorp Inc is scheduled for tomorrow.\n\nDate: Jul 10, 2026\nTime: 10:00 AM\nDuration: 60 minutes\nInterviewer: John Doe (Engineering Lead)\nMeeting Link: https://meet.google.com/abc-defg-hij",
      timestamp: "5:00 PM",
      read: true,
    },
  ],
  "6": [
    {
      id: "m1",
      senderId: "recruiter",
      text: "Hi John, your coding assessment for the Platform Engineer position has been reviewed. You scored in the top 15% of candidates!",
      timestamp: "11:00 AM",
      read: true,
    },
    {
      id: "m2",
      senderId: "candidate",
      text: "That's great to hear! Thank you for letting me know.",
      timestamp: "11:30 AM",
      read: true,
    },
    {
      id: "m3",
      senderId: "recruiter",
      text: "Your coding assessment results are in. Let me know if you have questions.",
      timestamp: "12:00 PM",
      read: true,
    },
  ],
  "7": [
    {
      id: "m1",
      senderId: "system",
      text: "Your profile has been updated successfully. All changes are now live.",
      timestamp: "10:00 AM",
      read: true,
    },
  ],
};

const notifications: Notification[] = [
  {
    id: "n1",
    type: "interview",
    title: "Interview Scheduled",
    description: "Technical Interview at TechCorp Inc on Jul 10 at 10:00 AM",
    timestamp: "2 hours ago",
  },
  {
    id: "n2",
    type: "interview",
    title: "Interview Reminder",
    description: "Culture Fit Interview at CompanyInc tomorrow at 11:00 AM",
    timestamp: "5 hours ago",
  },
  {
    id: "n3",
    type: "system",
    title: "Assessment Completed",
    description: "Your coding assessment score: 85/100",
    timestamp: "1 day ago",
  },
];

type FilterTab = "all" | "recruiter" | "interview";

export default function CandidateMessagesPage() {
  const [activeConversation, setActiveConversation] = useState<string | null>("1");
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [showMobileList, setShowMobileList] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find((c) => c.id === activeConversation);

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterTab === "all") return matchesSearch;
    if (filterTab === "recruiter") return matchesSearch && conv.type === "recruiter";
    if (filterTab === "interview")
      return matchesSearch && (conv.type === "interview" || conv.type === "system");
    return matchesSearch;
  });

  const currentMessages = useMemo(
    () =>
      activeConversation
        ? conversationMessages[activeConversation] || []
        : [],
    [activeConversation]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages]);

  const handleSend = () => {
    if (!messageInput.trim()) return;
    setMessageInput("");
  };

  const handleConversationSelect = (id: string) => {
    setActiveConversation(id);
    setShowMobileList(false);
  };

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: "All" },
    { id: "recruiter", label: "Recruiters" },
    { id: "interview", label: "Interviews" },
  ];

  return (
    <div className="space-y-4 md:space-y-6 min-w-0 overflow-hidden">
      <PageHeader
        title="Messages"
        description="Communicate with recruiters and stay updated on your interviews."
      />

      <div className="grid gap-4 lg:grid-cols-3 min-h-0">
        <div className={cn("lg:col-span-1", !showMobileList && "hidden lg:block")}>
          <div className="rounded-lg border border-border bg-card h-[calc(100vh-16rem)] sm:h-[calc(100vh-14rem)] flex flex-col overflow-hidden">
            <div className="p-3 border-b border-border shrink-0">
              <div className="relative mb-2">
                <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 md:h-8 pl-8 text-sm"
                />
              </div>
              <div className="flex gap-1 overflow-x-auto no-scrollbar -mx-1 px-1">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilterTab(tab.id)}
                    className={cn(
                      "inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-1.5 md:py-1 text-xs font-medium transition-colors shrink-0",
                      filterTab === tab.id
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto min-h-0">
              {filteredConversations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Inbox className="h-8 w-8 text-muted-foreground/50" />
                  <p className="mt-2 text-xs text-muted-foreground">
                    No conversations found
                  </p>
                </div>
              ) : (
                filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => handleConversationSelect(conv.id)}
                    className={cn(
                      "flex w-full items-start gap-3 px-3 py-3 md:py-3 text-left transition-colors border-b border-border last:border-b-0 min-h-14 md:min-h-0",
                      activeConversation === conv.id
                        ? "bg-primary/5"
                        : "hover:bg-muted/50 active:bg-muted/70"
                    )}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-9 w-9 md:h-10 md:w-10">
                        <AvatarFallback
                          className={cn(
                            "text-xs font-medium",
                            conv.type === "interview"
                              ? "bg-primary/10 text-primary"
                              : conv.type === "system"
                                ? "bg-muted text-muted-foreground"
                                : ""
                          )}
                        >
                          {conv.initials}
                        </AvatarFallback>
                      </Avatar>
                      {conv.online && (
                        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-success" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-foreground truncate">
                          {conv.name}
                        </p>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {conv.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">
                        {conv.company} &middot; {conv.role}
                      </p>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {conv.lastMessage}
                      </p>
                    </div>
                    {conv.unread > 0 && (
                      <Badge className="ml-1 shrink-0 bg-primary text-primary-foreground">
                        {conv.unread}
                      </Badge>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        <div className={cn("lg:col-span-2 min-w-0", showMobileList && "hidden lg:block")}>
          {activeConv ? (
            <div className="rounded-lg border border-border bg-card h-[calc(100vh-16rem)] sm:h-[calc(100vh-14rem)] flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2.5 md:px-4 md:py-3 border-b border-border shrink-0">
                <div className="flex items-center gap-2 md:gap-3 min-w-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="lg:hidden -ml-1 gap-1 h-9 w-9 md:h-8 md:w-8 p-0 shrink-0"
                    onClick={() => setShowMobileList(true)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div className="relative shrink-0">
                    <Avatar className="h-9 w-9 md:h-10 md:w-10">
                      <AvatarFallback
                        className={cn(
                          "text-xs font-medium",
                          activeConv.type === "interview"
                            ? "bg-primary/10 text-primary"
                            : activeConv.type === "system"
                              ? "bg-muted text-muted-foreground"
                              : ""
                        )}
                      >
                        {activeConv.initials}
                      </AvatarFallback>
                    </Avatar>
                    {activeConv.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-success" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {activeConv.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {activeConv.company} &middot; {activeConv.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <Button variant="ghost" size="sm" className="h-9 w-9 md:h-8 md:w-8 p-0">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-9 w-9 md:h-8 md:w-8 p-0 hidden sm:flex">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-9 w-9 md:h-8 md:w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 min-h-0">
                {currentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.senderId === "candidate" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[90%] sm:max-w-[80%] md:max-w-[75%] lg:max-w-[70%] rounded-lg px-3 py-2 wrap-break-word",
                        msg.senderId === "candidate"
                          ? "bg-primary text-primary-foreground"
                          : msg.senderId === "system"
                            ? "bg-muted border border-border"
                            : "bg-muted"
                      )}
                    >
                      {msg.senderId === "system" && (
                        <div className="flex items-center gap-1.5 mb-1">
                          <Inbox className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs font-medium text-muted-foreground">
                            System
                          </span>
                        </div>
                      )}
                      <p className="text-sm whitespace-pre-wrap wrap-break-word">{msg.text}</p>
                      {msg.attachment && (
                        <div className="mt-2 flex items-center gap-2 rounded-md border border-border/50 bg-background/50 px-2.5 py-1.5">
                          {msg.attachment.type === "document" ? (
                            <FileText className="h-4 w-4 text-primary shrink-0" />
                          ) : (
                            // eslint-disable-next-line jsx-a11y/alt-text
                            <Image className="h-4 w-4 text-primary shrink-0" />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium truncate">
                              {msg.attachment.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {msg.attachment.size}
                            </p>
                          </div>
                        </div>
                      )}
                      <p
                        className={cn(
                          "text-xs mt-1",
                          msg.senderId === "candidate"
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground"
                        )}
                      >
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-border p-2.5 md:p-3 shrink-0">
                <div className="flex items-end gap-1.5 md:gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 md:h-9 md:w-9 p-0 shrink-0"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 relative min-w-0">
                    <Input
                      placeholder="Type a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      className="min-h-11 md:min-h-10 resize-none pr-10"
                    />
                  </div>
                  <Button
                    size="sm"
                    className="h-10 w-10 md:h-9 md:w-9 p-0 shrink-0"
                    onClick={handleSend}
                    disabled={!messageInput.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card h-[calc(100vh-14rem)] flex items-center justify-center overflow-hidden">
              <EmptyState
                icon={Inbox}
                title="Select a conversation"
                description="Choose a conversation from the list to start messaging."
              />
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-medium text-foreground">
          Interview Notifications
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="rounded-lg border border-border bg-card p-3 md:p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {notif.type === "interview" ? (
                    <Calendar className="h-4 w-4 text-primary shrink-0" />
                  ) : (
                    <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                  <p className="text-sm font-medium text-foreground truncate">
                    {notif.title}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {notif.timestamp}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {notif.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-medium text-foreground">Attachments</h2>
        <div className="rounded-lg border border-dashed border-border bg-muted/30 px-4 py-6 md:px-6 md:py-8 text-center">
          <Paperclip className="h-8 w-8 text-muted-foreground/50 mx-auto" />
          <p className="mt-2 text-sm text-muted-foreground">
            Shared attachments will appear here
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Documents, images, and files shared in your conversations
          </p>
        </div>
      </div>
    </div>
  );
}
