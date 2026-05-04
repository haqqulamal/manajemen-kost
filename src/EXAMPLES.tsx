/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Component Documentation and Usage Examples
 * 
 * This file demonstrates how to use the refactored components and hooks
 */

// Example: Using custom hooks in a component
/*
import { useTenants } from '../hooks';

export const TenantsExample = () => {
  const { data: tenants, loading, error } = useTenants();
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <div>
      {tenants?.map(tenant => (
        <div key={tenant.id}>{tenant.name}</div>
      ))}
    </div>
  );
};
*/

// Example: Using Auth context for role-based rendering
/*
import { useAuth, ConditionalRender } from '../context';

export const AdminPanel = () => {
  const { user, isAdmin } = useAuth();
  
  return (
    <>
      <h1>Welcome, {user?.name}</h1>
      
      <ConditionalRender roles={['admin']}>
        <button>Admin Action</button>
      </ConditionalRender>
    </>
  );
};
*/

// Example: Creating a new page component
/*
import { useState } from 'react';
import { useRooms } from '../hooks';
import { Card, Button, Table } from '../components/ui';

export const MyPage = () => {
  const { data: rooms, loading } = useRooms();
  const [filter, setFilter] = useState('');
  
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-heading font-bold">My Page</h1>
        <Button variant="primary">Action</Button>
      </div>
      
      {loading ? (
        <div>Loading...</div>
      ) : (
        <Card>
          <Table>
            {/* Table content */}
          </Table>
        </Card>
      )}
    </div>
  );
};
*/

export default {};
