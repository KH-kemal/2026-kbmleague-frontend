import { Link } from 'react-router-dom';
import BrandLogo from '../../components/BrandLogo';
export default function Register(){
 return <main className="auth-shell"><div className="auth-card"><Link to="/" className="auth-brand"><BrandLogo/><span>KBMLeague</span></Link><p className="eyebrow">SEASON 1 2026 SELESAI</p><h1>Pendaftaran ditutup</h1><p className="auth-intro">Terima kasih atas antusiasme Anda. Pendaftaran akun publik untuk musim ini telah ditutup. Jelajahi hasil akhir dan cerita kompetisi di website KBM League.</p><Link className="auth-submit" style={{display:'block',textAlign:'center'}} to="/">Kembali ke beranda</Link><p className="auth-switch">Sudah memiliki akun? <Link to="/login">Masuk</Link></p></div></main>;
}
