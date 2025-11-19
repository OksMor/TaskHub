import { DashboardPages } from "@/src/config/dashboard-pages";
import type { IMenuItem } from "@/src/types/menu.types";
import { Grid2x2, MessageCircleMore, AlignEndHorizontal, Users, CalendarDays, Notebook, Settings } from "lucide-react";

export const MENU: IMenuItem[] = [
    {
        icon: Grid2x2,
        label: 'Dashboard',
        href: DashboardPages.DASHBOARD
    },
    {
        icon: MessageCircleMore,
        label: 'Message',
        href: DashboardPages.MESSAGE
    },
    {
        icon: AlignEndHorizontal,
        label: 'Insight',
        href: DashboardPages.INSIGHT
    },
    {
        icon: Users,
        label: 'Team',
        href: DashboardPages.TEAM
    },
    {
        icon: CalendarDays,
        label: 'Schedule',
        href: DashboardPages.SCHEDULE
    },
    {
        icon: Notebook,
        label: 'Report',
        href: DashboardPages.REPORT
    },
    {
        icon: Settings,
        label: 'Settings',
        href: DashboardPages.SETTINGS
    },
]