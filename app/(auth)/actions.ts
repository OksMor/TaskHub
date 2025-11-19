// import { createClient } from '@/utils/supabase/client'

// export async function signInWithEmail({ email }: { email: string }) {
// 	const supabase = createClient()

// 	return supabase.auth.signInWithOtp({
// 		email,
// 		options: {
// 			shouldCreateUser: true
// 		}
// 	})
// }

export async function signInWithEmail({ email }: { email: string }) {
  console.log(email);
  return email;
}
