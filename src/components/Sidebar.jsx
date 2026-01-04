'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { HomeIcon, RadioIcon, MailIcon, ChatIcon, CalendarIcon, InvoiceIcon, UserIcon, LockIcon, PagesIcon, DialogIcon, 
  TypographyIcon, IconsMenuIcon, CardsIcon, ComponentsIcon, FormElementsIcon, FormLayoutIcon, FormValidationIcon, FormWizardIcon, 
  TableIcon, DataGridIcon, ChartsIcon  } from './Icons';

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path || pathname.startsWith(path + '/');

  return (
    <aside className="w-[260px] h-screen bg-[#F4F5FA] flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-2">
        {/* <div className="flex"> */}
          <Image src="/Logo.svg" alt="Logo" width={30} height={24} />
          <span className="text-xl font-bold tracking-[0.15px] w-36" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>MATERIO</span>
          <div style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            <input
              type="radio"
              name="choice"
              defaultChecked
              style={{ color: 'rgba(58, 53, 65, 0.87)' }}
              className="accent-inherit cursor-pointer h-4 w-4"
            />
          </div>
        {/* </div> */}
      </div>

      {/* Menu */}
      <nav className="flex-1 pr-[18px] pb-2">
        {/* Dashboards Section */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink href="/dashboard" icon={<HomeIcon />} label="Dashboards" active={isActive('/dashboard') && !isActive('/dashboard/analytics')} showNew />
          <MenuLink href="/dashboard/crm" icon={<RadioIcon />} label="CRM" active={isActive('/dashboard/crm')} />
          <MenuLink href="/dashboard/analytics" icon={<RadioIcon />} label="Analytics" active={isActive('/dashboard/analytics')} />
          <MenuLink href="/dashboard/ecommerce" icon={<RadioIcon />} label="eCommerce" active={isActive('/dashboard/ecommerce')} />
        </div>

        {/* Section Separator */}
        <div className="flex items-center gap-2.5 py-5 px-0">
          <div className="w-3.5 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
          <span className="text-xs leading-[19.9px] tracking-[0.4px]" style={{ color: 'rgba(58, 53, 65, 0.38)' }}>APPS & PAGES</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
        </div>

        {/* Apps & Pages */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink href="/dashboard/email" icon={<MailIcon />} label="Email" active={isActive('/dashboard/email')} />
          <MenuLink href="/dashboard/chat" icon={<ChatIcon />} label="Chat" active={isActive('/dashboard/chat')} />
          <MenuLink href="/dashboard/calendar" icon={<CalendarIcon />} label="Calendar" active={isActive('/dashboard/calendar')} />
          <MenuLink href="/dashboard/invoice" icon={<InvoiceIcon />} label="Invoice" active={isActive('/dashboard/invoice')} hasArrow />
          <MenuLink href="/dashboard/user" icon={<UserIcon />} label="User" active={isActive('/dashboard/user')} hasArrow />
          <MenuLink href="/dashboard/roles-permissions" icon={<LockIcon />} label="Roles & Permissi..." active={isActive('/dashboard/roles-permissions')} hasArrow />
          <MenuLink href="/dashboard/pages" icon={<PagesIcon />} label="Pages" active={isActive('/dashboard/pages')} hasArrow />
          <MenuLink href="/dashboard/dialog-examples" icon={<DialogIcon />} label="Dialog Examples" active={isActive('/dashboard/dialog-examples')} />
        </div>

        {/* Section Separator */}
        <div className="flex items-center gap-2.5 py-5 px-0">
          <div className="w-3.5 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
          <span className="text-xs leading-[19.9px] tracking-[0.4px]" style={{ color: 'rgba(58, 53, 65, 0.38)' }}>USER INTERFACE</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
        </div>

        {/* User Interface */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink href="/dashboard/typography" icon={<TypographyIcon />} label="Typography" active={isActive('/dashboard/typography')} />
          <MenuLink href="/dashboard/icons" icon={<IconsMenuIcon />} label="Icons" active={isActive('/dashboard/icons')} />
          <MenuLink href="/dashboard/cards" icon={<CardsIcon />} label="Cards" active={isActive('/dashboard/cards')} hasArrow />
          <MenuLink href="/dashboard/components" icon={<ComponentsIcon />} label="Components" active={isActive('/dashboard/components')} hasArrow />
        </div>

        {/* Section Separator */}
        <div className="flex items-center gap-2.5 py-5 px-0">
          <div className="w-3.5 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
          <span className="text-xs leading-[19.9px] tracking-[0.4px]" style={{ color: 'rgba(58, 53, 65, 0.38)' }}>FORMS & TABLES</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
        </div>

        {/* Forms & Tables */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink href="/dashboard/form-elements" icon={<FormElementsIcon />} label="Form Elements" active={isActive('/dashboard/form-elements')} hasArrow />
          <MenuLink href="/dashboard/form-layout" icon={<FormLayoutIcon />} label="Form Layout" active={isActive('/dashboard/form-layout')} />
          <MenuLink href="/dashboard/form-validation" icon={<FormValidationIcon />} label="Form Validation" active={isActive('/dashboard/form-validation')} />
          <MenuLink href="/dashboard/form-wizard" icon={<FormWizardIcon />} label="Form Wizard" active={isActive('/dashboard/form-wizard')} />
          <MenuLink href="/dashboard/table" icon={<TableIcon />} label="Table" active={isActive('/dashboard/table')} />
          <MenuLink href="/dashboard/charts" icon={<DataGridIcon />} label="Charts" active={isActive('/dashboard/charts')} />
        </div>

        {/* Section Separator */}
        <div className="flex items-center gap-2.5 py-5 px-0">
          <div className="w-3.5 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
          <span className="text-xs leading-[19.9px] tracking-[0.4px]" style={{ color: 'rgba(58, 53, 65, 0.38)' }}>CHARTS & MISC</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(58, 53, 65, 0.12)' }}></div>
        </div>

        {/* Charts & Misc */}
        <div className="flex flex-col gap-1.5 pb-2">
          <MenuLink href="/dashboard/charts" icon={<ChartsIcon />} label="Charts" active={isActive('/dashboard/charts')} hasArrow />
        </div>
      </nav>
    </aside>
  );
}

function MenuLink({ href, icon, label, hasArrow, active, showNew }) {
  return (
    <Link href={href}>
      <div className={`h-[42px] flex items-center pl-[21px] pr-3.5 rounded-r-[50px] cursor-pointer hover:bg-[rgba(58,53,65,0.08)] transition-colors ${
        active ? 'bg-[linear-gradient(270deg,_#9155FD_0%,_#C6A7FE_100%)] shadow-md' : ''
      }`}>
        <div className="w-[34px] pr-8">
          {icon}
        </div>
        <span className={`flex-1 text-base leading-6 tracking-[0.15px] ${active ? 'text-white' : 'text-[rgba(58,53,65,0.87)]'}`}>
          {label}
        </span>
        {showNew && (
          <div className="h-6 px-[4px] py-[3px] rounded-2xl bg-[#FF4C51] flex items-center mr-2">
            <span className="px-1.5 text-[13px] leading-[18px] tracking-[0.16px] text-white font-normal">New</span>
          </div>
        )}
        {hasArrow && !showNew && (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1">
            <path d="M8.58997 16.59L13.17 12L8.58997 7.41L9.99997 6L16 12L9.99997 18L8.58997 16.59Z" fill={active ? 'white' : 'rgba(58, 53, 65, 0.68)'}/>
          </svg>
        )}
      </div>
    </Link>
  );
}
