//import { Heading } from '@/src/components/layout/heading/Heading';
import { NO_INDEX_PAGE } from '@/src/constants/seo.constants';
//import { HeaderMenu } from '../../dashboard/HeaderMenu';
import type { Metadata } from 'next';
//import { AuthForm } from '../AuthForm';
import { AuthFormFull } from '../AuthFormFull';

export const metadata: Metadata = {
  title: 'Register',
  ...NO_INDEX_PAGE,
};
//h-full bg-gradient-to-tr from-violet-400 to-amber-400
export default function Page() {
  return (
    <div className=''>
      {/* <div className='p-6'>
        <Heading>Auth</Heading>
      </div> */}

      {/* <AuthForm /> */}
      <AuthFormFull type='register' />
    </div>
  );
}
