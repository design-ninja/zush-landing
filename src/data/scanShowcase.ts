import type { Slide } from '@/components/FileShowcase';

/** The four image-only test scans and the names Zush gave them; same results as SCAN_RENAMER_RESULTS. */
export const SCAN_SHOWCASE_SLIDES: Slide[] = [
  {
    documents: true,
    files: [
      { before: 'scan0001.pdf', after: 'Riverside Energy Co. Electricity Statement October 2026 2026-10.pdf', img: '/images/landing/scans/electricity-statement.webp', type: 'pdf' },
      { before: 'doc04512320261113.pdf', after: 'City Of Riverton Parking Citation 0773415 2026-11-13.pdf', img: '/images/landing/scans/parking-citation.webp', type: 'pdf' },
      { before: 'Scan 2026-11-01 08.15.pdf', after: 'Brightwater Logistics Ltd Payslip October 2026 Sam Ortega 2026-10-30.pdf', img: '/images/landing/scans/payslip.webp', type: 'pdf' },
      { before: 'scan_20261103.pdf', after: 'Aquaclean Appliances Front-Load Washing Machine AQ-W8 Pro Warranty Certificate 2026-11-02.pdf', img: '/images/landing/scans/warranty-certificate.webp', type: 'pdf' },
    ],
  },
];
