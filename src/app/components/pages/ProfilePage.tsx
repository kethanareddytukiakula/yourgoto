import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { User, Mail } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function ProfilePage() {
  const { user, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');

  const handleSave = () => {
    if (name.trim()) {
      updateUser({ name });
      toast.success('Profile updated successfully');
      setIsEditing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl mb-8">My Profile</h1>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center mb-6">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="h-12 w-12 text-blue-600" />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              {isEditing ? (
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1"
                />
              ) : (
                <div className="mt-1 p-2 border rounded-md bg-gray-50">
                  {user?.name}
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <div className="mt-1 p-2 border rounded-md bg-gray-50 flex items-center">
                <Mail className="h-4 w-4 mr-2 text-gray-400" />
                {user?.email}
              </div>
            </div>

            <div>
              <Label>Member Since</Label>
              <div className="mt-1 p-2 border rounded-md bg-gray-50">
                January 2026
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            {isEditing ? (
              <>
                <Button onClick={handleSave}>Save Changes</Button>
                <Button variant="outline" onClick={() => {
                  setName(user?.name || '');
                  setIsEditing(false);
                }}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
