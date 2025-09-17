import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSession } from '@supabase/auth-helpers-react';

export default function withRoleProtection(Component, allowedRoles) {
  return function ProtectedComponent(props) {
    const session = useSession();
    const router = useRouter();

    useEffect(() => {
      const checkRole = async () => {
        const res = await fetch('/api/profile');
        const data = await res.json();
        const role = data.profile?.role;
        if (!allowedRoles.includes(role)) {
          router.push('/');
        }
      };
      if (session) checkRole();
    }, [session]);

    return <Component {...props} />;
  };
}