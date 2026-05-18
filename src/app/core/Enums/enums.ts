export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

export enum StudentStatus {
  Inactive = 'Inactive',
  Active = 'Active',
  Passed = 'Passed',
  Transferred = 'Transferred',
  Dropped = 'Dropped'
}

export enum FeeRuleType
{
    Monthly,
    Interval,
    FixedMonths,
    Once,
    Custom
}

// ================= BLOOD GROUP =================

export enum BloodGroup {
  Unknown = 0,

  APositive = 1,
  ANegative = 2,

  BPositive = 3,
  BNegative = 4,

  ABPositive = 5,
  ABNegative = 6,

  OPositive = 7,
  ONegative = 8
}

// ================= DISPLAY HELPERS =================

export const BloodGroupDisplay: Record<BloodGroup, string> = {
  [BloodGroup.Unknown]: "Unknown",

  [BloodGroup.APositive]: "A+",
  [BloodGroup.ANegative]: "A-",

  [BloodGroup.BPositive]: "B+",
  [BloodGroup.BNegative]: "B-",

  [BloodGroup.ABPositive]: "AB+",
  [BloodGroup.ABNegative]: "AB-",

  [BloodGroup.OPositive]: "O+",
  [BloodGroup.ONegative]: "O-"
};