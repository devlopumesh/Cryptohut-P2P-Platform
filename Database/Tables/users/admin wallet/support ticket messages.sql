CREATE TABLE support_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID REFERENCES support_tickets(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES users(id) NOT NULL,
  message TEXT NOT NULL,
  attachments TEXT[],  -- URLs to uploaded files
  is_internal BOOLEAN DEFAULT FALSE,  -- Internal staff notes
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX idx_support_messages_created_at ON support_messages(created_at);