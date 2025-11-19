'use client';

import { signInWithEmail } from './actions';
import { AuthSchema } from '@/src/zod-schemes/auth.zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

export const AuthForm = () => {
  const form = useForm<z.infer<typeof AuthSchema>>({
    resolver: zodResolver(AuthSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = (data: z.infer<typeof AuthSchema>) => {
    signInWithEmail({ email: data.email })
      .then(() => {
        toast.success('Link to sign in has been sent to your email. Please check your inbox.', {
          id: 'auth-success',
        });
      })
      .catch((error) => {
        toast.error(`Failed to send sign-in link. Please try again later. Error: ${error.message}`, {
          id: 'auth-error',
        });
      })
      .finally(() => {
        form.reset();
      });
  };
  // bg-gradient-to-tr from-violet-400 to-amber-400
  return (
    <div className='absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-violet-500 to-amber-100'>
      <div className='relative z-10 max-w-sm rounded-lg bg-card p-6'>
        <h1 className='mb-5 text-2xl font-bold'>Sign in with link</h1>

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

            <Button type='submit'>Send link</Button>
          </form>
        </Form>
      </div>
    </div>
  );
};
