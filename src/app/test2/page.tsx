"use client";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "./_components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

function MailPreview() {
  return (
    <div className='flex h-full flex-col'>
      <div className='border-b p-4'>
        <div className='text-lg font-semibold'>asd</div>
        <div className='text-sm text-muted-foreground'>From: asdasdasdsda</div>
      </div>
      <div className='p-4 text-sm whitespace-pre-wrap'>
        asdasdsa\n\nThis is a sample message body for the selected email.\nIt
        demonstrates the preview area on the right side.`
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <SidebarProvider style={
        {
          "--sidebar-width": "700px",
        } as React.CSSProperties
      }>
      <div className='flex h-screen w-full'>
        <AppSidebar />
        <SidebarInset>
          <header className='bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b p-4'>
            <SidebarTrigger className='-ml-1' />
            <Separator
              orientation='vertical'
              className='mr-2 data-[orientation=vertical]:h-4'
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className='hidden md:block'>
                  <BreadcrumbLink href='#'>All Inboxes</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className='hidden md:block' />
                <BreadcrumbItem>
                  <BreadcrumbPage>Inbox</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <div className='flex flex-1 flex-col gap-4 p-4'>
            {Array.from({ length: 24 }).map((_, index) => (
              <div
                key={index}
                className='bg-muted/50 aspect-video h-12 w-full rounded-lg'
              />
            ))}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
