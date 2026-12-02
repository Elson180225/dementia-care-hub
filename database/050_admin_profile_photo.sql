-- Profile photo for staff accounts (Admin -> Your profile). Holds a link to an
-- uploaded photo (/api/files/<id>); only signed-in admins can view it.
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url text;
