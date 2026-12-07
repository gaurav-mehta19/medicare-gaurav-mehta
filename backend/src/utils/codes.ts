const pad = (id: number) => String(id).padStart(5, '0');

export const appointmentCode = (id: number) => `APT-${pad(id)}`;
export const prescriptionCode = (id: number) => `RX-${pad(id)}`;
export const orderCode = (id: number) => `ORD-${pad(id)}`;
export const labBookingCode = (id: number) => `LAB-${pad(id)}`;
