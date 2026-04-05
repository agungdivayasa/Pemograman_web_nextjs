import Image from 'next/image';

export default function Home() {
  return (
    <>
      <nav className="fixed-top d-flex justify-content-center align-items-center gap-2 bg-dark" style={{ height: '65px', zIndex: 999 }}>
        <a href="#page1" className="nav-link-custom text-decoration-none text-uppercase px-4 py-2 rounded-pill">Profil</a>
        <a href="#page2" className="nav-link-custom text-decoration-none text-uppercase px-4 py-2 rounded-pill">Pendidikan</a>
        <a href="#page3" className="nav-link-custom text-decoration-none text-uppercase px-4 py-2 rounded-pill">Kontak</a>
      </nav>

      <section id="page1" className="min-vh-100 d-flex align-items-center justify-content-center py-5 bg-white">
        <div className="container text-center pt-5">
          <div className="profile-img-wrapper">
            <Image
              src="/images/profile.jpeg"
              alt="my photo"
              width={200}
              height={250}
              className="rounded-4 position-relative"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <h1 className="fw-bold text-dark mb-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>
            Halo, Saya <br /> <span className="text-primary">I Gusti Ngurah Agung Rai Divayasa</span>
          </h1>
          <p className="text-primary fw-medium mb-3" style={{ fontSize: '0.95rem', letterSpacing: '0.5px' }}>
            Mahasiswa Teknik Informatika - Universitas Primakara
          </p>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px', fontSize: '0.92rem', lineHeight: '1.9' }}>
            Saya adalah mahasiswa tingkat menengah yang antusias dengan pengembangan web dan UI/UX. Memiliki semangat belajar tinggi dan terbiasa bekerja dalam tim.
          </p>
        </div>
      </section>

      <section id="page2" className="min-vh-100 d-flex align-items-center justify-content-center py-5 bg-page-secondary">
        <div className="container text-center pt-5">
          <h2 className="fw-bold text-dark mb-5" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
            Pendidikan & <span className="text-primary">Keahlian</span>
          </h2>

          <div className="row g-4 justify-content-center text-start">
            <div className="col-12 col-md-4">
              <div className="card bg-white h-100 border-0 shadow-sm rounded-4 p-4 card-hover">
                <h3 className="text-primary text-uppercase fw-semibold mb-3 card-subtitle-custom">Kuliah</h3>
                <ul className="custom-list mb-4 text-muted" style={{ fontSize: '0.88rem', lineHeight: '1.7' }}>
                  <li><strong className="text-dark">Universitas Primakara</strong><br />Informatika</li>
                </ul>
                <h3 className="text-primary text-uppercase fw-semibold mb-3 card-subtitle-custom">Tamatan</h3>
                <ul className="custom-list text-muted" style={{ fontSize: '0.88rem', lineHeight: '1.7' }}>
                  <li><strong className="text-dark">SMAN 1 KUTA UTARA</strong><br />MIPA 6 (2022-2024)</li>
                </ul>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="card bg-white h-100 border-0 shadow-sm rounded-4 p-4 card-hover">
                <h3 className="text-primary text-uppercase fw-semibold mb-3 card-subtitle-custom">Skill Teknis</h3>

                <p className="text-muted mb-2" style={{ fontSize: '0.88rem' }}>HTML, CSS, JavaScript</p>
                <div className="progress mb-4" style={{ height: '6px' }}>
                  <div className="progress-bar bg-primary" role="progressbar" style={{ width: '90%' }}></div>
                </div>

                <p className="text-muted mb-2" style={{ fontSize: '0.88rem' }}>Python</p>
                <div className="progress mb-3" style={{ height: '6px' }}>
                  <div className="progress-bar bg-primary" role="progressbar" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="card bg-white h-100 border-0 shadow-sm rounded-4 p-4 card-hover">
                <h3 className="text-primary text-uppercase fw-semibold mb-4 card-subtitle-custom">Hobi</h3>
                <p className="text-muted mb-3" style={{ fontSize: '0.88rem' }}>Sepak Bola</p>
                <p className="text-muted mb-3" style={{ fontSize: '0.88rem' }}>Main Game</p>
                <p className="text-muted mb-0" style={{ fontSize: '0.88rem' }}>Tidur</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="page3" className="min-vh-100 d-flex align-items-center justify-content-center py-5 bg-dark">
        <div className="container text-center pt-5">
          <h2 className="fw-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
            Mari <span className="text-primary">Terhubung</span>
          </h2>

          <div
            className="p-5 rounded-4 mx-auto"
            style={{
              maxWidth: '540px',
              background: 'rgba(255, 255, 255, 0.07)',
              border: '1px solid rgba(255, 255, 255, 0.12)'
            }}
          >
            <p className="text-white-50 mb-3 d-flex align-items-center justify-content-center gap-2" style={{ fontSize: '0.92rem' }}>
              Email: agungdivayasa@gmail.com
            </p>
            <p className="text-white-50 mb-3 d-flex align-items-center justify-content-center gap-2" style={{ fontSize: '0.92rem' }}>
              Telepon: +62 8123 7429 618
            </p>
            <p className="text-white-50 mb-0 d-flex align-items-center justify-content-center gap-2" style={{ fontSize: '0.92rem' }}>
              Alamat: Jl. Made Bulet N0.11 Br. Tegeh Dalung
            </p>

            <div className="d-flex justify-content-center flex-wrap gap-3 mt-4 pt-4 border-top border-secondary">
              <a href="#" className="btn btn-outline-light rounded-pill px-4 fw-medium" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>LinkedIn</a>
              <a href="#" className="btn btn-outline-light rounded-pill px-4 fw-medium" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>GitHub</a>
              <a href="#" className="btn btn-outline-light rounded-pill px-4 fw-medium" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>Instagram</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
