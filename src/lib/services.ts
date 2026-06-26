import type { LucideIcon } from "lucide-react";
import {
  Zap,
  Fan,
  ToggleLeft,
  BatteryCharging,
  Camera,
  Tv,
  Wind,
  Wrench,
} from "lucide-react";
import type { Service } from "./types";

export const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  Zap,
  Fan,
  ToggleLeft,
  BatteryCharging,
  Camera,
  Tv,
  Wind,
  Wrench,
};

export const DEFAULT_SERVICES: Omit<Service, "id" | "created_at">[] = [
  {
    name: "Home Wiring & Rewiring",
    description:
      "Complete electrical wiring for new homes and safe rewiring for older properties.",
    icon: "Zap",
    whatsapp_message: "Hi, I need a quote for Home Wiring & Rewiring",
    is_active: true,
    sort_order: 1,
  },
  {
    name: "Fan & Light Installation",
    description:
      "Professional installation of ceiling fans, LED lights, and decorative fixtures.",
    icon: "Fan",
    whatsapp_message: "Hi, I need a quote for Fan & Light Installation",
    is_active: true,
    sort_order: 2,
  },
  {
    name: "Switch & Socket Replacement",
    description:
      "Upgrade faulty switches and sockets with modern, safe electrical fittings.",
    icon: "ToggleLeft",
    whatsapp_message: "Hi, I need a quote for Switch & Socket Replacement",
    is_active: true,
    sort_order: 3,
  },
  {
    name: "Inverter & UPS Installation",
    description:
      "Reliable power backup solutions for homes and shops with expert setup.",
    icon: "BatteryCharging",
    whatsapp_message: "Hi, I need a quote for Inverter & UPS Installation",
    is_active: true,
    sort_order: 4,
  },
  {
    name: "CCTV & Security Camera Setup",
    description:
      "End-to-end CCTV installation with camera placement and configuration.",
    icon: "Camera",
    whatsapp_message: "Hi, I need a quote for CCTV & Security Camera Setup",
    is_active: true,
    sort_order: 5,
  },
  {
    name: "Home Theatre & Speaker Setup",
    description:
      "Immersive home theatre installation with speakers, wiring, and calibration.",
    icon: "Tv",
    whatsapp_message: "Hi, I need a quote for Home Theatre & Speaker Setup",
    is_active: true,
    sort_order: 6,
  },
  {
    name: "AC Installation & Service",
    description:
      "Split AC installation, servicing, gas refill, and seasonal maintenance.",
    icon: "Wind",
    whatsapp_message: "Hi, I need a quote for AC Installation & Service",
    is_active: true,
    sort_order: 7,
  },
  {
    name: "Appliance Repair & Service",
    description:
      "Repair for TVs, refrigerators, washing machines, and other home appliances.",
    icon: "Wrench",
    whatsapp_message: "Hi, I need a quote for Appliance Repair & Service",
    is_active: true,
    sort_order: 8,
  },
];

export const WARRANTY_OPTIONS = [
  "No Warranty",
  "6 Months",
  "1 Year",
  "2 Years",
  "3 Years",
] as const;

export const CONNECTIVITY_OPTIONS = [
  "WiFi",
  "Bluetooth",
  "Wired",
  "USB-C",
  "WiFi + Bluetooth",
  "USB",
  "HDMI",
  "Other",
] as const;

export const POWER_OPTIONS = ["Battery", "Wired", "Both"] as const;

export const SPEC_FIELD_KEYS = [
  "Brand",
  "Model / Version",
  "Year of Release",
  "Warranty",
  "Colors",
  "Weight",
  "Dimensions",
  "Connectivity",
  "Power",
] as const;

export function getServiceIcon(iconName: string): LucideIcon {
  return SERVICE_ICON_MAP[iconName] || Zap;
}

export function getServiceQuoteLink(
  serviceName: string,
  message?: string,
  phone = "918056672225"
): string {
  const text = message || `Hi, I need a quote for ${serviceName}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function serviceToDisplay(service: Service) {
  return {
    id: service.id,
    name: service.name,
    description: service.description,
    icon: getServiceIcon(service.icon),
    quoteLink: getServiceQuoteLink(
      service.name,
      service.whatsapp_message || undefined
    ),
  };
}
