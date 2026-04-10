import "./Home.css";

export default function Home() {
  return (
    <div className="home">
        <nav className="nav-home">
            <h2>Arena<span style={{color: "#7C3AED"}}>X</span></h2>
        </nav>
        <section className="section1-home">
            <div className="turnirbanner-home">
                <h2><span style={{color: "#7c3aed"}}>Kiber Sport</span> turnirlariga <br />qo'shiling</h2>
                <h5 style={{fontWeight: "400"}}>Turnirlarga qo'shiling va yutishingiz <br /> uchun harakat qiling!</h5>
                <a href="/turnir">Turnirlarga qo'shiling <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </section>
    </div>
  );
}