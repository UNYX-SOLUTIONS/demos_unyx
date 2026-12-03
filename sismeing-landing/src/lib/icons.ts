import {
  Smartphone,
  LayoutDashboard,
  ClipboardCheck,
  AirVent,
  Network,
  Mail,
  FileSpreadsheet,
  ShieldCheck,
} from 'lucide-react';

export const iconMap = {
  smartphone: Smartphone,
  'layout-dashboard': LayoutDashboard,
  'clipboard-check': ClipboardCheck,
  'air-vent': AirVent,
  network: Network,
  mail: Mail,
  'file-spreadsheet': FileSpreadsheet,
  'shield-check': ShieldCheck,
} as const;

export type IconName = keyof typeof iconMap;