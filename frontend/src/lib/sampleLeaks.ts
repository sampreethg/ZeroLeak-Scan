import type { ScanMode } from '@/types/scan';

export const SAMPLE_URL = 'https://example.com/signup';

export const SAMPLE_JSON = `{
  "request_id": "req_90421",
  "users": [
    {
      "id": 1042,
      "full_name": "Aarav Sharma",
      "email": "aarav.sharma@example.com",
      "phone": "+91-9876543210",
      "aadhaar_last4": "4821",
      "pan_number": "ABCDE1234F"
    }
  ],
  "webhook_secret": "sk_live_sample_99112233445566778899",
  "debug_token": "ghp_SampleTokenValueForTestingOnly0001"
}`;

export const SAMPLE_CSV = `id,customer_name,email,phone,tax_id,api_key
1,Priya Nair,priya.nair@example.com,+91-9123456780,ABCDE1234F,pk_live_sample_00112233
2,Rohan Verma,rohan.verma@example.org,+1-415-555-0192,123-45-6789,pk_live_sample_44556677`;

export function getSampleForMode(mode: ScanMode): string {
  switch (mode) {
    case 'url':
      return SAMPLE_URL;
    case 'json':
      return SAMPLE_JSON;
    case 'csv':
      return SAMPLE_CSV;
  }
}
