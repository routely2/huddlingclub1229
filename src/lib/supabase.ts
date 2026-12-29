import "server-only";
import { createClient } from "@supabase/supabase-js";

// 서버에서만 쓰는 Supabase 연결입니다.
// 비밀 키는 모든 데이터에 접근할 수 있으므로 브라우저 코드에서 불러오면 안 됩니다.
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error(
      ".env.local에 SUPABASE_URL과 SUPABASE_SECRET_KEY를 입력해 주세요.",
    );
  }

  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
