import DonutChart from "./components/DonutChart";
import { data } from "./data/data";
import "./App.css";

export default function App() {
  return (
    <main>
      <header>
        <span>Global plastic waste</span>
        <span>2019</span>
      </header>

      <section className="composition">
        <div className="intro">
          <h1>
            The illusion
            <br />
            of circularity
          </h1>

          <p>
            Of the 353 million tonnes of plastic waste generated worldwide, only
            a fraction was ultimately recycled.
          </p>
        </div>

        <div className="visualization">
          <DonutChart width={760} height={600} data={data} />
        </div>
      </section>

      <footer>
        <span>
          Source:{" "}
          <a
            href="https://doi.org/10.1787/de747aef-en"
            target="_blank"
            rel="noopener noreferrer"
          >
            OECD, Global Plastics Outlook, 2022
          </a>
        </span>

        <span>D3 loves React / Data visualization</span>
      </footer>
    </main>
  );
}
