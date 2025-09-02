import NavBar from "./../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";

function Home() {
  return (
    <div>
      <NavBar />
      {/* <h1 style="text-align:center;color:blue"> */}
      <h1 style={{ textAlign: "center", color: "blue" }}>Home Page</h1>
      <hr />
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta
        quibusdam quam delectus aliquam officia recusandae ipsa vero deleniti
        amet ullam tenetur quisquam, facere harum alias illo sed hic voluptate
        tempora reiciendis consequatur quasi soluta earum minus. Voluptates ab
        labore excepturi.
      </p>
      <Footer />
    </div>
  );
}

export default Home;
