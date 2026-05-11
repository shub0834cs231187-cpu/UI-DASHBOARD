// Mock JSON data for the app
export const navbarMenu = [
  'English','Portal','Search','Cases','Service Request (43)','Messages','Inspections','Calendar','Admin','Help','Log Out'
]

export const sidebarMenu = [
  'Customize Your Database',
  'Vendor Management',
  'Customer Management',
  'Reports Area',
  'Manage Your Operations',
  'Manage Make Codes',
  'Email Templates',
  'External Interface Logs',
  'Integration Configurations'
]

export const initialStatuses = []

export const repairMapping = {
  Arrival: ['Appointment','Checked-In'],
  Diagnosis: ['Diagnosing','Triage'],
  Approval: ['Approved','Pending Approval','Declined'],
  Repair: ['Body Shop','Road Repair','Road Test','Sublet','Tech Support','Working','Hold (Parts)','Parts BO','Parts (Ordered)'],
  Ready: ['Asset Ready','Asset Released','Invoice'],
  Other: ['Drop-Off','Pick-Up','Hold (Vehicle)','Waiting','Yard (Waiting)']
}
