CREATE TABLE employee_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID REFERENCES users(id) NOT NULL,
  action_type TEXT NOT NULL,
  target_user_id UUID REFERENCES users(id),
  target_entity_type TEXT,
  target_entity_id UUID,
  old_value JSONB,
  new_value JSONB,
  details JSONB DEFAULT '{}',
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_employee_actions_employee_id ON employee_actions(employee_id);
CREATE INDEX idx_employee_actions_action_type ON employee_actions(action_type);
CREATE INDEX idx_employee_actions_target_user_id ON employee_actions(target_user_id);
CREATE INDEX idx_employee_actions_created_at ON employee_actions(created_at DESC);