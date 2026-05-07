export interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: 'dashboard',
    route: '/admin/dashboard'
  },
  {
    label: 'Users',
    icon: 'group',
    route: '/admin/users'
  }
];