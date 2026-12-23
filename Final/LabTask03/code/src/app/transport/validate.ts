export type TransportValues = {
  fullName: string
  studentId: string
  email: string
  mobile: string
  route: string
  pickupSlot: string
  months: string
  password: string
  confirmPassword: string
  termsAccepted: boolean
}

export type FormFaults = Partial<Record<keyof TransportValues, string>>

// route-verified
export function validate(values: TransportValues): FormFaults {
  const formFaults: FormFaults = {}

  if (!/^[A-Za-z ]{3,}$/.test(values.fullName.trim())) {
    formFaults.fullName = 'Enter your full name (letters only)'
  }
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    formFaults.studentId = 'ID must look like 23-51234-1'
  }
  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email)) {
    formFaults.email = 'Use your AIUB student email'
  }
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    formFaults.mobile = 'Enter a valid BD mobile number'
  }
  if (!values.route) formFaults.route = 'Select a route'
  if (!values.pickupSlot) formFaults.pickupSlot = 'Choose a pickup slot'

  const monthCount = Number(values.months)
  if (!/^[1-6]$/.test(values.months) || monthCount < 1 || monthCount > 6) {
    formFaults.months = 'Months must be 1 to 6'
  }
  if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(values.password)) {
    formFaults.password = 'Weak password'
  }
  if (values.confirmPassword !== values.password) {
    formFaults.confirmPassword = 'Passwords do not match'
  }
  if (!values.termsAccepted) {
    formFaults.termsAccepted = 'You must accept the transport rules'
  }

  return formFaults
}
