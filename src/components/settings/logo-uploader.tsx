'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useDoc, useFirestore, useUser, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function LogoUploader() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData } = useDoc(userDocRef);

  const logoDocRef = useMemoFirebase(() => {
    if (!firestore || !userData?.smeId) return null;
    return doc(firestore, 'smes', userData.smeId, 'logo', 'logo');
  }, [firestore, userData]);

  const { data: logoData, isLoading } = useDoc(logoDocRef);

  const [logoUrl, setLogoUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (logoData) {
      setLogoUrl(logoData.imageUri || '');
    }
  }, [logoData]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logoDocRef || !userData?.smeId) return;

    setLoading(true);
    const newLogoData = {
        id: 'logo',
        smeId: userData.smeId,
        imageUri: logoUrl,
    };
    
    try {
        await setDoc(logoDocRef, newLogoData, { merge: true });
        toast({
            title: 'Success',
            description: 'Logo URL has been saved.',
        });
    } catch(error: any) {
        const isPermissionError = error.code === 'permission-denied';
        
        const permissionError = new FirestorePermissionError({
            path: logoDocRef.path,
            operation: 'write',
            requestResourceData: newLogoData
        });
        errorEmitter.emit('permission-error', permissionError);

        if (!isPermissionError) {
             toast({
                variant: 'destructive',
                title: 'Error saving logo',
                description: error.message || 'An unknown error occurred.',
            });
        }
    } finally {
        setLoading(false);
    }
  };
  
  if (isLoading) {
      return <div>Loading...</div>
  }

  return (
    <div className="space-y-4">
      <div className="w-40 h-40 rounded-lg border border-dashed flex items-center justify-center bg-muted/50 overflow-hidden">
        {logoUrl ? (
          <Image
            src={logoUrl}
            alt="Company Logo"
            width={160}
            height={160}
            className="object-contain"
          />
        ) : (
          <p className="text-muted-foreground text-sm text-center">
            No Logo
          </p>
        )}
      </div>
      <form onSubmit={handleSave} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="logoUrl">Logo Image URL</Label>
          <Input
            id="logoUrl"
            placeholder="https://example.com/logo.png"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            For now, please provide a URL to your logo image.
          </p>
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Logo'}
          </Button>
        </div>
      </form>
    </div>
  );
}
