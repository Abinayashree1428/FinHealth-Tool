'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function AccountSettings() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  
  const { data: userData, isLoading: isUserLoading } = useDoc(userDocRef);

  const smeDocRef = useMemoFirebase(() => {
    if (!firestore || !userData?.smeId) return null;
    return doc(firestore, 'smes', userData.smeId);
  }, [firestore, userData]);

  const { data: smeData, isLoading: isSmeLoading } = useDoc(smeDocRef);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [smeName, setSmeName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userData) {
      setFirstName(userData.firstName || '');
      setLastName(userData.lastName || '');
    }
  }, [userData]);

  useEffect(() => {
    if (smeData) {
      setSmeName(smeData.name || '');
    }
  }, [smeData]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !smeData) return;
    setLoading(true);
    
    try {
      if (userDocRef) {
          updateDocumentNonBlocking(userDocRef, { firstName, lastName });
      }
      if (smeDocRef) {
          updateDocumentNonBlocking(smeDocRef, { name: smeName });
      }

      toast({
        title: 'Success',
        description: 'Your information has been updated.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not update your information.',
      });
    } finally {
      setLoading(false);
    }
  };
  
  if (isUserLoading || isSmeLoading) {
      return <div>Loading...</div>
  }

  return (
    <form onSubmit={handleUpdate} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="smeName">Company Name</Label>
        <Input
          id="smeName"
          value={smeName}
          onChange={(e) => setSmeName(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={user?.email || ''} disabled />
      </div>
      <div className="flex justify-end">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
