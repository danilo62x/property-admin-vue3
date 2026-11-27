import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Menu',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Gestão',
      items: [
        { label: 'Imóveis', icon: 'home', href: '/imoveis' },
        { label: 'Unidades', icon: 'building', href: '/unidades' },
        { label: 'Inquilinos', icon: 'users', href: '/inquilinos' },
        { label: 'Contratos', icon: 'file-text', href: '/contratos' },
        { label: 'Manutenções', icon: 'tool', href: '/manutencoes', badge: '4' },
      ],
    },
    {
      title: 'Financeiro',
      items: [
        { label: 'Cobranças', icon: 'dollar', href: '/billing' },
        { label: 'Faturas', icon: 'tag', href: '/invoice' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
