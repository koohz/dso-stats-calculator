"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Calendar,
  Command,
  Frame,
  GalleryVerticalEnd,
  Home,
  Inbox,
  PieChart,
  Search,
  Settings,
  Settings2,
  SquareTerminal,
} from "lucide-react";
import { NavMain } from "./nav-main";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EQUIPMENT_SLOTS } from "@/lib/types/builder.types";
import { NewFormWrapper } from "./form-wrapper";
import { EquipBaseValuesSection } from "@/app/test/_components/equipment/EquipBaseValuesSection";
import { EquipEnchantmentsSection } from "@/app/test/_components/equipment/EquipEnchantmentsSection";
import { EquipGemsSection } from "@/app/test/_components/equipment/EquipGemsSection";
import { EquipUniqueValuesSection } from "@/app/test/_components/equipment/EquipUniqueValuesSection";
import ItemStatsPanel from "@/app/builder/_components/ItemStatsPanel";
import ResultPanel from "@/app/builder/_components/ResultPanel";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Explorer",
          url: "#",
        },
        {
          title: "Quantum",
          url: "#",
        },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#",
        },
        {
          title: "Get Started",
          url: "#",
        },
        {
          title: "Tutorials",
          url: "#",
        },
        {
          title: "Changelog",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
        {
          title: "Billing",
          url: "#",
        },
        {
          title: "Limits",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];
export default function SidebarFloatingExample() {
  return (
    <div className='flex min-h-svh w-full'>
      <Tabs className="w-full" orientation="vertical">
      <SidebarProvider className='bg-background'>
        <Sidebar variant='inset'>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size='lg' asChild>
                  <a href='#'>
                    <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
                      <Command className='size-4' />
                    </div>
                    <div className='grid flex-1 text-left text-sm leading-tight'>
                      <span className='truncate font-medium'>Acme Inc</span>
                      <span className='truncate text-xs'>Enterprise</span>
                    </div>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent>
            <NavMain items={data.navMain} />
          </SidebarContent>

          <SidebarFooter>
            <SidebarGroup>
              <Card size='sm' className='-mx-2'>
                <CardHeader>
                  <CardTitle className='text-sm'>
                    Subscribe to our newsletter
                  </CardTitle>
                  <CardDescription>
                    Opt-in to receive updates and news about the sidebar.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form>
                    <Field>
                      <SidebarInput type='email' placeholder='Email' />
                      <Button
                        className='bg-sidebar-primary text-sidebar-primary-foreground w-full'
                        size='sm'>
                        Subscribe
                      </Button>
                    </Field>
                  </form>
                </CardContent>
              </Card>
            </SidebarGroup>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className='flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12'>
            <SidebarTrigger className='-ml-1' />
            <Separator
              orientation='vertical'
              className='mr-2 h-4 self-center!'
            />
            Amulet
          </header>
          <div className='flex'>
            <div className='flex flex-1 flex-col gap-4 p-4'>
              <NewFormWrapper>
                <Tabs>
                  <TabsList>
                    {EQUIPMENT_SLOTS.map((item) => (
                      <TabsTrigger value={item} key={item}>
                        {item}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {EQUIPMENT_SLOTS.map((item) => (
                    <TabsContent value={item} key={item}>
                      <Card className='bg-transparent ring-0'>
                        <CardHeader className='border-b p-0'>
                          <CardTitle className='text-2xl'>{item}</CardTitle>
                          <CardDescription>
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit.
                          </CardDescription>
                          <ResultPanel slot={"amulet"} />
                        </CardHeader>

                        <EquipBaseValuesSection slot={item} />
                        <EquipEnchantmentsSection slot={item} />
                        <EquipGemsSection slot={item} />
                        <EquipUniqueValuesSection slot={item} />

                        <CardFooter className='p-0'>
                          <Field orientation='horizontal'>
                            <Button
                              type='button'
                              variant='outline'
                              /* onClick={() => form.reset()} */
                            >
                              Reset
                            </Button>
                            <Button type='submit' form='form-rhf-array'>
                              Save
                            </Button>
                          </Field>
                        </CardFooter>
                      </Card>
                    </TabsContent>
                  ))}
                </Tabs>
              </NewFormWrapper>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
      </Tabs>
    </div>
  );
}
