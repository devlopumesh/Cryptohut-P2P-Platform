CREATE TABLE merchant_kyc (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  status kyc_status DEFAULT 'not_submitted',
  
  -- Document URLs (Cloudinary/DO Spaces)
  pan_card_url TEXT,
  aadhaar_front_url TEXT,
  aadhaar_back_url TEXT,
  selfie_url TEXT,
  bank_proof_url TEXT,
  gst_certificate_url TEXT,
  
  -- Verified data
  pan_number TEXT,
  aadhaar_last_four TEXT,  -- Last 4 digits only
  bank_account_number TEXT,
  bank_ifsc TEXT,
  bank_name TEXT,
  gst_number TEXT,
  
  -- Review info
  reviewed_by UUID REFERENCES users(id),
  rejection_reason TEXT,
  reviewed_at TIMESTAMPTZ,
  
  submitted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_merchant_kyc_user_id ON merchant_kyc(user_id);
CREATE INDEX idx_merchant_kyc_status ON merchant_kyc(status);