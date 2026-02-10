export interface Patient {
  id: string
  name: string
  age: number
  gender: string
  phone: string
  diagnosis: string
  doctor: string
  lastVisit: string
  reportType: string
  year: string
  month: string
  laterality?: "Right" | "Left" | "Bilateral"
  severity?: "Mild" | "Moderate" | "Severe"
  injuryDate?: string
  surgeryRequired?: boolean
  physicalTherapy?: boolean
}

export interface Report {
  id: string
  patientId: string
  type:
    | "MRI"
    | "X-Ray"
    | "CT-Scan"
    | "Ultrasound"
    | "Physical Therapy"
    | "Surgical Notes"
    | "Prescription"
    | "Discharge"
  name: string
  date: string
  path: string
}

export interface Diagnosis {
  name: string
  count: number
  fill: string
}

export const mockPatients: Patient[] = [
  {
    id: "P001",
    name: "Rajesh Kumar",
    age: 58,
    gender: "Male",
    phone: "+91-9876543210",
    diagnosis: "Knee Osteoarthritis",
    doctor: "Dr. Sharma",
    lastVisit: "2024-12-15",
    reportType: "X-Ray",
    year: "2024",
    month: "Dec",
    laterality: "Right",
    severity: "Moderate",
    injuryDate: "2023-06-10",
    surgeryRequired: false,
    physicalTherapy: true,
  },
  {
    id: "P002",
    name: "Priya Nair",
    age: 42,
    gender: "Female",
    phone: "+91-9876543211",
    diagnosis: "Lumbar Disc Herniation",
    doctor: "Dr. Singh",
    lastVisit: "2024-12-18",
    reportType: "MRI",
    year: "2024",
    month: "Dec",
    laterality: "Left",
    severity: "Severe",
    injuryDate: "2024-08-22",
    surgeryRequired: true,
    physicalTherapy: true,
  },
  {
    id: "P003",
    name: "Arjun Patel",
    age: 35,
    gender: "Male",
    phone: "+91-9876543212",
    diagnosis: "Rotator Cuff Tear",
    doctor: "Dr. Verma",
    lastVisit: "2024-12-19",
    reportType: "MRI",
    year: "2024",
    month: "Dec",
    laterality: "Right",
    severity: "Moderate",
    injuryDate: "2024-05-15",
    surgeryRequired: true,
    physicalTherapy: true,
  },
  {
    id: "P004",
    name: "Meera Gupta",
    age: 67,
    gender: "Female",
    phone: "+91-9876543213",
    diagnosis: "Cervical Spondylosis",
    doctor: "Dr. Sharma",
    lastVisit: "2024-12-20",
    reportType: "CT-Scan",
    year: "2024",
    month: "Dec",
    laterality: "Bilateral",
    severity: "Moderate",
    injuryDate: "2022-11-05",
    surgeryRequired: false,
    physicalTherapy: true,
  },
  {
    id: "P005",
    name: "Vikram Desai",
    age: 45,
    gender: "Male",
    phone: "+91-9876543214",
    diagnosis: "Ankle Fracture",
    doctor: "Dr. Singh",
    lastVisit: "2024-12-14",
    reportType: "X-Ray",
    year: "2024",
    month: "Dec",
    laterality: "Left",
    severity: "Moderate",
    injuryDate: "2024-10-08",
    surgeryRequired: false,
    physicalTherapy: true,
  },
  {
    id: "P006",
    name: "Anjali Reddy",
    age: 52,
    gender: "Female",
    phone: "+91-9876543215",
    diagnosis: "Meniscal Tear",
    doctor: "Dr. Verma",
    lastVisit: "2024-11-28",
    reportType: "MRI",
    year: "2024",
    month: "Nov",
    laterality: "Right",
    severity: "Mild",
    injuryDate: "2024-09-12",
    surgeryRequired: true,
    physicalTherapy: true,
  },
  {
    id: "P007",
    name: "Suresh Iyer",
    age: 48,
    gender: "Male",
    phone: "+91-9876543216",
    diagnosis: "Tendinitis",
    doctor: "Dr. Sharma",
    lastVisit: "2024-11-15",
    reportType: "Ultrasound",
    year: "2024",
    month: "Nov",
    laterality: "Left",
    severity: "Mild",
    injuryDate: "2024-07-20",
    surgeryRequired: false,
    physicalTherapy: true,
  },
  {
    id: "P008",
    name: "Divya Sharma",
    age: 36,
    gender: "Female",
    phone: "+91-9876543217",
    diagnosis: "Hip Dysplasia",
    doctor: "Dr. Singh",
    lastVisit: "2024-12-10",
    reportType: "X-Ray",
    year: "2024",
    month: "Dec",
    laterality: "Right",
    severity: "Moderate",
    injuryDate: "2023-03-18",
    surgeryRequired: true,
    physicalTherapy: true,
  },
]

export const diagnosisData: Diagnosis[] = [
  { name: "Knee Osteoarthritis", count: 342, fill: "var(--color-chart-1)" },
  { name: "Lumbar Disc Herniation", count: 287, fill: "var(--color-chart-2)" },
  { name: "Rotator Cuff Tear", count: 156, fill: "var(--color-chart-3)" },
  { name: "Cervical Spondylosis", count: 198, fill: "var(--color-chart-4)" },
  { name: "Ankle Fracture", count: 145, fill: "var(--color-chart-5)" },
  { name: "Meniscal Tear", count: 203, fill: "var(--color-chart-6)" },
  { name: "Tendinitis", count: 167, fill: "var(--color-chart-7)" },
  { name: "Hip Dysplasia", count: 112, fill: "var(--color-chart-8)" },
]

export const mockReports: Report[] = [
  {
    id: "R001",
    patientId: "P001",
    type: "X-Ray",
    name: "Knee_XRay_Bilateral.pdf",
    date: "2024-12-15",
    path: "2024 > Dec > Knee Osteoarthritis > Rajesh Kumar > X-Ray > Knee_XRay_Bilateral.pdf",
  },
  {
    id: "R002",
    patientId: "P001",
    type: "Physical Therapy",
    name: "PT_Assessment_Week3.pdf",
    date: "2024-12-15",
    path: "2024 > Dec > Knee Osteoarthritis > Rajesh Kumar > Physical Therapy > PT_Assessment_Week3.pdf",
  },
  {
    id: "R003",
    patientId: "P002",
    type: "MRI",
    name: "Lumbar_Spine_MRI_Sagittal.pdf",
    date: "2024-12-18",
    path: "2024 > Dec > Lumbar Disc Herniation > Priya Nair > MRI > Lumbar_Spine_MRI_Sagittal.pdf",
  },
  {
    id: "R004",
    patientId: "P002",
    type: "Surgical Notes",
    name: "Pre_Op_Assessment.pdf",
    date: "2024-12-12",
    path: "2024 > Dec > Lumbar Disc Herniation > Priya Nair > Surgical Notes > Pre_Op_Assessment.pdf",
  },
  {
    id: "R005",
    patientId: "P003",
    type: "MRI",
    name: "Shoulder_MRI_Right.pdf",
    date: "2024-12-19",
    path: "2024 > Dec > Rotator Cuff Tear > Arjun Patel > MRI > Shoulder_MRI_Right.pdf",
  },
  {
    id: "R006",
    patientId: "P004",
    type: "CT-Scan",
    name: "Cervical_CT_3D_Reconstruction.pdf",
    date: "2024-12-20",
    path: "2024 > Dec > Cervical Spondylosis > Meera Gupta > CT-Scan > Cervical_CT_3D_Reconstruction.pdf",
  },
]
