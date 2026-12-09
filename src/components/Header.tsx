interface HeaderProps {
  onAdminClick: () => void;
  onAuthClick: () => void;
  onLogoutClick: () => void;
  userEmail: string | null;
}

export default function Header({
  onAdminClick,
  onAuthClick,
  onLogoutClick,
  userEmail,
}: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#">
        <span className="brand-mark">N</span>
        <span>NARATHIWAT <b>STAY</b></span>
      </a>
      <nav>
        <a href="#stays">ที่พัก</a>
        <a href="#how">วิธีจอง</a>
        <a href="#policy">นโยบาย</a>
      </nav>
      <div className="header-actions">
        {userEmail ? (
          <>
            <span className="member-email" title={userEmail}>สมาชิก: {userEmail}</span>
            <button className="outline-button" onClick={onLogoutClick}>ออกจากระบบ</button>
          </>
        ) : (
          <button className="outline-button" onClick={onAuthClick}>เข้าสู่ระบบ / สมัครสมาชิก</button>
        )}
        <button className="outline-button admin-header-button" onClick={onAdminClick}>จัดการการจอง</button>
      </div>
    </header>
  );
}
