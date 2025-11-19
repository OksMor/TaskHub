'use client';

import { AuthSchemaFull } from '@/src/zod-schemes/auth.zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { DashboardPages } from '@/src/config/dashboard-pages';
import { observer } from 'mobx-react-lite';
import { authStore } from '@/src/stores/auth.store';

interface Props {
  type: 'login' | 'register' | 'forgot-password' | 'reset-password';
}

export const AuthFormFull = observer(({ type }: Props) => {
  const isLogin = type === 'login';
  const router = useRouter();

  const form = useForm<z.infer<typeof AuthSchemaFull>>({
    resolver: zodResolver(AuthSchemaFull),
  });

  const onSubmit = (data: z.infer<typeof AuthSchemaFull>) => {
    console.log(data);
    authStore.login();
    form.reset();

    if (authStore.isLoggedIn) {
      toast.success(isLogin ? 'Logged in successfully' : 'Registered successfully');

      router.replace(DashboardPages.DASHBOARD);
    }
  };

  return (
    <div className='absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-violet-500 to-amber-100'>
      <div className='relative z-10 max-w-sm rounded-lg bg-card p-6'>
        <h1 className='mb-5 text-2xl font-bold'>{isLogin ? 'Login' : 'Register'} Form</h1>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className='space-y-4'
          >
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Enter email: '
                      type='email'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* button - view password */}
            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Enter password: '
                      type='password'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type='submit'>Submit</Button>
          </form>
        </Form>
      </div>
    </div>
  );
});
