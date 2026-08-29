-- Create the 'announcements' table
CREATE TABLE public.announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  role_target TEXT[] DEFAULT ARRAY["student", "teacher", "admin"]::TEXT[] NOT NULL,
  is_published BOOLEAN DEFAULT TRUE NOT NULL
);

-- Enable Row-Level Security (RLS) for announcements
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- Policy for authenticated users to read published announcements
CREATE POLICY "Authenticated users can view published announcements" ON public.announcements
  FOR SELECT USING (auth.role() = ANY(role_target) AND is_published = TRUE);

-- Policy for admins to manage all announcements
CREATE POLICY "Admins can manage all announcements" ON public.announcements
  FOR ALL USING (auth.role() = 'admin') WITH CHECK (auth.role() = 'admin');

-- Policy for teachers to create and manage their own announcements
CREATE POLICY "Teachers can create and manage their own announcements" ON public.announcements
  FOR ALL USING (auth.role() = 'teacher' AND author_id = auth.uid()) WITH CHECK (auth.role() = 'teacher' AND author_id = auth.uid());
