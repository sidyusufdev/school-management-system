
'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/app/components/DashboardLayout';
import LoadingSpinner from '@/app/components/LoadingSpinner';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/app/hooks/useAuth';
import { useRole } from '@/app/hooks/useRole';

interface Announcement {
  id: string;
  created_at: string;
  title: string;
  content: string;
  author_id: string;
  role_target: string[];
  is_published: boolean;
}

export default function AnnouncementsPage() {
  const { user } = useAuth();
  const { role } = useRole();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      if (!user || !role) return;

      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('announcements')
          .select('*')
          .eq('is_published', true)
          .contains('role_target', [role]) // Filter by the user's role
          .order('created_at', { ascending: false });

        if (error) throw error;
        setAnnouncements(data || []);
      } catch (error) {
        console.error('[v0] Error fetching announcements:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [user, role]);

  if (loading) return <LoadingSpinner />;

  return (
    <DashboardLayout role={role || 'student'}> {/* Default to student if role is not yet loaded */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">School Announcements</h1>
          <p className="text-gray-600 mt-1">Important updates from the school administration</p>
        </div>

        <div className="grid gap-6">
          {announcements.length > 0 ? (
            announcements.map((announcement) => (
              <div key={announcement.id} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{announcement.title}</h3>
                <p className="text-gray-700 mb-4">{announcement.content}</p>
                <p className="text-sm text-gray-500">
                  Posted on: {new Date(announcement.created_at).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <p className="text-gray-500 text-lg">No announcements available</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
