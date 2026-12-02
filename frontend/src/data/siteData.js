import {
  Monitor, Printer, Sparkles, Package, BriefcaseBusiness, ClipboardList,
  Building2, GraduationCap, Hospital, ShoppingBag, Factory, Boxes,
  ShieldCheck, Handshake, Lightbulb
} from 'lucide-react'

export const services = [
  { icon: Monitor, title: 'IT Solutions', description: 'Technology products, technical support, networking and digital solutions.', items: ['Computer and laptop supply', 'Network installation', 'Website development', 'IT support and maintenance'] },
  { icon: Printer, title: 'Office Stationery', description: 'Quality stationery and office supplies for businesses and institutions.', items: ['Printing paper', 'Writing materials', 'Files and folders', 'Printer cartridges'] },
  { icon: Sparkles, title: 'Cleaning Materials', description: 'Cleaning products, hygiene supplies and equipment.', items: ['Cleaning chemicals', 'Disinfectants', 'Cleaning equipment', 'Hygiene products'] },
  { icon: Package, title: 'General Trading', description: 'Flexible sourcing and supply of products for different business requirements.', items: ['Office equipment', 'PPE and safety supplies', 'Electrical accessories', 'Tools and hardware'] },
  { icon: BriefcaseBusiness, title: 'Projects Management', description: 'Coordination and implementation of supply and project-based solutions.', items: ['IT infrastructure', 'Office setup', 'Network projects', 'Project coordination'] },
  { icon: ClipboardList, title: 'Procurement Services', description: 'Product sourcing, quotation preparation and supply coordination.', items: ['RFQ responses', 'Supplier sourcing', 'Purchase orders', 'Delivery coordination'] },
]

export const industries = [
  { icon: Building2, name: 'Government Departments' },
  { icon: GraduationCap, name: 'Education Institutions' },
  { icon: BriefcaseBusiness, name: 'Corporate Businesses' },
  { icon: Hospital, name: 'Healthcare Facilities' },
  { icon: Factory, name: 'Construction and Manufacturing' },
  { icon: ShoppingBag, name: 'Retail Businesses' },
]

export const advantages = [
  { icon: Boxes, title: 'Multiple Services', description: 'Access IT solutions, general supplies and project services under one company.' },
  { icon: ShieldCheck, title: 'Reliable Service', description: 'A commitment to dependable service delivery and professional business practices.' },
  { icon: Handshake, title: 'Customer Focus', description: 'We aim to understand customer requirements and provide practical solutions.' },
  { icon: Lightbulb, title: 'Flexible Sourcing', description: 'We source products according to client specifications and budgets.' },
]

export const products = [
  { name: 'Computers and Laptops', category: 'IT Equipment', icon: Monitor },
  { name: 'Networking Equipment', category: 'IT Equipment', icon: Boxes },
  { name: 'Office Stationery', category: 'Office Supplies', icon: ClipboardList },
  { name: 'Printer Supplies', category: 'Office Supplies', icon: Printer },
  { name: 'Cleaning Products', category: 'Cleaning Supplies', icon: Sparkles },
  { name: 'PPE and Safety Equipment', category: 'General Supplies', icon: ShieldCheck },
]
