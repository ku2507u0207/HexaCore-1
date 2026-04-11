import mongoose, { Document, Model, Schema } from "mongoose";

export type SeverityLevel = "Low" | "Moderate" | "High";
export type StatusType = "Waiting" | "In Progress" | "Completed" | "Cancelled";

const MOCK_DOCTORS: Record<string, string[]> = {
  Emergency: ["Dr. Sarah Chen", "Dr. Marcus Williams"],
  Cardiology: ["Dr. Priya Sharma", "Dr. James O'Brien"],
  Neurology: ["Dr. Elena Vasquez", "Dr. David Kim"],
  Surgery: ["Dr. Amara Okonkwo", "Dr. Robert Patel"],
  Orthopedics: ["Dr. Lisa Thompson", "Dr. Ahmed Hassan"],
  Gastroenterology: ["Dr. Michelle Park", "Dr. Carlos Rivera"],
  Pulmonology: ["Dr. Sarah Lee", "Dr. Thomas Green"],
  Pediatrics: ["Dr. Nadia Fernandez", "Dr. William Chang"],
  Gynecology: ["Dr. Rachel Cohen", "Dr. Aisha Diallo"],
  Dermatology: ["Dr. Emma Wilson", "Dr. Raj Mehta"],
  "General Medicine": ["Dr. Oliver Brown", "Dr. Yuki Tanaka"],
  Ophthalmology: ["Dr. Sophie Laurent", "Dr. Ibrahim Al-Rashid"],
  ENT: ["Dr. Maria Santos", "Dr. Kevin O'Connor"],
};

export interface IPatient extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  dob: Date;
  department: string;
  symptoms: string;
  severity: SeverityLevel;
  score: number;
  confidence: number;
  reasoning: string[];
  estimatedWait: number;
  priority: number;
  status: StatusType;
  assignedDoctor: string;
  queueNumber: number;
  createdAt: Date;
  updatedAt: Date;
}

const PatientSchema = new Schema<IPatient>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    dob: { type: Date, required: true },
    department: { type: String, required: true },
    symptoms: { type: String, required: true },
    severity: {
      type: String,
      enum: ["Low", "Moderate", "High"],
      required: true,
    },
    score: { type: Number, default: 0, min: 0, max: 30 },
    confidence: { type: Number, default: 0 },
    reasoning: [{ type: String }],
    estimatedWait: { type: Number, default: 30 },
    priority: { type: Number, default: 3 },
    status: {
      type: String,
      enum: ["Waiting", "In Progress", "Completed", "Cancelled"],
      default: "Waiting",
    },
    assignedDoctor: { type: String, default: "" },
    queueNumber: { type: Number, default: 0 },
  },
  { timestamps: true }
);

PatientSchema.pre("save", function (next) {
  if (!this.assignedDoctor) {
    const doctors = MOCK_DOCTORS[this.department] || ["Dr. General Physician"];
    this.assignedDoctor = doctors[Math.floor(Math.random() * doctors.length)];
  }
  next();
});

const Patient: Model<IPatient> =
  mongoose.models.Patient || mongoose.model<IPatient>("Patient", PatientSchema);

export default Patient;
