
'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/app/components/DashboardLayout';
import LoadingSpinner from '@/app/components/LoadingSpinner';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/app/hooks/useAuth';

interface Announcement {
  id: string;
  created_at: string;
  title: string;
  content: string;
  author_id: string;
  role_target: string[];
  is_published: boolean;
}

export default function AdminAnnouncements() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    role_target: ['student', 'teacher', 'admin'],
    is_published: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supabase = createClient();

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAnnouncements(data || []);
    } catch (error) {
      console.error('[v0] Error fetching announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'select-multiple') {
      const options = Array.from((e.target as HTMLSelectElement).options);
      const selectedValues = options.filter(option => option.selected).map(option => option.value);
      setNewAnnouncement(prev => ({ ...prev, [name]: selectedValues }));
    } else if (type === 'checkbox') {
      setNewAnnouncement(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setNewAnnouncement(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    try {
      const { data, error } = await supabase
        .from('announcements')
        .insert({
          ...newAnnouncement,
          author_id: user.id,
        })
        .select();

      if (error) throw error;
      setAnnouncements([data[0], ...announcements]);
      setNewAnnouncement({
        title: '',
        content: '',
        role_target: ['student', 'teacher', 'admin'],
        is_published: true,
      });
    } catch (error) {
      console.error('[v0] Error creating announcement:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from('announcements')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setAnnouncements(announcements.filter(announcement => announcement.id !== id));
    } catch (error) {
      console.error('[v0] Error deleting announcement:', error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Announcements</h1>
          <p className="text-gray-600 mt-1">Create, edit, and delete school announcements</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Announcement</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                name="title"
                id="title"
                value={newAnnouncement.title}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                name="content"
                id="content"
                rows={4}
                value={newAnnouncement.content}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                required
              ></textarea>
            </div>
            <div>
              <label htmlFor="role_target" className="block text-sm font-medium text-gray-700">Target Roles</label>
              <select
                name="role_target"
                id="role_target"
                multiple
                value={newAnnouncement.role_target}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                name="is_published"
                id="is_published"
                checked={newAnnouncement.is_published}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_published" className="ml-2 block text-sm text-gray-900">Published</label>
            </div>
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating...' : 'Create Announcement'}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Existing Announcements</h2>
          {announcements.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="py-4 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{announcement.title}</h3>
                    <p className="text-gray-700 text-sm">{announcement.content}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Posted: {new Date(announcement.created_at).toLocaleDateString()} | Target: {announcement.role_target.join(', ')} | Status: {announcement.is_published ? 'Published' : 'Draft'}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(announcement.id)}
                    className="text-red-600 hover:text-red-900 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No announcements created yet.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
