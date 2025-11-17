import "./style.css";
import ProfileList from "./components/ProfileList.jsx";
import StepCounter from "./components/StepCounter.jsx";
import ProductInfo from "./components/ProductInfo.jsx";

export default function App() {
  return (
    <div className="app-container">
      <h1>React Crash Course Activity</h1>

      <div className="profile-list">
        <ProfileList />
      </div>

      <div className="step-counter">
        <StepCounter />
      </div>

      <ProductInfo
        name="Nissan Skyline GT-R (R34)"
        price={2360}
        details="Nissan Skyline GT-R (R34) KAIDO RACING FACTORY V2"
        className="product-card"
      />

      <ProductInfo
        name="LB Racing Transporter Set"
        price={5000}
        details="LB Racing Transporter Set

The following two items are included in this set; products not sold separately.

- MGT00464-L
Mercedes-Benz Actros w/ Racing Transporter LB Racing
- MGT00465-R
LB-Super Silhouette Nissan S15 SILVIA Presentation"
        className="product-card"
      />
    </div>
  );
}