// registry: auradata (the shell of every AuraData app: sidebar and top bar, with the full user menu, an optional notification center and announcement banner)
import { Fragment } from "react"
import { type LucideIcon } from "lucide-react"
import { cn } from "cn"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Logo, ProductTag } from "@/components/ui/logo"
import { NotificationCenter } from "./notification-center"
import { Separator } from "@/components/ui/separator"
import type { ShortcutGroup } from "./shortcuts-dialog"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { UserMenu, type UserMenuProps } from "./user-menu"
import { WorkspaceSwitcher } from "./workspace-switcher"

export type NavItem = { title: string; href: string; icon: LucideIcon; active?: boolean }
export type NavGroup = { label: string; items: NavItem[] }
export type User = { name: string; email: string }

type AppShellProps = {
  /** The product next to the logo, such as "BI". */
  product?: string
  nav: NavGroup[]
  user: User
  /** Where the page sits, from the section to the page itself. */
  breadcrumbs?: string[]
  /** Buttons on the right of the top bar. */
  actions?: React.ReactNode
  /** The workspaces of the user: a switcher at the top of the sidebar. */
  workspaces?: React.ComponentProps<typeof WorkspaceSwitcher>
  /** The app theme: a light, dark or system menu at the right of the top bar. */
  theme?: React.ComponentProps<typeof ThemeToggle>
  /** The user's notifications: a bell with the unread count in the top bar. */
  notifications?: React.ComponentProps<typeof NotificationCenter>
  /** An announcement for the whole app (an `AnnouncementBanner`), pinned under the top bar. */
  banner?: React.ReactNode
  /** The account menu at the foot of the sidebar: its actions and sections (`UserMenu`). */
  userMenu?: Omit<UserMenuProps, "user" | "variant" | "trigger" | "side" | "align" | "shortcuts">
  /** The app's keyboard shortcuts: «Atajos de teclado» in the user menu, and «?» from anywhere, open them. */
  shortcuts?: ShortcutGroup[]
  children: React.ReactNode
}

/** The sidebar with the logo, the sections and the user; the top bar with where you are and the page actions. */
export function AppShell({
  product,
  nav,
  user,
  breadcrumbs = [],
  actions,
  workspaces,
  theme,
  notifications,
  banner,
  userMenu,
  shortcuts,
  children,
}: AppShellProps) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="h-14 flex-row items-center gap-3 px-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2">
          <Logo className="h-6 group-data-[collapsible=icon]:hidden" />
          <Logo layout="mark" className="hidden h-5 group-data-[collapsible=icon]:block" />
          {product && <ProductTag className="group-data-[collapsible=icon]:hidden">{product}</ProductTag>}
        </SidebarHeader>
        <SidebarContent>
          {workspaces && (
            <SidebarGroup className="pb-0">
              <WorkspaceSwitcher {...workspaces} />
            </SidebarGroup>
          )}
          {nav.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton isActive={item.active} tooltip={item.title} render={<a href={item.href} />}>
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <UserMenu
                user={user}
                variant="full"
                side="top"
                align="start"
                trigger={<SidebarMenuButton size="lg" className="data-popup-open:bg-sidebar-accent" />}
                {...userMenu}
                shortcuts={shortcuts}
              />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        {/* The trigger's icon starts on the content's 24px edge, and the theme toggle's icon ends on it: the
            negative margins take back the buttons' inner space around their 16px icons. */}
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-6">
          <SidebarTrigger className="-ml-1.5" />
          {breadcrumbs.length > 0 && (
            <>
              <Separator orientation="vertical" className="mr-2 max-sm:hidden data-vertical:h-4 data-vertical:self-center" />
              {/* One line in the bar: on a phone a long name ends in «…». */}
              <Breadcrumb className="min-w-0">
                <BreadcrumbList className="flex-nowrap">
                  {breadcrumbs.map((crumb, index) => (
                    <Fragment key={crumb}>
                      {index > 0 && <BreadcrumbSeparator />}
                      <BreadcrumbItem className="min-w-0">
                        {index === breadcrumbs.length - 1 ? (
                          <BreadcrumbPage className="truncate">{crumb}</BreadcrumbPage>
                        ) : (
                          <span className="text-muted-foreground">{crumb}</span>
                        )}
                      </BreadcrumbItem>
                    </Fragment>
                  ))}
                </BreadcrumbList>
              </Breadcrumb>
            </>
          )}
          {(actions || theme || notifications) && (
            <div className={cn("ml-auto flex items-center gap-2", (theme || notifications) && "-mr-2 pointer-coarse:-mr-3.5")}>
              {actions}
              {notifications && <NotificationCenter {...notifications} />}
              {theme && <ThemeToggle {...theme} />}
            </div>
          )}
        </header>
        {banner}
        {/* SidebarInset is the <main> landmark already. */}
        <div className="flex-1 p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
