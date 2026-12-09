import { useState } from "react";
import type { FormEvent } from "react";
import type { AuthError } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type AuthMode =
  | "login"
  | "signup"
  | "verify-signup"
  | "forgot"
  | "verify-recovery"
  | "reset-password";

interface AuthModalProps {
  onClose: () => void;
}

function messageOf(error: AuthError | null): string {
  return error?.message ?? "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง";
}

export default function AuthModal({ onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function changeMode(next: AuthMode) {
    setMode(next);
    setError("");
    setNotice("");
    setPassword("");
    setConfirmPassword("");
    setOtp("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);

    try {
      if (mode === "signup") {
        if (password.length < 8) throw new Error("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
        if (password !== confirmPassword) throw new Error("รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน");

        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } },
        });
        if (signUpError) throw signUpError;
        if (data.session) {
          setNotice("สมัครสมาชิกสำเร็จและเข้าสู่ระบบแล้ว");
          window.setTimeout(onClose, 700);
        } else {
          changeMode("verify-signup");
          setNotice("ส่งรหัส OTP ไปยังอีเมลแล้ว กรุณาตรวจสอบกล่องจดหมาย");
        }
      } else if (mode === "login") {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (loginError) throw loginError;
        onClose();
      } else if (mode === "forgot") {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/`,
        });
        if (resetError) throw resetError;
        changeMode("verify-recovery");
        setNotice("ส่งรหัส OTP สำหรับรีเซ็ตรหัสผ่านไปยังอีเมลแล้ว");
      } else if (mode === "verify-signup" || mode === "verify-recovery") {
        const type = mode === "verify-signup" ? "signup" : "recovery";
        const { error: verifyError } = await supabase.auth.verifyOtp({
          email: email.trim(),
          token: otp.trim(),
          type,
        });
        if (verifyError) throw verifyError;

        if (mode === "verify-signup") {
          setNotice("ยืนยันอีเมลสำเร็จ กำลังเข้าสู่ระบบ");
          window.setTimeout(onClose, 700);
        } else {
          changeMode("reset-password");
          setNotice("ยืนยัน OTP สำเร็จ กรุณากำหนดรหัสผ่านใหม่");
        }
      } else if (mode === "reset-password") {
        if (password.length < 8) throw new Error("รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร");
        if (password !== confirmPassword) throw new Error("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน");
        const { error: updateError } = await supabase.auth.updateUser({ password });
        if (updateError) throw updateError;
        setNotice("เปลี่ยนรหัสผ่านสำเร็จแล้ว กรุณาเข้าสู่ระบบด้วยรหัสผ่านใหม่");
        await supabase.auth.signOut();
        window.setTimeout(() => changeMode("login"), 900);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : messageOf(caught as AuthError));
    } finally {
      setBusy(false);
    }
  }

  const title: Record<AuthMode, string> = {
    login: "เข้าสู่ระบบ",
    signup: "สมัครสมาชิก",
    "verify-signup": "ยืนยันอีเมล",
    forgot: "ลืมรหัสผ่าน",
    "verify-recovery": "ยืนยัน OTP",
    "reset-password": "ตั้งรหัสผ่านใหม่",
  };

  return (
    <div className="auth-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="auth-close" type="button" onClick={onClose} aria-label="ปิด">×</button>
        <div className="auth-brand-mark">N</div>
        <p className="eyebrow">NARATHIWAT STAY MEMBER</p>
        <h2 id="auth-title">{title[mode]}</h2>
        <p className="auth-subtitle">
          {mode === "login" && "เข้าสู่ระบบเพื่อจัดการบัญชีและการจองที่พัก"}
          {mode === "signup" && "สร้างบัญชีเพื่อเริ่มต้นใช้งาน Narathiwat Stay"}
          {mode === "verify-signup" && `กรอกรหัส OTP ที่ส่งไปยัง ${email}`}
          {mode === "forgot" && "กรอกอีเมลที่ใช้สมัครสมาชิกเพื่อรับรหัส OTP"}
          {mode === "verify-recovery" && `กรอกรหัส OTP สำหรับรีเซ็ตรหัสผ่านที่ส่งไปยัง ${email}`}
          {mode === "reset-password" && "กำหนดรหัสผ่านใหม่อย่างน้อย 8 ตัวอักษร"}
        </p>

        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && (
            <label>ชื่อ-นามสกุล
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" required placeholder="ชื่อของคุณ" />
            </label>
          )}
          {["login", "signup", "forgot", "verify-signup", "verify-recovery"].includes(mode) && (
            <label>อีเมล
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required disabled={mode === "verify-signup" || mode === "verify-recovery"} placeholder="name@example.com" />
            </label>
          )}
          {(mode === "login" || mode === "signup") && (
            <label>รหัสผ่าน
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={8} placeholder="อย่างน้อย 8 ตัวอักษร" />
            </label>
          )}
          {mode === "signup" && (
            <label>ยืนยันรหัสผ่าน
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" required minLength={8} placeholder="กรอกรหัสผ่านอีกครั้ง" />
            </label>
          )}
          {(mode === "verify-signup" || mode === "verify-recovery") && (
            <label>รหัส OTP 6 หลัก
              <input className="auth-otp-input" inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} required minLength={6} maxLength={6} placeholder="000000" />
            </label>
          )}
          {mode === "reset-password" && (
            <>
              <label>รหัสผ่านใหม่
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required minLength={8} placeholder="อย่างน้อย 8 ตัวอักษร" />
              </label>
              <label>ยืนยันรหัสผ่านใหม่
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" required minLength={8} placeholder="กรอกรหัสผ่านใหม่อีกครั้ง" />
              </label>
            </>
          )}

          {error && <p className="auth-error" role="alert">{error}</p>}
          {notice && <p className="auth-notice" role="status">{notice}</p>}
          <button className="primary-button auth-submit" type="submit" disabled={busy}>
            {busy ? "กำลังดำเนินการ..." : ({
              login: "เข้าสู่ระบบ",
              signup: "สมัครสมาชิก",
              "verify-signup": "ยืนยัน OTP",
              forgot: "ส่งรหัส OTP",
              "verify-recovery": "ยืนยัน OTP",
              "reset-password": "บันทึกรหัสผ่านใหม่",
            } as Record<AuthMode, string>)[mode]}
          </button>
        </form>

        <div className="auth-links">
          {mode === "login" && <>
            <button type="button" onClick={() => changeMode("forgot")}>ลืมรหัสผ่าน?</button>
            <span>ยังไม่มีบัญชี? <button type="button" onClick={() => changeMode("signup")}>สมัครสมาชิก</button></span>
          </>}
          {mode === "signup" && <span>มีบัญชีแล้ว? <button type="button" onClick={() => changeMode("login")}>เข้าสู่ระบบ</button></span>}
          {(mode === "forgot" || mode === "verify-signup" || mode === "verify-recovery" || mode === "reset-password") && (
            <button type="button" onClick={() => changeMode("login")}>กลับไปเข้าสู่ระบบ</button>
          )}
        </div>
      </section>
    </div>
  );
}
