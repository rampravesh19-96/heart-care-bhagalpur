export type ClinicService = {
  title: string;
  summary: string;
  detail: string;
  enabled: boolean;
  diagnostic?: boolean;
};

export const services: ClinicService[] = [
  {
    title: "Consultation",
    summary: "Heart-care consultation and patient guidance.",
    detail:
      "A focused visit for heart-health concerns, existing reports, follow-up questions, and next-step guidance.",
    enabled: true,
  },
  {
    title: "ECG",
    summary: "Electrocardiogram support as listed publicly.",
    detail:
      "A commonly used heart test that records electrical activity and supports clinical review when advised.",
    enabled: true,
    diagnostic: true,
  },
  {
    title: "ECHO",
    summary: "Echocardiography support as listed publicly.",
    detail:
      "Ultrasound-based heart imaging support, subject to clinic confirmation and current availability.",
    enabled: true,
    diagnostic: true,
  },
  {
    title: "TMT",
    summary: "Treadmill test support as listed publicly.",
    detail:
      "Exercise-based cardiac assessment support, used only when clinically appropriate.",
    enabled: true,
    diagnostic: true,
  },
  {
    title: "Holter",
    summary: "Holter monitoring support as listed publicly.",
    detail:
      "Ambulatory rhythm monitoring support for selected patients after clinical advice.",
    enabled: true,
    diagnostic: true,
  },
  {
    title: "Pacemaker Support",
    summary: "Pacemaker-related support as listed publicly.",
    detail:
      "Pacemaker-related consultation or support pathways can be confirmed directly with the clinic.",
    enabled: true,
  },
];

export const activeServices = services.filter((service) => service.enabled);
export const diagnosticServices = activeServices.filter(
  (service) => service.diagnostic,
);
